import { SignInButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white text-gray-900 px-6 py-12 lg:px-8 w-full">
      <div className="w-full max-w-screen-xl px-4 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-8">
          Wingman AI
        </h1>
        <h1 className="text-4xl font-bold mb-4">Welcome to Wingman AI</h1>
        <p className="text-lg text-gray-600 mb-12">
          Supercharge your productivity with AI. Choose a plan that suits your
          needs.
        </p>

        <div className="mb-8">
          <p className="text-gray-600">
            Already have an account?{" "}
            <SignInButton mode="modal" fallbackRedirectUrl="/after-login">
              <span className="text-blue-600 hover:underline cursor-pointer">
                Sign in here
              </span>
            </SignInButton>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 justify-center w-full">
          {/* Free Plan */}
          <div className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">Free</h2>
            <p className="text-gray-500 mb-4">Basic access to AI chat</p>
            <p className="text-3xl font-bold mb-4">
              $0<span className="text-base font-medium">/mo</span>
            </p>
            <ul className="text-left space-y-2 mb-6">
              <li>✅ Limited chat messages</li>
              <li>✅ Community support</li>
              <li>⛔ No file uploads</li>
            </ul>
            <Link
              href="/login?plan=free"
              className="block text-center bg-gray-900 text-white py-2 rounded"
            >
              Get Started
            </Link>
          </div>

          {/* Standard Plan */}
          <div className="border rounded-lg p-6 shadow-md bg-gray-50">
            <h2 className="text-2xl font-semibold mb-2">Standard</h2>
            <p className="text-gray-500 mb-4">For individuals</p>
            <p className="text-3xl font-bold mb-4">
              $12<span className="text-base font-medium">/mo</span>
            </p>
            <ul className="text-left space-y-2 mb-6">
              <li>✅ Unlimited chat messages</li>
              <li>✅ File uploads</li>
              <li>✅ Email support</li>
            </ul>
            <Link
              href="/login?plan=standard"
              className="block text-center bg-blue-600 text-white py-2 rounded"
            >
              Choose Standard
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">Pro</h2>
            <p className="text-gray-500 mb-4">For professionals & teams</p>
            <p className="text-3xl font-bold mb-4">
              $29<span className="text-base font-medium">/mo</span>
            </p>
            <ul className="text-left space-y-2 mb-6">
              <li>✅ Everything in Standard</li>
              <li>✅ Priority support</li>
              <li>✅ API access</li>
            </ul>
            <Link
              href="/login?plan=pro"
              className="block text-center bg-black text-white py-2 rounded"
            >
              Go Pro
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
