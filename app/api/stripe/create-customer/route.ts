import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(req: Request) {
  try {
    const { clerkUserId, email } = await req.json();
    console.log("Received POST body:", { clerkUserId, email });

    if (!clerkUserId || !email) {
      console.error("Missing required fields");
      return new NextResponse("Missing clerkUserId or email", {
        status: 400,
        headers: corsHeaders,
      });
    }

    const customer = await stripe.customers.create({
      email,
      metadata: {
        clerkUserId,
      },
    });

    return NextResponse.json(
      { customerId: customer.id },
      {
        headers: corsHeaders,
      }
    );
  } catch (error) {
    console.error("Stripe error:", error);
    return new NextResponse("Error creating Stripe customer", {
      status: 500,
      headers: corsHeaders,
    });
  }
}
