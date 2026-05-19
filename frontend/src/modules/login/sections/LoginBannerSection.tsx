import { Droplets, Globe, ShieldCheck } from "lucide-react";

export function LoginBannerSection() {
  return (
    <section
      className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-container-padding overflow-hidden"
      style={{ background: "linear-gradient(135deg, #001a41 0%, #0058bc 50%, #4c4aca 100%)" }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-tertiary/20 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary-container/30 blur-[140px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
        <div className="mb-section-gap">
          <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-lg transform rotate-12 mb-unit">
            <Droplets className="text-primary w-12 h-12" />
          </div>
        </div>

        <h1 className="text-on-primary font-display-lg text-display-lg mb-gutter">Liquid Dashboard</h1>
        <p className="text-on-primary/80 font-body-lg text-body-lg mb-section-gap leading-relaxed">
          Experience the next evolution of data visualization with our fluid, high-density interface designed for professional precision.
        </p>
      </div>

      <div className="absolute bottom-container-padding left-container-padding right-container-padding flex justify-between items-center">
        <span className="text-on-primary/60 font-label-sm text-label-sm">© 2024 Liquid Dashboard</span>
        <div className="flex gap-element-gap"></div>
      </div>
    </section>
  );
}
