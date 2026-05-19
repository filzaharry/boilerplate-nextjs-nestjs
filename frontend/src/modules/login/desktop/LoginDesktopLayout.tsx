import { LoginBannerSection } from "../sections/LoginBannerSection";
import { LoginFormSection } from "../sections/LoginFormSection";

export function LoginDesktopLayout() {
  return (
    <>
      <LoginBannerSection />
      <section className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-container-padding bg-surface">
        <LoginFormSection />
      </section>
    </>
  );
}
