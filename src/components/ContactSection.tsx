import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const ContactSection = () => {
  const handleEmailClick = () => {
    const subject = encodeURIComponent("유지보수 문의");
    const body = encodeURIComponent(
      "안녕하세요, 유지보수 관련 문의드립니다.\n\n담당자명:\n기관명:\n연락처:\n\n문의 내용:\n"
    );
    window.location.href = `mailto:admin@kclkorea.co.kr?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-accent tracking-widest uppercase mb-3 block">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-foreground mb-4">
            유지보수 문의
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            전문 상담을 통해 귀사에 최적화된 유지보수 방안을 제안해 드립니다.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { icon: Phone, label: "전화 문의", value: "02-576-1899" },
                { icon: Mail, label: "이메일", value: "admin@kclkorea.co.kr" },
                { icon: MapPin, label: "주소", value: "서울시 강남구 압구정구 46길 5-10 압구정로데오스타 B동 304호" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                    <div className="font-medium text-foreground text-sm">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Email CTA */}
            <div className="text-center pt-4">
              <button
                onClick={handleEmailClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail size={16} />
                이메일로 문의하기
                <ExternalLink size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
