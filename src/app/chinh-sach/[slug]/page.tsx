import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BctBadge } from "@/components/shop/BctBadge";
import { POLICIES, getPolicy } from "@/lib/policies";

interface PolicyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POLICIES.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) return {};
  return {
    title: `${policy.title} | LIVORA Official`,
    description: policy.summary,
    alternates: { canonical: `/chinh-sach/${policy.slug}` },
  };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  const policy = getPolicy(slug);
  if (!policy) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <Breadcrumb items={[{ label: "Chính sách", href: "/chinh-sach" }, { label: policy.title }]} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <nav aria-label="Các chính sách" className="lg:col-span-3 lg:sticky lg:top-36 rounded-3xl bg-white p-3">
          <ul className="space-y-1">
            {POLICIES.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/chinh-sach/${p.slug}`}
                  aria-current={p.slug === policy.slug ? "page" : undefined}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${p.slug === policy.slug ? "bg-brand-rose-light text-[#933D33]" : "text-[#4A3B3A] hover:bg-[#FAF6F2]"}`}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="lg:col-span-9 rounded-3xl bg-white p-6 sm:p-10 space-y-8">
          <header className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-black text-[#1E1616] tracking-tight">{policy.title}</h1>
            <p className="text-base text-[#5A4D4B] max-w-2xl">{policy.summary}</p>
            <p className="text-xs text-brand-muted">
              Cập nhật ngày <time dateTime={policy.updated}>{new Intl.DateTimeFormat("vi-VN").format(new Date(policy.updated))}</time>
            </p>
          </header>
          {policy.sections.map((s) => (
            <section key={s.heading} className="space-y-3 max-w-3xl">
              <h2 className="text-lg sm:text-xl font-black text-brand-charcoal">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="text-[15px] leading-7 text-[#4A3B3A]">{p}</p>
              ))}
              {s.list && (
                <ul className="list-disc pl-5 space-y-2 marker:text-brand-rose">
                  {s.list.map((li) => (
                    <li key={li} className="text-[15px] leading-7 text-[#4A3B3A]">{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <div className="pt-6 border-t border-[#F3EBE7]"><BctBadge /></div>
        </article>
      </div>
    </div>
  );
}
