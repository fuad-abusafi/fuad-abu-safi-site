"use client";
import { useState } from "react";
import { FILMS, CLIPS, type Lang } from "@/lib/content";
import type { Dict } from "@/lib/dict";

type Item = { src: string; t: string; tA: string; m: string; mA: string; len?: string };

/** Shows only the poster until tapped, so no video data loads with the page. */
function Film({ f, lang, play, silent }: { f: Item; lang: Lang; play: string; silent?: boolean }) {
  const [on, setOn] = useState(false);
  const ar = lang === "ar";
  const title = ar ? f.tA : f.t;
  return (
    <figure className="film">
      <div className="film-box">
        {on ? (
          <video src={`/videos/${f.src}.mp4`} poster={`/videos/${f.src}.jpg`}
                 controls autoPlay playsInline muted={silent} loop={silent} aria-label={title} />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`${play}: ${title}`}>
            <img src={`/videos/${f.src}.jpg`} alt="" loading="lazy" decoding="async" />
            <span className="film-play" aria-hidden="true" />
            {f.len && <span className="film-len">{f.len}</span>}
          </button>
        )}
      </div>
      <figcaption>
        <span className="film-t">{title}</span>
        <span className="film-m">{ar ? f.mA : f.m}</span>
      </figcaption>
    </figure>
  );
}

export default function Films({ d, lang }: { d: Dict["films"]; lang: Lang }) {
  return (
    <>
      <div className="films">
        {FILMS.map((f) => <Film key={f.src} f={f} lang={lang} play={d.play} />)}
      </div>
      <h3 className="films-h">{d.clips}</h3>
      <div className="films">
        {CLIPS.map((f) => <Film key={f.src} f={f} lang={lang} play={d.play} silent />)}
      </div>
    </>
  );
}
