'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ClipboardList, X } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import GridBackdrop from './GridBackdrop';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { DiscordIcon, WhatsAppIcon } from './SocialIcons';

const channels = [
  {
    key: 'whatsapp',
    name: 'WhatsApp Community',
    Icon: WhatsAppIcon,
    href: siteConfig.community.whatsapp,
    blurb: 'Announcements, session reminders and quick help. The fastest way to hear about an event.',
    action: 'Join the group',
  },
  {
    key: 'discord',
    name: 'Discord Server',
    Icon: DiscordIcon,
    href: siteConfig.community.discord,
    blurb: 'Where the actual work happens: CTF channels, write-ups, tool talk and project rooms.',
    action: 'Open invite',
  },
];

const expectations = [
  'Open to every branch and every year - no prerequisites',
  'Free to join, and always free to attend',
  'Bring curiosity; we will cover the tooling',
];

/** The membership Google Form from lib/site.js. Empty: the cards link straight to the channels. */
const FORM_URL = siteConfig.forms?.membership || '';

/** Remembers on this device that the visitor has registered. */
const REGISTERED_KEY = 'owasp-cuj-registered';

/*
 * A card opens a dialog that sends the visitor to the membership form in a new
 * tab (the form collects verified emails, so it needs a Google sign-in, which
 * does not work inside an embedded frame). Once they confirm they submitted
 * it, the channel link appears. This is a soft gate: it cannot check that the
 * form was really submitted, and the links still ship to the browser.
 */

function CardBody({ channel }) {
  return (
    <>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-500/10 text-accent-500 ring-1 ring-accent-500/20">
        <channel.Icon className="h-5 w-5" />
      </span>

      <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{channel.name}</h3>
      <p className="muted mt-2.5 flex-1 text-[14.5px] leading-relaxed">{channel.blurb}</p>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-500">
        {channel.action}
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </>
  );
}

const cardClass = 'card card-hover group flex h-full w-full flex-col p-6 text-left sm:p-7';

function RegisterDialog({ channel, submitted, onSubmitted, onClose, closeRef }) {
  const [formOpened, setFormOpened] = useState(false);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-dialog-title"
        className="flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] shadow-card sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[rgb(var(--border))] px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-500/10 text-accent-500 ring-1 ring-accent-500/20">
              <channel.Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p id="register-dialog-title" className="truncate font-display text-base font-bold tracking-tight">
                {submitted ? `You're registered` : `Join the ${channel.name}`}
              </p>
              <p className="muted text-[12.5px]">
                {submitted ? 'Your link is ready below.' : 'Register first, then your link appears.'}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 touch-manipulation place-items-center rounded-full border border-[rgb(var(--border))] transition-colors hover:border-accent-500/50 hover:text-accent-500"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center px-6 py-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-accent-500" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-bold tracking-tight">Thanks for registering!</p>
            <p className="muted mt-2 max-w-sm text-[14px] leading-relaxed">
              Tap below to join. The other community link on this page is open for you too.
            </p>
            <a
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7 touch-manipulation"
            >
              <channel.Icon className="h-4 w-4" />
              Open {channel.name}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="px-6 py-8">
            <ol className="space-y-5">
              <li className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-500/10 text-[13px] font-bold text-accent-500 ring-1 ring-accent-500/20">
                  1
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">Fill in the membership form</p>
                  <p className="muted mt-1 text-[13.5px] leading-relaxed">
                    It opens in a new tab. Sign in with Google, fill it in and press Submit.
                  </p>
                  <a
                    href={FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setFormOpened(true)}
                    className={`${formOpened ? 'btn-ghost' : 'btn-primary'} mt-4 w-full touch-manipulation`}
                  >
                    <ClipboardList className="h-4 w-4" aria-hidden="true" />
                    {formOpened ? 'Open the form again' : 'Open the membership form'}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-500/10 text-[13px] font-bold text-accent-500 ring-1 ring-accent-500/20">
                  2
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">Come back here for your link</p>
                  <p className="muted mt-1 text-[13.5px] leading-relaxed">
                    {formOpened
                      ? 'Submitted the form? Tap below to get your link.'
                      : 'Already registered before? You can go straight to your link.'}
                  </p>
                  <button
                    type="button"
                    onClick={onSubmitted}
                    className={`${formOpened ? 'btn-primary' : 'btn-ghost'} mt-4 w-full touch-manipulation`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {formOpened ? "I've submitted - show my link" : "I've already registered"}
                  </button>
                </div>
              </li>
            </ol>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Join() {
  const gated = Boolean(FORM_URL);
  const [registered, setRegistered] = useState(false);
  const [active, setActive] = useState(null); // channel shown in the dialog
  const [submitted, setSubmitted] = useState(false);
  const closeRef = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(REGISTERED_KEY) === 'yes') setRegistered(true);
    } catch {
      /* storage blocked (private mode etc.) - the form simply shows again */
    }
  }, []);

  const markRegistered = useCallback(() => {
    setSubmitted(true);
    setRegistered(true);
    try {
      window.localStorage.setItem(REGISTERED_KEY, 'yes');
    } catch {
      /* nothing to do - unlocked for this visit regardless */
    }
  }, []);

  const close = useCallback(() => setActive(null), []);

  /* While the dialog is open: lock the page, close on Escape, manage focus. */
  useEffect(() => {
    if (!active) return undefined;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    const returnTo = opener.current;
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      if (window.scrollY !== scrollY) window.scrollTo({ top: scrollY, behavior: 'instant' });
      returnTo?.focus?.();
    };
  }, [active, close]);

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
              title="Two links between you and the community"
              lede={
                gated
                  ? 'Pick whichever you already live in. The first time, we ask a few quick details before your link opens - both channels are moderated and get every session announcement first.'
                  : 'Pick whichever you already live in. Both are active, both are moderated, and both are where every session gets announced first.'
              }
              align="center"
            />

            <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
              {channels.map((channel, index) => (
                <Reveal key={channel.key} delay={index * 0.08} className="h-full">
                  {gated && !registered ? (
                    <button
                      type="button"
                      onClick={(event) => {
                        opener.current = event.currentTarget;
                        setSubmitted(false);
                        setActive(channel);
                      }}
                      aria-haspopup="dialog"
                      className={`${cardClass} touch-manipulation`}
                    >
                      <CardBody channel={channel} />
                    </button>
                  ) : (
                    <a href={channel.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                      <CardBody channel={channel} />
                    </a>
                  )}
                </Reveal>
              ))}
            </div>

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

      <AnimatePresence>
        {active ? (
          <RegisterDialog
            key="register"
            channel={active}
            submitted={submitted}
            onSubmitted={markRegistered}
            onClose={close}
            closeRef={closeRef}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
