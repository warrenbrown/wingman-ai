"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useSearchParams, useRouter } from "next/navigation";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER_BY_CLERK_ID, GET_PLAN } from "@/graphql/queries/queries";
import {
  CREATE_USER,
  CREATE_SUBSCRIPTION,
} from "@/graphql/mutations/mutations";
import client from "@/graphql/appolloClient";
import Loading from "../loading";
import { stripe } from "@/utils/utils";

export default function AfterLoginPage() {
  const { user, isSignedIn } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "free";
  const clerkId = user?.id;
  const email = user?.primaryEmailAddress?.emailAddress;

  const { data } = useQuery(GET_USER_BY_CLERK_ID, {
    skip: !clerkId,
    variables: { clerk_user_id: clerkId },
  });

  const [createUser] = useMutation(CREATE_USER);
  const [createSubscription] = useMutation(CREATE_SUBSCRIPTION);

  useEffect(() => {
    const init = async () => {
      if (!isSignedIn || !clerkId || !email) return;

      if (data?.users?.clerk_user_id === clerkId) {
        console.log("User already exists. Skipping creation.");
        router.replace("/");
        return;
      }

      const { data: planData } = await client.query({
        query: GET_PLAN,
        variables: { name: plan },
      });

      const planId = planData?.plan?.id;
      const now = new Date().toISOString();

      // ✅ Create Stripe Customer
      const stripeCustomer = await stripe.customers.create({
        email,
        metadata: { clerk_user_id: clerkId },
      });

      // ✅ Create user in your DB
      await createUser({
        variables: {
          clerk_user_id: clerkId,
          email,
          created_at: now,
          plan_id: planId,
          stripe_customer_id: stripeCustomer.id, // Pass to DB
        },
      });

      // ✅ Create subscription entry
      await createSubscription({
        variables: {
          clerk_user_id: clerkId,
          plan_id: planId,
          started_at: now,
          status: "active",
          trial_expires_at: new Date(
            Date.now() + 14 * 24 * 60 * 60 * 1000
          ).toISOString(), // 14-day trial
        },
      });

      router.replace("/");
    };

    init();
  }, [isSignedIn, clerkId, data]);

  return <Loading />; // Show loading while initializing user
}
