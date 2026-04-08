import { NextResponse } from "next/server";
import { getProgramById } from "@/lib/products";
import { getRazorpayClient } from "@/lib/razorpay";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CreateOrderBody = {
  productId?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderBody;
    const productId = body.productId?.trim();
    const customerName = body.customerName?.trim();
    const customerEmail = body.customerEmail?.trim();
    const customerPhone = body.customerPhone?.trim();

    if (!productId || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Product, customer name, and customer email are required." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(customerEmail)) {
      return NextResponse.json(
        { error: "Invalid customer email format." },
        { status: 400 }
      );
    }

    const program = getProgramById(productId);
    if (!program) {
      return NextResponse.json(
        { error: "Selected program could not be found." },
        { status: 404 }
      );
    }

    const razorpay = getRazorpayClient();
    const order = await razorpay.orders.create({
      amount: program.priceInr * 100,
      currency: "INR",
      receipt: `ankita_${program.id}_${Date.now()}`,
      notes: {
        productId: program.id,
        customerName,
        customerEmail,
        customerPhone: customerPhone || "N/A",
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      program: {
        id: program.id,
        name: program.name,
        priceDisplay: program.priceDisplay,
      },
    });
  } catch (error) {
    console.error("Create Razorpay order failed:", error);
    return NextResponse.json(
      { error: "Unable to create payment order right now." },
      { status: 500 }
    );
  }
}
