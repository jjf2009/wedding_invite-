"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { WeddingConfig, WeddingEvent } from "@/config/wedding";

type WeddingInvitationProps = {
  config: WeddingConfig;
};

function Countdown({ isoDate }: { isoDate: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const values = useMemo(() => {
    const difference = Math.max(0, new Date(isoDate).getTime() - now);
    const days = Math.floor(difference / 86_400_000);
    const hours = Math.floor((difference / 3_600_000) % 24);
    const minutes = Math.floor((difference / 60_000) % 60);
    const seconds = Math.floor((difference / 1_000) % 60);

    return [
      [days, "days"],
      [hours, "hours"],
      [minutes, "minutes"],
      [seconds, "seconds"],
    ] as const;
  }, [isoDate, now]);

  return (
    <div className="countdown" aria-label="Countdown to the wedding">
      {values.map(([value, label]) => (
        <div className="countdown__item" key={label}>
          <span>{String(value).padStart(2, "0")}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}

function FloralDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`floral-divider${compact ? " floral-divider--compact" : ""}`} aria-hidden="true">
      <span>✦</span>
      <i />
      <span>❋</span>
      <i />
      <span>✦</span>
    </div>
  );
}

function EventArtwork({ event }: { event: WeddingEvent }) {
  return (
    <div className={`event-art event-art--${event.tone}`} aria-hidden="true">
      <span className="event-art__halo" />
      <span className="event-art__flower event-art__flower--one">❋</span>
      <span className="event-art__flower event-art__flower--two">✿</span>
      <span className="event-art__icon">{event.icon}</span>
      <span className="event-art__stem event-art__stem--one" />
      <span className="event-art__stem event-art__stem--two" />
    </div>
  );
}

function MusicToggle({ src }: { src?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  if (!src) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    setMuted((current) => {
      audio.muted = !current;
      return !current;
    });
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" aria-hidden="true" />
      <button className="music-toggle" type="button" onClick={toggle} aria-label={muted ? "Unmute music" : "Mute music"}>
        <span className={`music-toggle__bars${muted ? " is-muted" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{muted ? "Sound off" : "Sound on"}</span>
      </button>
    </>
  );
}

export function WeddingInvitation({ config }: WeddingInvitationProps) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("is-locked", !opened);
    return () => document.body.classList.remove("is-locked");
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      elements.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }
    elements.forEach((element) => element.classList.add("is-visible"));
  }, [opened]);

  const openInvitation = () => {
    setOpened(true);
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 50);
  };

  if (!opened) {
    return (
      <main className="opener-shell">
        <div className="opener-shell__wash" />
        <Image
          className="opener-shell__image"
          src={config.hero.image}
          alt={config.hero.imageAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className="opener-shell__content">
          <p className="kicker">An invitation to celebrate</p>
          <div className="opener-seal" aria-hidden="true">
            <span>{config.couple.initials}</span>
          </div>
          <h1>
            {config.couple.bride} <em>&amp;</em> {config.couple.groom}
          </h1>
          <p className="opener-shell__date">{config.date.display}</p>
          <button className="open-button" type="button" onClick={openInvitation}>
            <span>Open invitation</span>
            <span aria-hidden="true">↗</span>
          </button>
          <p className="opener-shell__hint">Tap to unfold our story</p>
        </div>
      </main>
    );
  }

  return (
    <main
      className="invitation-page"
      style={
        {
          "--accent": config.theme.accent,
          "--accent-deep": config.theme.accentDeep,
          "--ink": config.theme.ink,
          "--paper": config.theme.paper,
          "--blush": config.theme.blush,
          "--sage": config.theme.sage,
          "--gold": config.theme.gold,
        } as React.CSSProperties
      }
    >
      <div className="petal-field" aria-hidden="true">
        <span>✦</span><span>❋</span><span>·</span><span>✧</span><span>·</span><span>✦</span>
      </div>
      <MusicToggle src={config.musicSrc} />

      <section className="hero section-frame">
        <div className="hero__garland" aria-hidden="true" />
        <div className="hero__copy reveal is-visible">
          <p className="kicker">{config.invitation.eyebrow}</p>
          <div className="ganesha-mark" aria-hidden="true">ॐ</div>
          <p className="hero__intro">{config.invitation.intro}</p>
          <div className="couple-lockup">
            <div>
              <span className="couple-lockup__name">{config.couple.bride}</span>
              <small>Daughter of {config.parents.bride[0]}</small>
            </div>
            <span className="couple-lockup__amp">&amp;</span>
            <div>
              <span className="couple-lockup__name">{config.couple.groom}</span>
              <small>Son of {config.parents.groom[0]}</small>
            </div>
          </div>
          <div className="hero__date-line">
            <span>{config.date.display}</span>
            <span>·</span>
            <span>With love, always</span>
          </div>
        </div>
        <div className="hero__lotus hero__lotus--left" aria-hidden="true">❋</div>
        <div className="hero__lotus hero__lotus--right" aria-hidden="true">✿</div>
      </section>

      <section className="save-date section-frame section-frame--rose reveal">
        <div className="section-heading">
          <p className="kicker">Mark your calendar</p>
          <h2>Save the date</h2>
          <FloralDivider compact />
          <p className="date-display">{config.date.short}</p>
          <p className="date-display__long">{config.date.display}</p>
        </div>
        <Countdown isoDate={config.date.iso} />
      </section>

      <section className="events section-frame">
        <div className="section-heading reveal">
          <p className="kicker">The celebrations</p>
          <h2>Four chapters, one story</h2>
          <FloralDivider compact />
          <p className="section-heading__copy">Come as you are, stay as long as you like.</p>
        </div>
        <div className="events__grid">
          {config.events.map((event, index) => (
            <article className={`event-card reveal reveal--delay-${Math.min(index + 1, 4)}`} key={event.id}>
              <EventArtwork event={event} />
              <div className="event-card__body">
                <p className="kicker">{event.eyebrow}</p>
                <h3>{event.title}</h3>
                <div className="event-card__meta">
                  <span>{event.date}</span>
                  <span>{event.time}</span>
                </div>
                <p className="event-card__location">{event.location}</p>
                <p className="event-card__description">{event.description}</p>
                {event.dressCode ? <p className="event-card__dress">{event.dressCode}</p> : null}
                <a className="map-link" href={event.mapUrl} target="_blank" rel="noreferrer">
                  Get directions <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="presence section-frame section-frame--sage reveal">
        <div className="presence__ornament" aria-hidden="true">❋</div>
        <div className="section-heading">
          <p className="kicker">A note from us</p>
          <h2>{config.invitation.presenceTitle}</h2>
          <FloralDivider compact />
        </div>
        <div className="presence__copy">
          {config.invitation.presenceCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className="families section-frame reveal">
        <div className="section-heading">
          <p className="kicker">With love</p>
          <h2>The families</h2>
          <FloralDivider compact />
        </div>
        <div className="families__grid">
          <div className="family-card">
            <span className="family-card__label">Bride&apos;s family</span>
            <div className="family-card__names">{config.parents.bride.map((name) => <span key={name}>{name}</span>)}</div>
          </div>
          <div className="family-card">
            <span className="family-card__label">Groom&apos;s family</span>
            <div className="family-card__names">{config.parents.groom.map((name) => <span key={name}>{name}</span>)}</div>
          </div>
        </div>
        <div className="blessing">
          {config.invitation.blessing.map((line) => <p key={line}>{line}</p>)}
        </div>
      </section>

      <section className="closing section-frame reveal">
        <div className="closing__flower closing__flower--left" aria-hidden="true">✿</div>
        <div className="closing__flower closing__flower--right" aria-hidden="true">❋</div>
        <p className="kicker">Until then</p>
        <h2>{config.closing.line}</h2>
        <FloralDivider compact />
        <p className="closing__names">{config.couple.bride} <span>&amp;</span> {config.couple.groom}</p>
        <p className="closing__date">{config.date.display}</p>
        <p className="closing__hashtag">{config.couple.hashtag}</p>
      </section>
    </main>
  );
}
