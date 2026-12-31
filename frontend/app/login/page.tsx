"use client";

import { Eye, EyeOff, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import Field from "@/components/Field";
import { getCaptcha, login } from "@/lib/api";
import { saveLogin } from "@/lib/auth";
import type { Captcha } from "@/lib/types";

// akun demo langsung terisi, sama dengan data awal di backend
const demo = { email: "oktova@email.com", password: "Oktovalolos123!" };

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(demo.email);
  const [password, setPassword] = useState(demo.password);
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState<Captcha>();
  const [answer, setAnswer] = useState("");
  const [attempt, setAttempt] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // gambar baru diambil setiap kali angka attempt berubah
  useEffect(() => {
    getCaptcha().then(setCaptcha, (error) => setError(error.message));
  }, [attempt]);

  function changeCaptcha(message = "") {
    setError(message);
    setAnswer("");
    setAttempt(attempt + 1);
  }

  async function submitLogin(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setError("");
    if (!email || !password || !answer) return;

    setLoading(true);
    try {
      const { token, user } = await login({
        email,
        password,
        captcha_id: captcha?.id ?? "",
        captcha_answer: answer,
      });
      saveLogin(token, user);
      router.replace("/");
    } catch (error) {
      setSubmitted(false);
      setLoading(false);
      // captcha hanya bisa dipakai satu kali, jadi diganti setelah gagal
      changeCaptcha((error as Error).message);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-7 p-4">
      <Image src="/logo.svg" alt="TataTugas" width={190} height={40} loading="eager" />

      <form onSubmit={submitLogin} noValidate className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 sm:p-9">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Masuk</h1>
          <p className="mt-1 text-muted">Lanjutkan ke daftar task tim kamu.</p>
        </div>

        <Field id="email" label="Email" error={submitted && !email ? "Email wajib diisi" : ""}>
          <input
            id="email"
            className="input h-11"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </Field>

        <Field id="password" label="Password" error={submitted && !password ? "Password wajib diisi" : ""}>
          <div className="relative mt-1">
            <input
              id="password"
              className="input mt-0 h-11 pr-11"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              className="button-icon absolute top-1.5 right-1.5"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </Field>

        <Field id="captcha" label="Kode captcha" error={submitted && !answer ? "Kode captcha wajib diisi" : ""}>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <div className="flex h-11 w-36 shrink-0 justify-center rounded-lg border border-gray-300">
              {captcha && (
                <Image src={captcha.image} alt="Gambar berisi 5 angka" width={137} height={42} className="contrast-150 grayscale" />
              )}
            </div>
            <button type="button" aria-label="Ganti gambar captcha" className="button-icon" onClick={() => changeCaptcha()}>
              <RefreshCw size={18} />
            </button>
            <input
              id="captcha"
              className="input mt-0 h-11 flex-1 basis-32"
              placeholder="Ketik angka"
              inputMode="numeric"
              maxLength={5}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              autoComplete="off"
            />
          </div>
        </Field>

        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className="button h-11 w-full" disabled={loading}>
          {loading ? "Memproses..." : "Masuk"}
        </button>

        <div className="rounded-lg bg-surface p-4 text-sm text-muted">
          <h2 className="mb-1 font-semibold text-ink">Akun demo</h2>
          <p>Email: oktova@email.com, brahmana@email.com, atau kenedi@email.com</p>
          <p>Password: {demo.password}</p>
        </div>
      </form>
    </main>
  );
}
