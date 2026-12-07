import React, { useEffect, useState } from "react";
import { Link } from "gatsby";
import Layout from "../../components/Layout";
import Seo from "../../components/SEO";
import { fetchApprovedStories } from "../../utils/stories";

export const Head = () => (
  <Seo
    title="Blog"
    description="Stories shared by visitors to this site."
  />
);

export default function Blog() {
  const [stories, setStories] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchApprovedStories()
      .then((data) => {
        setStories(data);
        setStatus("loaded");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <Layout>
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-16">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Blog</h1>
          <Link
            to="/blog/submit"
            className="shrink-0 text-sm px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand dark:hover:border-sky-400"
          >
            Share your story
          </Link>
        </div>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Stories written and shared by visitors to this site.
        </p>

        {status === "loading" && (
          <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">Loading stories…</p>
        )}

        {status === "error" && (
          <p className="mt-8 text-sm text-red-600 dark:text-red-400">
            Couldn't load stories right now — try again in a moment.
          </p>
        )}

        {status === "loaded" && stories.length === 0 && (
          <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
            No stories yet —{" "}
            <Link to="/blog/submit" className="text-brand dark:text-sky-400 underline underline-offset-4">
              be the first to share one
            </Link>
            .
          </p>
        )}

        <div className="mt-8 space-y-6">
          {stories.map((s) => (
            <article
              key={s.id}
              className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">by {s.name}</div>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap">
                {s.content}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
