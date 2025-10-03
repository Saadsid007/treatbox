"use client";

import { FcGoogle } from "react-icons/fc";

export default function LoginModal({ show, onClose, onGoogleSignIn }) {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm text-center relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-gray-800">&times;</button>
        <h2 className="text-2xl font-bold mb-4 text-gray-800 ">Login / Sign Up</h2>
        <p className="text-gray-600 mb-8">Join Treatbox to Order your favorite food.</p>
        <button
          onClick={onGoogleSignIn}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 border rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
        >
          <FcGoogle size={24} />
          Sign In with Google
        </button>
      </div>
    </div>
  );
}