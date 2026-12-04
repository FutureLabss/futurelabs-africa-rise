import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import SiteShell from '@/components/site/SiteShell';
import { Section, SplitHero, NumberCard, SectionHead, Chips, ProofLine, CtaBand } from '@/components/site/primitives';
import { PRECUT, PRECUT_FEATURES, PRECUT_INSTALL, PRECUT_STEPS, PRECUT_WORKS_WITH } from '@/data/precut';

export const metadata: Metadata = pageMeta({
  title: 'PreCut — Pro-Level Video Editing on Your Phone',
  description:
    'PreCut puts a full timeline, effects, text, music and 4K export in your pocket. Edit on Android with AI Edit, AutoCut and captions, and export with no watermark, no ads. Free, from FutureLabs Studio.',
  path: '/precut',
  image: '/images/studio/precut.jpg',
});

const facts = [`Version ${PRECUT.version}`, PRECUT.size, `Android ${PRECUT.minAndroid}+`, 'Free, no watermark'];

export default function PreCutPage() {
  return (
    <SiteShell>
      <SplitHero
        eyebrow="FutureLabs Studio · PreCut"
        title="Pro-level video editing on your phone."
        titleClass="max-w-[15ch]"
        lede="PreCut puts a full timeline, effects, text, music and 4K export in your pocket. Edit on Android with AI Edit, AutoCut and captions, and export with no watermark and no ads."
      >
        <div className="mt-[26px] flex flex-wrap gap-3">
          <a href={PRECUT.apk} className="fl-btn px-6 py-4" download="PreCut.apk">
            Download for Android
          </a>
          <a href="#how" className="fl-btn-ghost px-6 py-4">
            See it work
          </a>
        </div>
        <ProofLine className="mt-6">
          {facts.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </ProofLine>
      </SplitHero>

      <Section innerClassName="pb-[72px] pt-0">
        <div className="fl-card overflow-hidden">
          <img
            src="/images/studio/precut.jpg"
            alt="Three phones running PreCut: filters, the editor with its timeline and toolbar, and styled text on a clip"
            width={1440}
            height={900}
            className="block h-auto w-full"
          />
        </div>
      </Section>

      <Section id="how" tone="graphite" innerClassName="py-[72px]">
        <SectionHead eyebrow="How it works" title="Import, edit, export." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PRECUT_STEPS.map((step, i) => (
            <NumberCard key={step.title} n={String(i + 1).padStart(2, '0')} title={step.title} text={step.text} minH="min-h-[200px]" />
          ))}
        </div>
        <Chips items={PRECUT_WORKS_WITH} className="mt-8" />
      </Section>

      <Section innerClassName="py-[72px]">
        <SectionHead
          eyebrow="Everything you need"
          title="The whole edit, right on your phone."
          aside={
            <p className="fl-card-text m-0 max-w-[44ch]">
              A full timeline, the tools around it, and AI that works for you. Every tool that edits on your phone is free, with no
              watermark.
            </p>
          }
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PRECUT_FEATURES.map((f, i) => (
            <NumberCard key={f.title} n={String(i + 1).padStart(2, '0')} tag={f.tag} title={f.title} text={f.text} minH="min-h-[210px]" />
          ))}
        </div>
      </Section>

      <Section id="download" tone="graphite" innerClassName="grid gap-12 py-[72px] lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <SectionHead eyebrow="Download" title="Get PreCut on your phone." />
          <p className="fl-card-text mb-0 mt-6 max-w-[52ch] text-[15.5px]">
            On your phone, tap the button. On a computer, scan the code with your phone&apos;s camera.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={PRECUT.apk} className="fl-btn px-6 py-4" download="PreCut.apk">
              Download the APK
            </a>
          </div>
          <ProofLine className="mt-5">
            {facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </ProofLine>
          <ol className="fl-card-text mb-0 mt-8 max-w-[56ch] list-decimal space-y-2 pl-5 text-[15px]">
            {PRECUT_INSTALL.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="fl-card-text mb-0 mt-6 max-w-[56ch] text-[14px]">
            PreCut isn&apos;t on Google Play yet, so you install it from here — it takes about a minute. When there&apos;s a new version,
            download it here and install it over this one; your projects stay.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 lg:items-end">
          <div className="rounded-[18px] bg-white p-5">
            <img src="/images/precut/download-qr.png" alt="QR code that opens the PreCut download page" width={220} height={220} className="block h-[220px] w-[220px]" />
          </div>
          <span className="font-mono text-[11.5px] text-fl-label">Scan to download</span>
        </div>
      </Section>

      <CtaBand title="Using PreCut for your videos? Tell us what to improve.">
        <Link href="/contact" className="fl-btn-dark px-6 py-4">
          Talk to the Studio
        </Link>
        <Link href="/studio#precut" className="fl-btn-dark px-6 py-4">
          More from FutureLabs Studio
        </Link>
      </CtaBand>
    </SiteShell>
  );
}
