import React from "react";
import Layout from "../components/Layout";
import Seo from "../components/SEO";
import { motion } from "framer-motion";
import { Link } from "gatsby";
import { Mail, Download, Linkedin } from "lucide-react";
import ArchDiagram from "../components/ArchDiagram";
import OpenToWorkBadge from "../components/OpenToWorkBadge";
import { testimonials } from "../data/testimonials";

export const Head = () => <Seo />;

export default function Home() {
  return (
    <Layout>
      <section className="relative overflow-hidden">
        <ArchDiagram
          decorative
          className="pointer-events-none absolute bottom-4 right-0 w-[420px] max-w-none hidden lg:block"
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              src="/images/Sticker2.png"
              alt="Abhay Singh"
              className="h-24 w-24 sm:h-32 sm:w-32 md:hidden rounded-full object-cover ring-4 ring-white dark:ring-gray-900 shadow-lg mx-auto mb-4"
            />

            <OpenToWorkBadge />

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-4 text-3xl sm:text-5xl font-bold leading-tight tracking-tight"
            >
              Software Engineer → <span className="text-brand dark:text-sky-400">Engineering Lead</span>
            </motion.h1>

            <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-2xl sm:hidden">
              Tech Lead at Deloitte, founder of <Link to="/projects/jobminglr" className="underline underline-offset-4">JobMinglr</Link>.
              Built: <Link to="/projects/cdc-vaccine-system" className="underline underline-offset-4">$50M CDC AWS re-platform</Link>,{" "}
              <Link to="/projects/state-of-illinois-disease-surveillance" className="underline underline-offset-4">Illinois HL7/Bedrock RAG pipeline</Link> (AWS re:Invent, 2nd place).
            </p>
            <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-2xl hidden sm:block">
              I'm Abhay (Sunny). Tech Lead at Deloitte and founder of{" "}
              <Link to="/projects/jobminglr" className="underline underline-offset-4 hover:text-brand dark:hover:text-sky-400">JobMinglr</Link>.
              Recent work: re-platformed a{" "}
              <Link to="/projects/cdc-vaccine-system" className="underline underline-offset-4 hover:text-brand dark:hover:text-sky-400">CDC vaccine-administration system</Link>{" "}
              to AWS for $50M in savings, led a 10-engineer team on an{" "}
              <Link to="/projects/state-of-illinois-disease-surveillance" className="underline underline-offset-4 hover:text-brand dark:hover:text-sky-400">AWS Bedrock RAG pipeline</Link>{" "}
              processing 3M+ HL7 records for Illinois (2nd place, Deloitte AWS Innovation
              Challenge), and shipped a Humana prior-authorization platform (Athena, Availity X12
              278) in 5 weeks.
            </p>

            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 max-w-2xl sm:hidden">
              Looking for a <strong className="text-gray-900 dark:text-gray-100">Tech Lead</strong> role
              — healthcare, fintech, or infra. Remote (US) or hybrid Austin, TX.
            </p>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 max-w-2xl hidden sm:block">
              Looking for a <strong className="text-gray-900 dark:text-gray-100">Tech Lead</strong> role
              at a Series B+ product company in healthcare, fintech, or infrastructure, owning a
              system end-to-end for a team of 5–15 engineers. Full-time, remote (US) or hybrid from
              Austin, TX.
            </p>
            <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
              Core stack: React, AWS (Bedrock, Lambda), HL7/X12, PostgreSQL<span className="hidden sm:inline">, Java/Spring, Node.js, Kafka, Docker</span>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:abhaysingh200009@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-5 py-3 font-semibold hover:bg-brand-dark transition"
              >
                <Mail size={16} /> <span className="sm:hidden">Contact</span><span className="hidden sm:inline">Contact Me</span>
              </a>
              <a
                href="/abhay-singh.vcf"
                download
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                <Download size={16} /> <span className="sm:hidden">Save Contact</span><span className="hidden sm:inline">Save My Contact</span>
              </a>
              <Link
                to="/projects"
                className="text-sm font-semibold text-brand dark:text-sky-400 hover:underline underline-offset-4 px-2"
              >
                <span className="sm:hidden">Case Studies →</span><span className="hidden sm:inline">View Case Studies →</span>
              </Link>
              <a
                href="https://www.linkedin.com/in/abbi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center h-11 w-11 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-brand hover:border-brand dark:text-gray-400 dark:hover:text-sky-400 dark:hover:border-sky-400 transition"
              >
                <Linkedin size={18} />
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 sm:hidden">
              👋 Say hi at Out &amp; Equal.
            </p>
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
              👋 Say hi at Out &amp; Equal — always up for talking systems design, career pivots, or
              good taco spots in Austin.
            </p>
          </div>

          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            src="/images/Sticker2.png"
            alt="Abhay Singh"
            className="hidden md:block h-40 w-40 rounded-full object-cover ring-4 ring-white dark:ring-gray-900 shadow-lg justify-self-center"
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
          <div>
            <div className="text-2xl font-bold text-brand dark:text-sky-400">10+ yrs</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Building & shipping</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-brand dark:text-sky-400">99.9%+</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">SLA targets achieved</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-brand dark:text-sky-400">$50M</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Infra cost saved (CDC re-host)</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-brand dark:text-sky-400">6→mid</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Mentored juniors to mid-level</div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-12">
        <h2 className="text-xl font-semibold">Focus Areas</h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Each tag links to the case study or post that backs it up.</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {[
            { t: "System design", to: "/projects/cdc-vaccine-system" },
            { t: "Service contracts & SLAs", to: "/projects/cdc-vaccine-system" },
            { t: "Observability (logs/metrics/traces)", to: "/projects/cdc-vaccine-system" },
            { t: "Resiliency (retries/DLQ/circuit breakers)", to: "/projects/cdc-vaccine-system" },
            { t: "CI/CD & release hygiene", to: "/writing/why-fridays-are-for-demos" },
            { t: "Cost-aware architectures", to: "/writing/adrs-that-survive-contact-with-reality" },
            { t: "Mentorship & review rubrics", to: "/writing/the-30-60-90-mentorship-playbook" },
            { t: "HL7/eICR & public health data", to: "/projects/state-of-illinois-disease-surveillance" },
            { t: "GenAI pilots (Bedrock)", to: "/projects/state-of-illinois-disease-surveillance" },
          ].map(({ t, to }) => (
            <Link
              key={t}
              to={to}
              className="rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1 hover:border-brand hover:text-brand dark:hover:border-sky-400 dark:hover:text-sky-400 transition"
            >
              {t}
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-semibold">Architecture Principles</h3>
            <ul className="mt-3 list-disc pl-5 text-sm space-y-1 text-gray-600 dark:text-gray-300">
              <li>Contracts first; decouple with clear SLAs and error budgets.</li>
              <li>Resiliency as a habit: timeouts, idempotency, DLQs, bulkheads.</li>
              <li>Observability by default: dashboards before launch.</li>
              <li>Cost is a feature: right-size, lifecycle, autoscale.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-lg font-semibold">Leadership & Delivery</h3>
            <ul className="mt-3 list-disc pl-5 text-sm space-y-1 text-gray-600 dark:text-gray-300">
              <li>Calm delivery rhythm: ruthless prioritization, demo &gt; status.</li>
              <li>Mentorship tracks: pairing plan, review checklist, growth goals.</li>
              <li>ADRs for decisions: options, trade-offs, rollback plan.</li>
              <li>Hiring signals: problem framing, systems thinking, comms.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-12">
        <h2 className="text-xl font-semibold">What people I've worked with say</h2>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Named LinkedIn recommendations —{" "}
          <a
            href="https://www.linkedin.com/in/abbi"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-brand dark:hover:text-sky-400"
          >
            verify on LinkedIn
          </a>
          .
        </p>
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 text-sm flex flex-col"
            >
              <p className="text-gray-700 dark:text-gray-300 flex-1">“{t.quote}”</p>
              <footer className="mt-4 text-xs">
                <div className="font-semibold text-gray-900 dark:text-gray-100">{t.name}</div>
                <div className="text-gray-500 dark:text-gray-400">{t.title}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 text-center">
          <h3 className="text-xl font-semibold">Looking for an emerging Tech Lead?</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            I’m happy to share deeper architecture docs, dashboards, and ADRs on request.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:abhaysingh200009@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl bg-brand text-white px-5 py-3 font-semibold hover:bg-brand-dark transition"
            >
              <Mail size={16} /> Contact
            </a>
            <a
              href="/abhay-singh.vcf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              <Download size={16} /> Save My Contact
            </a>
            <Link
              to="/projects"
              className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
