import { motion } from "framer-motion";
import { HardDrive, Network, Server, Monitor } from "lucide-react";

const services = [
  {
    icon: HardDrive,
    title: "스토리지 유지보수",
    description:
      "SAN/NAS 스토리지 시스템의 안정적 운영과 데이터 보호를 위한 전문 유지보수 서비스를 제공합니다.",
    features: ["장애 예방 모니터링", "펌웨어 업데이트", "용량 관리 및 최적화"],
  },
  {
    icon: Network,
    title: "네트워크 유지보수",
    description:
      "L2/L3 스위치, 방화벽, VPN 등 네트워크 장비의 안정적 운영을 보장합니다.",
    features: ["네트워크 보안 관리", "트래픽 분석 및 최적화", "장비 교체 및 업그레이드"],
  },
  {
    icon: Server,
    title: "서버 유지보수",
    description:
      "x86, UNIX 서버 등 다양한 서버 환경에 대한 전문적인 유지보수를 수행합니다.",
    features: ["하드웨어 점검 및 교체", "OS 패치 관리", "성능 튜닝"],
  },
  {
    icon: Monitor,
    title: "병원 전산장비",
    description:
      "EMR, PACS, OCS 등 병원 핵심 전산 시스템의 안정적 운영을 지원합니다.",
    features: ["의료정보 보안 관리", "시스템 이중화 구성", "24시간 긴급 대응"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-point tracking-widest uppercase mb-3 block">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-4">
            전문 유지보수 서비스
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            20년 이상 축적된 기술력으로 IT 인프라 전 영역에 걸친 체계적인 유지보수 서비스를 제공합니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              className="group relative rounded-xl border border-border bg-card p-8 shadow-card hover:shadow-card-hover transition-shadow duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
                  <service.icon size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5">
                    {service.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
