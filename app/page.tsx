import Link from "next/link";
import { about, career, profile, strengths } from "@/content/site";
import { cases } from "@/content/cases";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">{profile.role}</p>
        <p className="hero-name">{profile.name}</p>
        <h1 className="hero-headline">{profile.headline}</h1>
        <ul className="strengths">
          {strengths.map((s) => (
            <li key={s.title} className="strength">
              <h3>{s.title}</h3>
              <p>{s.proof}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" id="projects">
        <h2 className="section-title">프로젝트</h2>
        <p className="section-lead">
          모든 프로젝트를 문제, 판단, 과정, 결과, 배운 점 순서로 정리했습니다.
        </p>
        <div className="cards">
          {cases.map((c) => (
            <Link key={c.slug} href={`/projects/${c.slug}`} className="card">
              <span className="card-order">{c.order}</span>
              <h3 className="card-title">{c.title}</h3>
              <p className="card-summary">{c.summary}</p>
              <dl className="card-facts">
                {c.facts.map((f) => (
                  <div key={f.label} className="card-fact">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="card-more">자세히 보기</span>
            </Link>
          ))}
          <div className="card card-empty" aria-label="최종 프로젝트 준비 중">
            <span className="card-order">03</span>
            <h3 className="card-title">최종 프로젝트</h3>
            <p className="card-summary">준비 중입니다. 다음 3주 동안 만들어 이 칸에 채웁니다.</p>
          </div>
        </div>
      </section>

      <section className="section" id="career">
        <h2 className="section-title">경력</h2>
        <p className="section-lead">디자인 약 4년, 운영 약 1년 반을 일했습니다.</p>
        <div className="career">
          {career.map((c) => (
            <div key={c.company} className="career-row">
              <div>
                <h3 className="career-company">{c.company}</h3>
                <p className="career-period">{c.period}</p>
              </div>
              <div>
                <p className="career-role">{c.role}</p>
                <p className="career-result">{c.result}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <h2 className="section-title">소개</h2>
        <div className="about">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="tools">
          {about.tools.map((t) => (
            <div key={t.label} className="tool-row">
              <dt>{t.label}</dt>
              <dd>{t.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" id="contact">
        <h2 className="section-title">연락</h2>
        <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </section>
    </main>
  );
}
