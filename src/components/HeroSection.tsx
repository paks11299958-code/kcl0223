import { motion } from "framer-motion";
import { ShieldCheck, Server, ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero opacity-85" />
      </div>

      {/* Floating glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[120px] animate-pulse-glow" />

      <div className="relative container mx-auto px-4 lg:px-8 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-8">
            <ShieldCheck size={16} className="text-steel-light" />
            <span className="text-sm font-medium text-steel-light">
              20년 이상의 전문 유지보수 경력
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight text-primary-foreground mb-6">
            병원 IT 인프라의
            <br />
            <span className="text-gradient">안정적 파트너</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mb-10 leading-relaxed">
            스토리지·네트워크·서버 유지보수부터 병원 전산장비까지,
            <br className="hidden md:block" />
            강력한 보안성과 최적의 성능으로 귀사의 시스템을 지킵니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-point text-point-foreground font-semibold text-base hover:opacity-90 transition-opacity"
            >
              유지보수 문의하기
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md border border-primary-foreground/20 text-primary-foreground font-medium text-base hover:bg-primary-foreground/5 transition-colors"
            >
              <Server size={18} />
              서비스 알아보기
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "20+", label: "년 경력" },
            { value: "500+", label: "유지보수 건수" },
            { value: "99.9%", label: "시스템 가동률" },
            { value: "24/7", label: "긴급 대응" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center px-4 py-6 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10"
            >
              <div className="text-3xl md:text-4xl font-heading font-extrabold text-accent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/60">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={28} className="text-primary-foreground/40" />
      </div>
    </section>
  );
};

export default HeroSection;
