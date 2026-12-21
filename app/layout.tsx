import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { profile } from "@/content/site";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role} 포트폴리오`,
  description: profile.headline.replace("\n", " "),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="wrap">
          <nav className="nav" aria-label="주요 메뉴">
            <Link href="/" className="nav-home">
              {profile.name}
            </Link>
            <div className="nav-links">
              <Link href="/#projects">프로젝트</Link>
              <Link href="/#about">소개</Link>
              <Link href="/#contact">연락</Link>
            </div>
          </nav>
          {children}
          <footer className="footer">
            {profile.name} {profile.role} 포트폴리오
          </footer>
        </div>
      </body>
    </html>
  );
}
