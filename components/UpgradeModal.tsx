"use client";
import Link from "next/link";

interface UpgradeModalProps {
  onClose: () => void;
  message?: string;
}

export default function UpgradeModal({ onClose, message }: UpgradeModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 text-left">
        <h2 className="text-2xl font-semibold mb-4">Upgrade to Pro</h2>
        {message && <p className="text-gray-600 mb-4">{message}</p>}
        {/* <p className="text-gray-600 mb-6">
          You've reached your chatbot limit for your current plan. Upgrade to
          Pro for unlimited access.
        </p> */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:underline"
          >
            Cancel
          </button>
          <Link
            href="/pricing"
            className="px-4 py-2 bg-black text-white rounded"
          >
            Upgrade Now
          </Link>
        </div>
      </div>
    </div>
  );
}
