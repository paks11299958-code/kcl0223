import { motion } from "framer-motion";
import { Building2, User, Briefcase, MapPin, Phone, Calendar } from "lucide-react";

const companyInfo = [
  { icon: Building2, label: "회사명", value: "케이씨엘코리아 (KCLKOREA)" },
  { icon: User, label: "대표이사", value: "최성규" },
  {
    icon: Briefcase,
    label: "사업분야",
    value: [
      "시스템 구축 및 유지보수 / 관리",
      "네트워크 구축 / 유지보수",
      "인프라 구축 / 컨설팅",
      "보안 컨설팅",
      "백업 / 이중화",
    ],
  },
  {
    icon: MapPin,
    label: "주소",
    value: "서울시 강남구 압구정구 46길 5-10 압구정로데오스타 B동 304호",
  },
  {
    icon: Phone,
    label: "연락처",
    value: "TEL : (02) 576-1899 | FAX : (02) 576-1898",
  },
  {
    icon: Calendar,
    label: "설립연도",
    value: "2013년 08월",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-point font-semibold tracking-wide uppercase text-sm">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-foreground">
            회사소개
          </h2>
          <div className="w-16 h-1 bg-point mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
            케이씨엘코리아
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            케이씨엘코리아는 기업의{" "}
            <span className="text-point font-semibold">Digital Transformation</span>을
            위한 IT Infra 구축, 컨설팅, 서비스 전문 기업입니다.
          </p>
        </motion.div>

        {/* Company info cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-card rounded-2xl shadow-lg border border-border overflow-hidden"
        >
          {companyInfo.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-start gap-4 px-6 md:px-10 py-5 ${index !== companyInfo.length - 1 ? "border-b border-border" : ""
                }`}
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-point/10 flex items-center justify-center mt-0.5">
                <item.icon className="w-5 h-5 text-point" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 flex-1">
                <span className="text-sm font-semibold text-foreground min-w-[80px]">
                  {item.label}
                </span>
                {Array.isArray(item.value) ? (
                  <ul className="text-muted-foreground text-sm space-y-1">
                    {item.value.map((v) => (
                      <li key={v} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-point inline-block flex-shrink-0" />
                        {v}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted-foreground text-sm">
                    {item.value}
                  </span>
                )}
              </div>
            </div>
          ))}

          {/* 사업기간 */}
          <div className="px-6 md:px-10 py-4 bg-point/5 text-center">
            <span className="text-sm text-muted-foreground">
              해당부문 사업기간 : <span className="font-semibold text-foreground">2013년 08월 ~ 현재</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
