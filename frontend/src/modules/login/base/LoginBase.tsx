"use client";

import { useAppStore } from "@/store/useAppStore";
import { useEffect } from "react";
import { LoginDesktopLayout } from "../desktop/LoginDesktopLayout";
import { LoginMobileLayout } from "../mobile/LoginMobileLayout";
import { LoginBackgroundDecoration } from "../sections/LoginBackgroundDecoration";

export function LoginBase() {
  const { fetchProjectSettings } = useAppStore();

  useEffect(() => {
    fetchProjectSettings();
  }, [fetchProjectSettings]);

  return (
    <main className="flex min-h-screen w-full bg-background font-manrope selection:bg-primary-fixed selection:text-on-primary-fixed overflow-hidden">
      <LoginDesktopLayout />
      <LoginMobileLayout />
      <LoginBackgroundDecoration />
    </main>
  );
}
