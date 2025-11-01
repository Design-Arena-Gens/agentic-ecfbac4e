"use client";

import { ReactNode, useState } from "react";
import { CopyButton } from "./copy-button";
import type { BlogAssetBundle } from "@/lib/generator";

type ResultCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  copyValue?: string;
};

const CollapseToggle = ({ open, onClick }: { open: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="ml-auto text-xs font-medium text-zinc-500 transition hover:text-zinc-700"
  >
    {open ? "Hide" : "Show"}
  </button>
);

export const ResultCard = ({ title, description, children, copyValue }: ResultCardProps) => {
  const [open, setOpen] = useState(true);

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <header className="flex items-start gap-3">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
          {description ? (
            <p className="text-sm text-zinc-500">{description}</p>
          ) : null}
        </div>
        <CollapseToggle open={open} onClick={() => setOpen((state) => !state)} />
      </header>
      {open ? (
        <div className="mt-4 space-y-4">
          {children}
          {copyValue ? <CopyButton value={copyValue} className="mt-2" /> : null}
        </div>
      ) : null}
    </section>
  );
};

export const renderBlogAssets = (bundle: BlogAssetBundle) => {
  const { outline, article, seo, social, extras } = bundle;
  return (
    <div className="space-y-6">
      <ResultCard
        title="Strategic Outline"
        description="Use this as your production brief before writing or delegating the draft."
        copyValue={[outline.title, outline.hook, outline.thesis]
          .concat(
            outline.sections.map(
              (section) =>
                `${section.heading}: ${section.summary} | Talking points: ${section.talkingPoints.join(", ")}`
            )
          )
          .concat(outline.conclusion)
          .join("\n")}
      >
        <div>
          <p className="text-sm font-medium text-zinc-700">Title</p>
          <p className="text-sm text-zinc-600">{outline.title}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-700">Hook</p>
          <p className="text-sm text-zinc-600">{outline.hook}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-700">Thesis</p>
          <p className="text-sm text-zinc-600">{outline.thesis}</p>
        </div>
        <ul className="space-y-3">
          {outline.sections.map((section) => (
            <li key={section.heading} className="rounded-lg bg-zinc-50 p-3">
              <p className="text-sm font-semibold text-zinc-800">{section.heading}</p>
              <p className="text-sm text-zinc-600">{section.summary}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                {section.talkingPoints.map((point) => (
                  <li key={point} className="text-sm text-zinc-500">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs uppercase tracking-wide text-zinc-400">
                {section.wordTarget} words target
              </p>
            </li>
          ))}
        </ul>
        <div>
          <p className="text-sm font-medium text-zinc-700">Conclusion</p>
          <p className="text-sm text-zinc-600">{outline.conclusion}</p>
        </div>
      </ResultCard>
      <ResultCard
        title="Article Draft (Markdown)"
        description="Refine this copy in your editor of choice. Targets are embedded for quick edits."
        copyValue={article}
      >
        <pre className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-lg bg-zinc-50 p-4 text-sm text-zinc-700">
          {article}
        </pre>
      </ResultCard>
      <ResultCard
        title="SEO Package"
        description="Ready-to-ship metadata for CMS upload."
        copyValue={`Title: ${seo.title}\nDescription: ${seo.description}\nSlug: ${seo.slug}\nKeywords: ${seo.keywords.join(
          ", "
        )}`}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-zinc-700">Meta title</p>
            <p className="text-sm text-zinc-600">{seo.title}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-700">Slug</p>
            <p className="text-sm text-zinc-600">{seo.slug}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-sm font-medium text-zinc-700">Meta description</p>
            <p className="text-sm text-zinc-600">{seo.description}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-sm font-medium text-zinc-700">Keywords</p>
            <p className="text-sm text-zinc-600">{seo.keywords.join(", ")}</p>
          </div>
        </div>
      </ResultCard>
      <ResultCard
        title="Launch Assets"
        description="Drop-in assets to announce the post across channels."
        copyValue={`LinkedIn:\n${social.linkedIn}\n\nTwitter:\n${social.twitter}\n\nEmail Subject: ${social.emailSubject}\nEmail Preview: ${social.emailPreview}`}
      >
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-zinc-700">LinkedIn</p>
            <p className="text-sm text-zinc-600">{social.linkedIn}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-700">Twitter/X</p>
            <p className="text-sm text-zinc-600">{social.twitter}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-700">Email subject</p>
            <p className="text-sm text-zinc-600">{social.emailSubject}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-700">Email preview</p>
            <p className="text-sm text-zinc-600">{social.emailPreview}</p>
          </div>
        </div>
      </ResultCard>
      <ResultCard
        title="Content Extras"
        description="Ideas to extend the reach of the draft."
        copyValue={
          `Visuals: ${extras.suggestedVisuals.join(", ")}\n` +
          `Pull Quotes: ${extras.pullQuotes.join(", ")}\n` +
          `Follow-ups: ${extras.followUpIdeas.join(", ")}`
        }
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-zinc-700">Visual concepts</p>
            <ul className="mt-1 space-y-1 text-sm text-zinc-600">
              {extras.suggestedVisuals.map((visual) => (
                <li key={visual}>{visual}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-700">Pull quotes</p>
            <ul className="mt-1 space-y-1 text-sm text-zinc-600">
              {extras.pullQuotes.map((quote) => (
                <li key={quote}>&ldquo;{quote.replace(/^"|"$/g, "")}&rdquo;</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-700">Follow-up plays</p>
            <ul className="mt-1 space-y-1 text-sm text-zinc-600">
              {extras.followUpIdeas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          </div>
        </div>
      </ResultCard>
    </div>
  );
};
