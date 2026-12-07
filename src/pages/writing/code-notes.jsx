import React from "react";
import Layout from "../../components/Layout";
import Seo from "../../components/SEO";
import CodeBlock from "../../components/CodeBlock";
import { Link } from "gatsby";
import { ArrowLeft } from "lucide-react";
import { snippets } from "../../data/snippets";

export const Head = () => (
  <Seo title="Code notes" description="Demo code snippets and working notes." />
);

export default function CodeNotes() {
  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-12 pb-24">
        <Link
          to="/writing"
          className="inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-brand dark:hover:text-sky-400"
        >
          <ArrowLeft size={14} /> All writing
        </Link>
        <h1 className="mt-4 text-3xl font-bold">Code notes</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Demo snippets and working notes.
        </p>

        <div className="mt-8 space-y-10">
          {snippets.map((s) => (
            <article key={s.id} id={s.id}>
              <div className="text-xs text-gray-500 dark:text-gray-400">{s.date}</div>
              <h2 className="mt-1 text-lg font-semibold">{s.title}</h2>
              {s.note && (
                <p className="mt-2 mb-3 text-sm text-gray-600 dark:text-gray-300">{s.note}</p>
              )}
              <CodeBlock code={s.code} language={s.language} />
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
