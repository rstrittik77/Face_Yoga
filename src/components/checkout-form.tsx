"use client";

import { useState } from "react";
import Link from "next/link";
import type { Program } from "@/lib/products";

type PurchaseStatus = "idle" | "info" | "success" | "error";

type CreateOrderResponse = {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  program: {
    id: string;
    name: string;
    priceDisplay: string;
  };
};

type CheckoutFormProps = {
  program: Program;
};

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

export function CheckoutForm({ program }: CheckoutFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<{
    kind: PurchaseStatus;
    message: string;
  }>({ kind: "idle", message: "" });

  const startPayment = async () => {
    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const trimmedPhone = customerPhone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setStatus({
        kind: "error",
        message: "Please enter name, email, and phone number to continue.",
      });
      return;
    }

    setIsProcessing(true);
    setStatus({ kind: "info", message: "Preparing secure checkout..." });

    try {
      const orderResponse = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: program.id,
          customerName: trimmedName,
          customerEmail: trimmedEmail,
          customerPhone: trimmedPhone,
        }),
      });

      const orderResult = (await orderResponse.json()) as
        | CreateOrderResponse
        | {
            error?: string;
          };

      if (!orderResponse.ok || !("orderId" in orderResult) || !orderResult.orderId) {
        throw new Error(
          "error" in orderResult
            ? orderResult.error || "Unable to create payment order."
            : "Unable to create payment order."
        );
      }

      const scriptLoaded = await loadRazorpayCheckoutScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(
          "Unable to load Razorpay checkout. Please refresh and try again."
        );
      }

      const checkout = new window.Razorpay({
        key: orderResult.keyId,
        amount: orderResult.amount,
        currency: orderResult.currency,
        name: "Ankita Tyagi Face Yoga",
        description: `${orderResult.program.name} purchase`,
        order_id: orderResult.orderId,
        prefill: {
          name: trimmedName,
          email: trimmedEmail,
          contact: trimmedPhone,
        },
        theme: {
          color: "#c85679",
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setStatus({
              kind: "info",
              message: "Payment window closed. You can retry whenever ready.",
            });
          },
        },
        handler: async (paymentResult) => {
          setStatus({
            kind: "info",
            message: "Verifying payment and sending confirmation email...",
          });

          try {
            const verifyResponse = await fetch("/api/payment/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                ...paymentResult,
                productId: program.id,
                customerName: trimmedName,
                customerEmail: trimmedEmail,
                customerPhone: trimmedPhone,
              }),
            });

            const verifyResult = (await verifyResponse.json()) as {
              message?: string;
              error?: string;
            };

            if (!verifyResponse.ok) {
              throw new Error(
                verifyResult.error ||
                  "Payment verified but confirmation could not be completed."
              );
            }

            setStatus({
              kind: "success",
              message:
                verifyResult.message ||
                "Payment successful! Confirmation email has been sent.",
            });
          } catch (error) {
            setStatus({
              kind: "error",
              message: getErrorMessage(
                error,
                "Payment succeeded but verification failed. Please contact support."
              ),
            });
          } finally {
            setIsProcessing(false);
          }
        },
      });

      checkout.on("payment.failed", (response) => {
        setIsProcessing(false);
        setStatus({
          kind: "error",
          message: response?.error?.description || "Payment failed. Please retry.",
        });
      });

      checkout.open();
    } catch (error) {
      setIsProcessing(false);
      setStatus({
        kind: "error",
        message: getErrorMessage(error, "Unable to start payment."),
      });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <div className="rounded-3xl border border-rose-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
          Secure Checkout
        </p>
        <h1 className="mt-2 text-3xl text-rose-950 sm:text-4xl">
          Complete your details
        </h1>
        <p className="mt-3 text-sm text-rose-900/80 sm:text-base">
          Fill in your details to continue to Razorpay for a secure payment.
          You will receive a confirmation email after successful purchase.
        </p>

        <div className="mt-6 space-y-4">
          <label className="space-y-1 text-sm font-medium text-rose-900">
            <span>Full Name</span>
            <input
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Your full name"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-rose-900">
            <span>Email Address</span>
            <input
              type="email"
              value={customerEmail}
              onChange={(event) => setCustomerEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label className="space-y-1 text-sm font-medium text-rose-900">
            <span>Phone Number</span>
            <input
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              placeholder="+91 98xxxxxx"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={isProcessing}
            onClick={startPayment}
            className="rounded-full bg-rose-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isProcessing ? "Opening Checkout..." : "Continue to Payment"}
          </button>
          <Link
            href="/#programs"
            className="rounded-full border border-rose-300 bg-white px-6 py-3 text-sm font-semibold text-rose-900 transition hover:border-rose-500"
          >
            Back to Programs
          </Link>
        </div>

        {status.kind !== "idle" && (
          <p
            className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
              status.kind === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : status.kind === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            {status.message}
          </p>
        )}
      </div>

      <aside className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-100 via-white to-orange-50 p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
          Order Summary
        </p>
        <h2 className="mt-2 text-2xl text-rose-950 sm:text-3xl">{program.name}</h2>
        <p className="mt-3 text-sm text-rose-900/80">{program.description}</p>
        <div className="mt-6 rounded-2xl border border-rose-200 bg-white p-5">
          <p className="text-sm text-rose-800">Payable Amount</p>
          <p className="mt-1 text-3xl font-bold text-rose-950">
            {program.priceDisplay}
          </p>
          <p className="mt-3 text-xs text-rose-700">
            Payments are processed securely via Razorpay.
          </p>
        </div>
      </aside>
    </div>
  );
}
