import { CREATE_USER } from "@/graphql/mutations/mutations";
import { GET_USER_BY_CLERK_ID, GET_PLAN } from "@/graphql/queries/queries";
import { serverClient } from "@/lib/server/serverClient";

export async function createUser(userId: string, planName: string = "Free") {
  console.log("createUser() called with plan:", planName);
  if (!userId) throw new Error("No Clerk user ID provided");
  try {
    console.log("Clerk userId:", userId);

    if (!userId) {
      console.warn("User ID not found, skipping user creation.");
      return;
    }

    // Check if user already exists
    const { data: existingUserData } = await serverClient.query({
      query: GET_USER_BY_CLERK_ID,
      variables: { clerk_id: userId },
    });
    console.log("Existing user query result:", existingUserData);

    const existingUser = existingUserData?.usersByClerkId?.[0];
    if (existingUser) {
      console.log("User already exists:", existingUser.id);
      return;
    }

    // Get plan ID
    const { data: planData } = await serverClient.query({
      query: GET_PLAN,
      variables: { name: planName },
    });
    const planId = planData?.plans?.[0]?.id ?? 1;
    console.log("Resolved plan ID:", planId);

    // Create user
    const response = await serverClient.mutate({
      mutation: CREATE_USER,
      variables: { clerk_id: userId, plan_id: planId },
    });
    console.log("User created:", response);
  } catch (error) {
    console.error("Error in createUser:", error);
    throw error;
  }
}
