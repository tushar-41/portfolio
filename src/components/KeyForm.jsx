"use client";

import React, { useActionState } from "react";
import { signIn } from "@/app/actions";

const KeyForm = ({ title }) => {
  const [state, action, pending] = useActionState(signIn, { error: "" });
  return (
    <div className="min-h-screen max-w-md mx-auto px-4 pt-32">
      <h1 className="text-4xl font-serif">{title}</h1>
      <p className="mt-3 text-sm text-black/60 dark:text-white/60">
        Enter your key once. This browser stays signed in for 30 days.
      </p>
      <form action={action} className="mt-6 flex gap-3">
        <input
          name="key"
          type="password"
          required
          autoComplete="current-password"
          aria-label="Key"
          placeholder="Your key"
          className="min-w-0 flex-1 rounded-xl border border-black/20 dark:border-white/20 bg-transparent px-4 py-2 text-base outline-none focus:border-black dark:focus:border-white"
        />
        <button
          disabled={pending}
          className="rounded-xl bg-black dark:bg-white px-5 py-2 text-white dark:text-black disabled:opacity-50"
        >
          {pending ? "Checking..." : "Continue"}
        </button>
      </form>
      {state.error && <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">{state.error}</p>}
    </div>
  );
};

export default KeyForm;
