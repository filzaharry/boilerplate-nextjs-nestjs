import { useAppStore } from "@/store/useAppStore";
import { Droplets } from "lucide-react";

export function LoginBannerSection() {
  const { projectLogo, projectTitle, projectSubtitle } = useAppStore();

  return (
    <section className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-container-padding overflow-hidden bg-slate-950">
      <style>{`
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-bg {
          background: linear-gradient(-45deg, #020617, #061936, #002e6b, #0a1f42, #020617);
          background-size: 400% 400%;
          animation: gradient-shift 16s ease infinite;
        }
      `}</style>

      {/* Premium High-Tech Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Mesh gradient base with shifting animation */}
        <div className="absolute inset-0 opacity-95 animated-bg" />
        
        {/* Cyberpunk Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />

        {/* Ambient Glowing Orbs */}
        <div className="absolute top-[5%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-500/15 blur-[150px] animate-pulse" style={{ animationDuration: '12s' }} />
        
        {/* Subtle Tech Dot Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 0)",
            backgroundSize: "24px 24px"
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg">
        <div className="mb-section-gap">
          <div className="w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 bg-white rounded-3xl flex items-center justify-center shadow-lg mb-unit overflow-hidden p-5">
            {projectLogo ? (
              <img src={`/api/be${projectLogo}`} alt="Logo" className="w-full h-full object-contain" />
            ) : (
              <Droplets className="text-primary w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24" />
            )}
          </div>
        </div>

        <h1 className="text-on-primary font-display-lg text-display-lg mb-gutter">{projectTitle}</h1>
        <p className="text-on-primary/80 font-body-lg text-body-lg mb-section-gap leading-relaxed">
          {projectSubtitle || "Experience the next evolution of data visualization with our fluid, high-density interface designed for professional precision."}
        </p>
      </div>

      <div className="absolute bottom-container-padding left-container-padding right-container-padding flex justify-between items-center">
        <span className="text-on-primary/60 font-label-sm text-label-sm">© {new Date().getFullYear()} {projectTitle}</span>
        <div className="flex gap-element-gap"></div>
      </div>
    </section>
  );
}
