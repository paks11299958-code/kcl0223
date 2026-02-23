import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src={logo} alt="KCLKOREA" className="h-9 w-auto object-contain" />
            <p className="mt-3 text-sm text-primary-foreground/60 leading-relaxed">
              20년 이상의 전문 경력으로
              <br />
              IT 인프라의 안정적 운영을 보장합니다.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-4">서비스</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>스토리지 유지보수</li>
              <li>네트워크 유지보수</li>
              <li>서버 유지보수</li>
              <li>병원 전산장비</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary-foreground mb-4">연락처</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>TEL: 02-576-1899</li>
              <li>EMAIL: admin@kclkorea.co.kr</li>
              <li>서울시 강남구 압구정구 46길 5-10 압구정로데오스타 B동 304호</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} KCLKOREA. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
