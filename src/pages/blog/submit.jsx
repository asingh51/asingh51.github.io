import React, { useState } from "react";
import { Link } from "gatsby";
import Layout from "../../components/Layout";
import Seo from "../../components/SEO";
import { submitStory } from "../../utils/stories";

export const Head = () => (
  <Seo
    title="Share your story"
    description="Write up your own story and share it on the blog."
  />
);

export default function SubmitStory() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("idle");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitStory({ name, title, content });
      setStatus("sent");
      setName("");
      setTitle("");
      setContent("");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <Layout>
        <section className="max-w-2xl mx-auto px-6 pt-16 pb-16">
          <h1 className="text-3xl font-bold">Thanks for sharing</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Your story is in for review — it'll show up on the{" "}
            <Link to="/blog" className="text-brand dark:text-sky-400 underline underline-offset-4">
              blog
            </Link>{" "}
            once it's approved.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm underline underline-offset-4 text-gray-500 dark:text-gray-400"
          >
            Share another story
          </button>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="max-w-2xl mx-auto px-6 pt-16 pb-16">
        <h1 className="text-3xl font-bold">Share your story</h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Write it up below. It'll be reviewed before it appears on the{" "}
          <Link to="/blog" className="text-brand dark:text-sky-400 underline underline-offset-4">
            blog
          </Link>
          .
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Your name
            </label>
            <input
              id="name"
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium">
              Story title
            </label>
            <input
              id="title"
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium">
              Your story
            </label>
            <textarea
              id="content"
              required
              rows={10}
              maxLength={8000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="px-4 py-2 rounded-xl bg-brand text-white text-sm hover:opacity-90 disabled:opacity-50"
          >
            {status === "sending" ? "Submitting…" : "Submit story"}
          </button>

          {status === "error" && (
            <p className="text-sm text-red-600 dark:text-red-400">
              Couldn't submit that — try again in a moment.
            </p>
          )}
        </form>
      </section>
    </Layout>
  );
}
