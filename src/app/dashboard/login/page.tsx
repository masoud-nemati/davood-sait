
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { app } from "@/lib/firebase";

export default function DashboardLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  
async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const auth = getAuth(app);

    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    const idToken = await credential.user.getIdToken();

    const response = await fetch("/api/admin/session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idToken }),
    });

    if (!response.ok) {
      await auth.signOut();
      throw new Error("Access denied");
    }

    router.replace("/dashboard/analytics");
  } catch {
    setError("ورود ناموفق بود یا دسترسی مدیر مجاز نیست.");
  } finally {
    setLoading(false);
  }
}


  return (
    <main className="min-h-screen flex items-center justify-center bg-black px-5 text-white">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111] p-8 shadow-2xl"
      >
        <h1 className="mb-2 text-3xl font-bold text-yellow-400">
          Admin Login
        </h1>

        <p className="mb-8 text-sm text-gray-400">
          Masoud Nemati Dashboard
        </p>

        <label className="mb-2 block text-sm">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-5 w-full rounded-lg border border-white/10 bg-black p-3 outline-none focus:border-yellow-500"
        />

        <label className="mb-2 block text-sm">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-5 w-full rounded-lg border border-white/10 bg-black p-3 outline-none focus:border-yellow-500"
        />

        {error && (
          <p className="mb-4 text-sm text-red-400">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-yellow-500 p-3 font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}
