import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import hospital1 from "@/assets/hospital-1.jpg";
import hospital2 from "@/assets/hospital-2.jpg";
import hospital3 from "@/assets/hospital-3.jpg";
import hospital4 from "@/assets/hospital-4.jpg";
import hospital5 from "@/assets/hospital-5.jpg";
import hospital6 from "@/assets/hospital-6.jpg";
import hospital7 from "@/assets/hospital-7.jpg";
import hospital8 from "@/assets/hospital-8.jpg";

const references = [
  { name: "서울대학교병원", category: "상급종합병원", image: hospital1 },
  { name: "삼성서울병원", category: "상급종합병원", image: hospital2 },
  { name: "세브란스병원", category: "상급종합병원", image: hospital3 },
  { name: "아산병원", category: "상급종합병원", image: hospital4 },
  { name: "국립중앙의료원", category: "국립병원", image: hospital5 },
  { name: "분당서울대병원", category: "종합병원", image: hospital6 },
  { name: "강북삼성병원", category: "종합병원", image: hospital7 },
  { name: "한양대학교병원", category: "대학병원", image: hospital8 },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-accent tracking-widest uppercase mb-3 block">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-4">
            주요 병원 레퍼런스
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            대한민국 주요 의료기관의 IT 인프라를 안정적으로 운영하고 있습니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {references.map((ref, i) => (
            <motion.div
              key={ref.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group relative rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow aspect-square"
            >
              {/* Background image */}
              <img
                src={ref.image}
                alt={ref.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent transition-opacity" />
              {/* White accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                <span className="inline-block text-[10px] font-semibold tracking-wider uppercase text-foreground bg-white/90 px-2 py-0.5 rounded mb-2">
                  {ref.category}
                </span>
                <h3 className="font-heading font-bold text-card text-sm lg:text-base">
                  {ref.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-muted-foreground"
        >
          {["ISO 27001 보안 준수", "ISMS 인증 지원", "의료정보 보호 전문"].map(
            (item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-accent" />
                <span>{item}</span>
              </div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
