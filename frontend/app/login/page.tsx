"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import Field from "@/components/Field";
import { login } from "@/lib/api";
import { saveLogin } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submitLogin(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setError("");
    if (!username || !password) return;

    setLoading(true);
    try {
      const { token, user } = await login(username, password);
      saveLogin(token, user.name);
      router.replace("/");
    } catch (error) {
      setError((error as Error).message);
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={submitLogin}
        noValidate
        className="w-full max-w-sm space-y-4 rounded-2xl border border-gray-200 bg-white p-8"
      >
        <Image src="/logo.svg" alt="TataTugas" width={171} height={36} loading="eager" />
        <h1 className="text-gray-600">Masuk untuk melihat papan task tim.</h1>

        <Field label="Username" error={submitted && !username ? "Username wajib diisi" : ""}>
          <input
            className="input"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
          />
        </Field>
        <Field label="Password" error={submitted && !password ? "Password wajib diisi" : ""}>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
        </Field>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className="button w-full" disabled={loading}>
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </main>
  );
}
