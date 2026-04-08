import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { sendPurchaseConfirmationEmails } from "@/lib/email";
import { getProgramById } from "@/lib/products";

type VerifyPaymentBody = {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  productId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
};

function signaturesMatch(expectedSignature: string, providedSignature: string) {
  const expectedBuffer = Buffer.from(expectedSignature, "utf8");
  const providedBuffer = Buffer.from(providedSignature, "utf8");

  if (expectedBuffer.length !== providedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, providedBuffer);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as VerifyPaymentBody;

    const orderId = body.razorpay_order_id?.trim();
    const paymentId = body.razorpay_payment_id?.trim();
    const signature = body.razorpay_signature?.trim();
    const productId = body.productId?.trim();
    const customerName = body.customerName?.trim();
    const customerEmail = body.customerEmail?.trim();
    const customerPhone = body.customerPhone?.trim();

    if (
      !orderId ||
      !paymentId ||
      !signature ||
      !productId ||
      !customerName ||
      !customerEmail
    ) {
      return NextResponse.json(
        { error: "Missing payment verification details." },
        { status: 400 }
      );
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return NextResponse.json(
        { error: "Razorpay verification key is not configured." },
        { status: 500 }
      );
    }

    const program = getProgramById(productId);
    if (!program) {
      return NextResponse.json(
        { error: "Program not found for this purchase." },
        { status: 404 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (!signaturesMatch(expectedSignature, signature)) {
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    let message =
      "Payment successful! A confirmation email has been sent to your inbox.";

    try {
      await sendPurchaseConfirmationEmails({
        customerName,
        customerEmail,
        customerPhone,
        program,
        paymentId,
        orderId,
      });
    } catch (emailError) {
      console.error("Payment verified but email send failed:", emailError);
      message =
        "Payment successful! We could not send the confirmation email right now, but your order has been received.";
    }

    return NextResponse.json({
      success: true,
      message,
    });
  } catch (error) {
    console.error("Payment verification failed:", error);
    return NextResponse.json(
      { error: "Unable to verify payment right now." },
      { status: 500 }
    );
  }
}
