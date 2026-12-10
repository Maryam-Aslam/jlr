'use client';

/**
 * UI reference for the split layout. Connect `onRegistrationSubmit` to the site's
 * real quote form / registration lookup before use. Photography assets are pending.
 * This example is intentionally isolated from the other 11 page components.
 */
import { useState, type FormEvent } from 'react';
import type { VariantPageData } from './variant-page.types';

type Hero = VariantPageData['sections']['VariantHero'];

type Props = {
  hero: Hero;
  onRegistrationSubmit: (registration: string) => void;
};

function ImageSlot({ image, label }: {
  image: {src: string | null; alt: string | null; brief: string; status: 'asset-required'};
  label: string;
}) {
  if (!image.src || !image.alt) {
    return <div role="note" className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-slate-100 p-6 text-center text-sm text-slate-500">
      {label} — approved photograph required
    </div>;
  }
  return <img src={image.src} alt={image.alt} className="h-full w-full rounded-2xl object-cover" />;
}

export function VariantHeroSplit({hero, onRegistrationSubmit}: Props) {
  const [registration, setRegistration] = useState('');
  const p = hero.primary;
  const d = hero.detail;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = registration.trim().toUpperCase();
    if (value) onRegistrationSubmit(value);
  };
  return <>
    <section aria-labelledby="variant-hero-title" className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div>
        <h1 id="variant-hero-title" className="text-3xl font-semibold tracking-tight lg:text-5xl">{p.h1}</h1>
        <p className="mt-3 text-sm text-slate-600">{p.engineDescriptor}</p>
        <p className="mt-4 max-w-xl text-base text-slate-700">{p.summary}</p>
        <ul className="mt-6 space-y-3">
          {p.serviceBullets.map((item) => <li key={item.type} className="text-sm">
            <strong>{item.label} — {item.priceDisplay}:</strong> {item.description}
          </li>)}
        </ul>
        <p className="mt-3 text-xs text-slate-600">{p.priceDisclaimer}</p>
        <form onSubmit={submit} className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <label htmlFor="variant-registration" className="block text-sm font-semibold">{p.registrationBox.label}</label>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input id="variant-registration" name={p.registrationBox.fieldName} required autoComplete="off" value={registration} onChange={(e)=>setRegistration(e.target.value)} placeholder={p.registrationBox.fieldLabel} className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3" />
            <button type="submit" className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white">{p.registrationBox.submitLabel}</button>
          </div>
          <a href={p.registrationBox.alternativeUrl} className="mt-3 inline-block text-xs underline">{p.registrationBox.alternativeLabel}</a>
          <p className="mt-2 text-xs text-slate-500">{p.registrationBox.note}</p>
        </form>
      </div>
      <ImageSlot image={p.garageImage} label="Workshop vehicle / engine-out image" />
    </section>
    <section aria-labelledby="variant-detail-title" className="mx-auto grid max-w-7xl gap-8 border-t border-slate-200 px-5 py-12 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
      <ImageSlot image={d.engineImage} label="Identified engine photograph" />
      <div>
        <h2 id="variant-detail-title" className="text-2xl font-semibold tracking-tight">{d.h2}</h2>
        <p className="mt-4 text-slate-700">{d.originalIntro}</p>
        <p className="mt-4 text-slate-700">{d.symptomSummary}</p>
        <table className="mt-6 w-full text-left text-sm"><tbody>
          {d.options.map((item) => <tr key={item.type} className="border-b border-slate-200"><th scope="row" className="py-3 font-medium">{item.label}</th><td className="py-3">{item.priceDisplay}</td></tr>)}
        </tbody></table>
        <p className="mt-2 text-xs text-slate-600">{d.priceDisclaimer}</p>
        <p className="mt-4 text-sm text-slate-700">{d.scopeCaveat}</p>
        <a href={d.ctaUrl} className="mt-5 inline-block rounded-lg border border-slate-900 px-5 py-3 text-sm font-semibold">{d.ctaLabel}</a>
      </div>
    </section>
  </>;
}
