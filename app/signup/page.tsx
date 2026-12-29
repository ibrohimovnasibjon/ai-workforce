"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";


export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { error } = await getSupabase().auth.signUp({
        email,
        password,
      });

      setMessage(
        error ? error.message : "Check your email to verify your account."
      );
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-950 p-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md space-y-5 rounded-2xl bg-gray-900 p-8"
      >
        <h1 className="text-3xl font-bold text-white">Create Account</h1>

        <input
          type="email"
          placeholder="Email address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg bg-gray-800 p-3 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg bg-gray-800 p-3 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 p-3 text-white"
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        {message && <p className="text-white">{message}</p>}
      </form>
    </main>
  );
}