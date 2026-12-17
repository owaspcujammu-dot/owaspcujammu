'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, UserPlus } from 'lucide-react';
import { formEmbedUrl } from '@/lib/forms';
import { siteConfig } from '@/lib/site';
import GridBackdrop from './GridBackdrop';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const expectations = [
  'Open to every branch and every year - no prerequisites',
  'Free to join, and always free to attend',
  'Bring curiosity; we will cover the tooling',
];

/** The membership Google Form from lib/site.js. */
const FORM_URL = siteConfig.forms?.membership || '';

/*
 * The form stays hidden until the visitor asks for it: the Join Us button
 * here opens it, and so does every other "#join" link on the page (navbar,
 * hero, footer, "Become a member") or arriving on /#join.
 */
export default function Join() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!FORM_URL) return undefined;
    if (window.location.hash === '#join') setOpen(true);
    const onClick = (event) => {
      if (event.target.closest?.('a[href="#join"]')) setOpen(true);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <section id="join" aria-labelledby="join-heading" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="container">
        <div className="rule mb-24 sm:mb-32" />
      </div>

      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-elevated))] px-6 py-14 sm:px-12 sm:py-16">
          <GridBackdrop withParticles />

          <div className="relative z-10">
            <SectionHeading
              id="join-heading"
              eyebrow="Join us"
              title="Become a member of the chapter"
              lede={
                open
                  ? 'Fill in a few quick details below to register with OWASP CUJ.'
                  : 'Registering takes a minute - a few quick details and you are in.'
              }
              align="center"
            />

            <Reveal delay={0.08}>
              <div className="mx-auto mt-10 max-w-2xl">
                {!FORM_URL ? (
                  <p className="muted text-center text-[14.5px]">
                    Registrations open soon. Meanwhile, write to us at{' '}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-accent-500 underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                ) : open ? (
                  <>
                    <div className="card overflow-hidden p-2 sm:p-3">
                      <iframe
                        src={formEmbedUrl(FORM_URL)}
                        title="OWASP CUJ membership form"
                        className="block h-[1150px] w-full rounded-xl border-0 bg-white"
                      />
                    </div>
                    <p className="muted mt-4 text-center text-[13px]">
                      Form not loading?{' '}
                      <a
                        href={FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-accent-500 underline-offset-4 hover:underline"
                      >
                        Open it in a new tab
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </p>
                  </>
                ) : (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setOpen(true)}
                      aria-expanded={open}
                      className="btn-primary touch-manipulation !px-8 !py-3.5 text-base"
                    >
                      <UserPlus className="h-5 w-5" aria-hidden="true" />
                      Join Us
                    </button>
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-7">
                {expectations.map((item) => (
                  <li key={item} className="muted flex items-center gap-2 text-[13px]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-accent-500"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
