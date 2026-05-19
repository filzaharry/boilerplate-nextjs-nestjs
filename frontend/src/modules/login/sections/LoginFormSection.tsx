"use client";

import { Mail, Droplets, Loader2 } from "lucide-react";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { TextInput } from "@/components/ui/TextInput";
import { useState } from "react";
import { AuthService } from "@/services/auth.service";
import { useRouter } from "next/navigation";

import { useAppStore } from "@/store/useAppStore";

type LoginFormSectionProps = {
  showMobileLogo?: boolean;
};

export function LoginFormSection({ showMobileLogo = false }: LoginFormSectionProps) {
  const { projectLogo, projectTitle } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const username = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await AuthService.login({ username, password });

      // Redirect to dashboard
      router.push("/");
      router.refresh();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Invalid email or password";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      {showMobileLogo && (
        <div className="flex items-center justify-center mb-section-gap gap-unit">
          {projectLogo ? (
            <img src={`/api/be${projectLogo}`} alt="Logo" className="w-10 h-10 object-contain rounded-lg" />
          ) : (
            <Droplets className="text-primary w-10 h-10" />
          )}
          <span className="text-primary font-headline-xl text-headline-xl">{projectTitle}</span>
        </div>
      )}

      <div className="mb-section-gap">
        <h2 className="text-on-surface font-headline-xl text-headline-xl mb-unit">Welcome back</h2>
        <p className="text-on-surface-variant font-body-md text-body-md">
          Enter your credentials to access dashboard
        </p>
      </div>

      <form className="space-y-gutter" onSubmit={handleSubmit}>
        {error && (
          <div className="p-3 bg-error-container text-on-error-container text-body-sm rounded-lg border border-error">
            {error}
          </div>
        )}

        <div className="space-y-unit">
          <label className="block font-label-sm text-label-sm text-on-surface ml-unit" htmlFor="email">
            Email or Username
          </label>
          <TextInput
            id="email"
            name="email"
            placeholder="name@company.com"
            type="text"
            required
            icon={<Mail className="w-5 h-5" />}
          />
        </div>

        <div className="space-y-unit">
          <div className="flex justify-between items-center px-unit">
            <label className="font-label-sm text-label-sm text-on-surface" htmlFor="password">
              Password
            </label>
          </div>
          <PasswordInput
            id="password"
            name="password"
            placeholder="••••••••"
            required
          />
          <div className="w-full flex justify-between">
            <div></div>
            {/* <a className="text-primary font-label-sm text-label-sm hover:underline" href="#">
              Forgot Password?
            </a> */}
          </div>
        </div>

        <button
          className="w-full py-4 mt-4 bg-primary text-on-primary font-md text-md rounded-full shadow-[0_10px_20px_rgba(0,88,188,0.2)] hover:shadow-[0_15px_30px_rgba(0,88,188,0.3)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
          type="submit"
          disabled={loading}
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
        </button>
      </form>
    </div>
  );
}
