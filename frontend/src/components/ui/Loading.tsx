"use client";


interface LoadingProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  overlay?: boolean;
}

export function Loading({ size = "md", className = "", overlay = false }: LoadingProps) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
  };

  const spinner = (
    <div
      className={`${sizes[size]} border-primary border-t-transparent rounded-full animate-spin ${className}`}
    />
  );

  if (overlay) {
    return (
      <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-white/60 backdrop-blur-sm animate-in fade-in duration-300">
        <div className="flex flex-col items-center gap-3">
          {spinner}
          <p className="text-sm font-bold text-primary animate-pulse font-manrope">Please wait...</p>
        </div>
      </div>
    );
  }

  return spinner;
}
