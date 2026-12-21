import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";
import { profile } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return { title: `${c.title} | ${profile.name}`, description: c.summary };
}

function Step({
  n,
  name,
  children,
}: {
  n: string;
  name: string;
  children: React.ReactNode;
}) {
  return (
    <section className="step">
      <div>
        <p className="step-label">{n}</p>
        <h2 className="step-name">{name}</h2>
      </div>
      <div className="step-body">{children}</div>
    </section>
  );
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const other = cases.find((x) => x.slug !== c.slug);

  return (
    <main>
      <header className="case-head">
        <Link href="/#projects" className="back">
          프로젝트 목록으로
        </Link>
        <h1 className="case-title">{c.title}</h1>
        <p className="case-summary">{c.summary}</p>
        <p className="case-meta">{c.meta}</p>
      </header>

      <Step n="1" name="문제">
        {c.problem.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Step>

      <Step n="2" name="내 역할과 판단">
        <p>{c.role}</p>
        <ul className="decisions">
          {c.decisions.map((d) => (
            <li key={d.what} className="decision">
              <p className="decision-what">{d.what}</p>
              {d.why ? <p className="decision-why">{d.why}</p> : null}
            </li>
          ))}
        </ul>
      </Step>

      <Step n="3" name="과정">
        <div className="split">
          <div>
            <h3>AI가 한 것</h3>
            <ul className="bullets">
              {c.ai.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>내가 결정한 것</h3>
            <ul className="bullets">
              {c.me.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
        {c.caught ? (
          <div className="caught">
            <h3>AI의 실수를 잡은 일</h3>
            <ul className="bullets">
              {c.caught.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </Step>

      <Step n="4" name="결과">
        <div className="results">
          {c.results.map((r) => (
            <div key={r.label} className="result">
              <p className="result-label">{r.label}</p>
              <p className="result-value">{r.value}</p>
            </div>
          ))}
        </div>
        <div className="notes">
          {c.resultNotes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </Step>

      <Step n="5" name="배운 점">
        <ul className="bullets">
          {c.lessons.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Step>

      <Step n="6" name="링크">
        <div className="links">
          {c.links.map((l) =>
            l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ) : (
              <span key={l.label} className="note">
                {l.label}: {l.note}
              </span>
            )
          )}
        </div>
      </Step>

      <nav className="case-next" aria-label="다른 프로젝트">
        <Link href="/#projects">프로젝트 목록</Link>
        {other ? <Link href={`/projects/${other.slug}`}>다음: {other.title}</Link> : null}
      </nav>
    </main>
  );
}
