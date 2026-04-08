import { NextResponse } from "next/server";
import { sendContactSubmissionEmail } from "@/lib/email";

const validCategories = new Set(["Query", "Feedback", "Complaint"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactRequestBody = {
  name?: string;
  email?: string;
  category?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody;

    const name = body.name?.trim();
    const email = body.email?.trim();
    const category = body.category?.trim();
    const message = body.message?.trim();

    if (!name || !email || !category || !message) {
      return NextResponse.json(
        { error: "Please fill all required fields." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!validCategories.has(category)) {
      return NextResponse.json(
        { error: "Invalid category selected." },
        { status: 400 }
      );
    }

    await sendContactSubmissionEmail({
      name,
      email,
      category: category as "Query" | "Feedback" | "Complaint",
      message,
    });

    return NextResponse.json({
      message:
        "Thank you for contacting us. Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again." },
      { status: 500 }
    );
  }
}
