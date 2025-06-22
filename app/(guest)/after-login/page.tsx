"use client";

import client from "@/graphql/appolloClient";
import {
  CREATE_SUBSCRIPTION,
  CREATE_USER,
} from "@/graphql/mutations/mutations";
import { GET_PLAN, GET_USER_BY_CLERK_ID } from "@/graphql/queries/queries";
import { useMutation, useQuery } from "@apollo/client";
import { useUser } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Loading from "../loading";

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
      console.log(now);

      // ✅ Create Stripe Customer makeapi call to stripe
      const createStripeCustomer = async () => {
        try {
          const res = await fetch("/api/stripe/create-customer", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              clerkUserId: user.id,
              email: user?.primaryEmailAddress?.emailAddress,
            }),
          });

          if (!res.ok) throw new Error("Failed to create Stripe customer");

          const data = await res.json();
          console.log("Stripe customer ID:", data.customerId);
          return data.customerId;
        } catch (error) {
          console.error("Error creating Stripe customer:", error);
          return null;
        }
      };
      const customerId = await createStripeCustomer();
      if (!customerId) return;

      // ✅ Create user in your DB
      try {
        if (!customerId) {
          throw new Error("Stripe customer ID is missing. Cannot create user.");
        }

        await createUser({
          variables: {
            clerk_user_id: clerkId,
            created_at: now,
            email,
            plan_id: planId,
            stripe_customer_id: customerId,
          },
        });
      } catch (error) {
        console.error("Failed to create user:", error);
        return;
      }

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
