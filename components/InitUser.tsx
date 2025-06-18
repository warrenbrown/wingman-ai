"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useApolloClient, useQuery } from "@apollo/client";
import { GET_PLAN, GET_USER_BY_CLERK_ID } from "@/graphql/queries/queries";
import {
  CREATE_USER,
  CREATE_SUBSCRIPTION,
} from "@/graphql/mutations/mutations";
import { GetPlanByNameResponse } from "@/types/types";
import { create } from "domain";

export default function InitUser() {
  const { user, isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [userInitialized, setUserInitialized] = useState(false);

  const client = useApolloClient();
  const [createUserMutation] = useMutation(CREATE_USER);
  const [createSubscriptionMutation] = useMutation(CREATE_SUBSCRIPTION);

  const handleInitUser = async () => {
    const date = new Date().toISOString();
    try {
      const planName = searchParams.get("plan") || "free";
      const clerkId = user?.id;
      console.log("Initializing user with plan:", clerkId, planName);
      const email = user?.primaryEmailAddress?.emailAddress;

      if (!clerkId) return;

      const { data: userData } = await client.query({
        query: GET_USER_BY_CLERK_ID,
        variables: { clerk_user_id: clerkId },
      });

      if (userData?.users?.clerk_user_id === clerkId) {
        console.log("User already exists. Skipping creation.");
        setUserInitialized(true);
        router.replace("/");
        return;
      }

      console.log("Fetching plan ID for plan name:", planName);
      const { data: planData } = await client.query<GetPlanByNameResponse>({
        query: GET_PLAN,
        variables: { name: planName },
      });
      console.log("======.Plan data response:", planData.plan);

      const planId = planData?.plan?.id;
      console.log("Plan ID:", planId);
      if (!planId) throw new Error("Invalid plan");

      console.log(
        "Creating user with clerk_user_id and plan_id:",
        clerkId,
        planId
      );
      await createUserMutation({
        variables: {
          clerk_user_id: clerkId,
          created_at: date,
          email,
          plan_id: planId,
        },
      });
      console.log("User creation successful");

      console.log(
        "Creating subscription for user:",
        clerkId,
        "with plan:",
        planId
      );
      await createSubscriptionMutation({
        variables: {
          clerk_user_id: clerkId,
          plan_id: planId,
          started_at: date,
          status: "active",
        },
      });
      console.log("Subscription creation successful");

      setUserInitialized(true);
      router.replace("/");
    } catch (err) {
      console.error("Error initializing user and subscription:", err);
    }
  };

  useEffect(() => {
    if (isLoaded && isSignedIn && !userInitialized) {
      handleInitUser();
    }
  }, [isLoaded, isSignedIn, userInitialized]);

  return null;
}
