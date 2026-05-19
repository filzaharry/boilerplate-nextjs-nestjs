import { LoginFormSection } from "../sections/LoginFormSection";

export function LoginMobileLayout() {
  return (
    <section className="w-full lg:hidden flex flex-col justify-center items-center p-container-padding bg-surface">
      <LoginFormSection showMobileLogo />
    </section>
  );
}
