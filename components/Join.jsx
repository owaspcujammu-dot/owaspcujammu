'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ClipboardList, Lock } from 'lucide-react';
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

/** Remembers on this device that the visitor has registered. */
const REGISTERED_KEY = 'owasp-cuj-registered';

/*
 * The community links unlock after the membership form. This is a soft gate:
 * it asks people to register first, but the links still ship to the browser,
 * so it does not keep a determined visitor out. With no form link set in
 * lib/site.js the links simply show, as before.
 */
const FORM_URL = siteConfig.forms?.membership || '';

function ChannelCard({ channel, locked }) {
  const body = (
    <>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-500/10 text-accent-500 ring-1 ring-accent-500/20">
        <channel.Icon className="h-5 w-5" />
      </span>

      <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{channel.name}</h3>
      <p className="muted mt-2.5 flex-1 text-[14.5px] leading-relaxed">{channel.blurb}</p>

      {locked ? (
        <span className="muted mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
          <Lock className="h-4 w-4" aria-hidden="true" />
          Unlocks after you register
        </span>
      ) : (
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-500">
          {channel.action}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      )}
    </>
  );

  if (locked) {
    return (
      <div aria-disabled="true" className="card flex h-full flex-col p-6 opacity-60 sm:p-7">
        {body}
      </div>
    );
  }

  return (
    <a
      href={channel.href}
      target="_blank"
      rel="noopener noreferrer"
      className="card card-hover group flex h-full flex-col p-6 sm:p-7"
    >
      {body}
    </a>
  );
}

export default function Join() {
  const gated = Boolean(FORM_URL);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(REGISTERED_KEY) === 'yes') setRegistered(true);
    } catch {
      /* storage blocked (private mode etc.) - the visitor can still unlock below */
    }
  }, []);

  const markRegistered = () => {
    setRegistered(true);
    try {
      window.localStorage.setItem(REGISTERED_KEY, 'yes');
    } catch {
      /* nothing to do - unlocked for this visit regardless */
    }
  };

  const locked = gated && !registered;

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
              title={gated ? 'Register, then join the community' : 'Two links between you and the community'}
              lede={
                gated
                  ? 'Fill in the short membership form first, then pick whichever channel you already live in. Both are active, moderated, and where every session gets announced first.'
                  : 'Pick whichever you already live in. Both are active, both are moderated, and both are where every session gets announced first.'
              }
              align="center"
            />

            {gated ? (
              <Reveal>
                <div className="card mx-auto mt-12 max-w-3xl p-6 sm:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-500/10 text-accent-500 ring-1 ring-accent-500/20">
                        {registered ? (
                          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <ClipboardList className="h-5 w-5" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-500">
                          Step 1
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold tracking-tight">
                          {registered ? 'You are registered' : 'Register with the chapter'}
                        </h3>
                        <p className="muted mt-1.5 text-[14px] leading-relaxed">
                          {registered
                            ? 'Thanks for registering. The community links below are open.'
                            : 'A two-minute Google Form so we know who is joining. Submit it, come back here, and tap the button below.'}
                        </p>
                      </div>
                    </div>

                    <a
                      href={FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={registered ? 'btn-ghost shrink-0' : 'btn-primary shrink-0'}
                    >
                      {registered ? 'Open the form again' : 'Open the membership form'}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {!registered ? (
                    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[rgb(var(--border))] pt-5">
                      <button type="button" onClick={markRegistered} className="btn-ghost touch-manipulation">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        I&apos;ve submitted the form
                      </button>
                      <p className="muted text-[12.5px]">This unlocks the WhatsApp and Discord links.</p>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {gated ? (
              <p className="mx-auto mt-10 max-w-3xl text-center font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-500">
                Step 2 &middot; Join a channel
              </p>
            ) : null}

            <div
              className={`mx-auto grid max-w-3xl gap-4 sm:grid-cols-2 ${gated ? 'mt-4' : 'mt-12'}`}
              aria-live="polite"
            >
              {channels.map((channel, index) => (
                <Reveal key={channel.key} delay={index * 0.08} className="h-full">
                  <ChannelCard channel={channel} locked={locked} />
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
    </section>
  );
}
