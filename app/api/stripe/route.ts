import { sql } from "@/lib/server/db";

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-05-28.basil",
});

async function getStripeCustomerId(userId: string): Promise<string> {
  const result = await sql`
    SELECT stripe_customer_id FROM users WHERE clerk_user_id = ${userId} LIMIT 1
  `;
  const user = result[0];

  if (!user?.stripe_customer_id) {
    throw new Error("Stripe customer ID not found for user");
  }

  return user.stripe_customer_id;
}

export async function POST(req: Request) {
  const { priceId, userId } = await req.json();

  const session = await stripe.checkout.sessions.create({
    customer: await getStripeCustomerId(userId),
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  });

  return Response.json({ url: session.url });
}
