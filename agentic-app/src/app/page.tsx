"use client";

import { FormEvent, useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { renderBlogAssets } from "@/components/result-card";
import type { BlogAssetBundle } from "@/lib/generator";

type ToneOption = {
  label: string;
  value: string;
  helper: string;
};

const toneOptions: ToneOption[] = [
  {
    label: "Conversational",
    value: "conversational",
    helper: "Casual, approachable, and human.",
  },
  { label: "Authoritative", value: "authoritative", helper: "Confident and research-backed." },
  { label: "Inspirational", value: "inspirational", helper: "Visionary with momentum." },
  { label: "Analytical", value: "analytical", helper: "Data-driven and structured." },
  { label: "Playful", value: "playful", helper: "Lighthearted with personality." },
];

const distributionChannels = [
  "LinkedIn",
  "Twitter/X",
  "Email Newsletter",
  "Product Update",
  "Community Post",
];

const defaultInputs = {
  topic: "",
  angle: "",
  audience: "",
  persona: "",
  tone: "conversational",
  keywords: "",
  callToAction: "",
  wordCount: 1200,
  distributions: distributionChannels.map(() => true),
};

export default function Home() {
  const [inputs, setInputs] = useState(defaultInputs);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BlogAssetBundle | null>(null);

  const selectedDistributions = useMemo(
    () => distributionChannels.filter((_, index) => inputs.distributions[index]),
    [inputs.distributions]
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: inputs.topic,
          angle: inputs.angle,
          audience: inputs.audience,
          persona: inputs.persona,
          tone: inputs.tone,
          keywords: inputs.keywords,
          callToAction: inputs.callToAction,
          wordCount: Number(inputs.wordCount) || undefined,
          distributionChannels: selectedDistributions,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? "Failed to generate.");
      }

      const data = (await response.json()) as BlogAssetBundle;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-white pb-24 text-zinc-900">
      <header className="border-b border-amber-100 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-500">
            Layercake Agent Studio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Ship blog content faster with an automation-first agent
          </h1>
          <p className="max-w-2xl text-lg text-zinc-600">
            Define your content brief once—get a production-ready outline, draft, metadata, and
            launch assets tuned to your audience and tone.
          </p>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-10 px-6 pt-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
        <section className="flex flex-col gap-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-amber-100 bg-white p-6 shadow-sm"
          >
            <div>
              <label htmlFor="topic" className="text-sm font-semibold text-zinc-800">
                Core topic*
              </label>
              <input
                id="topic"
                name="topic"
                required
                minLength={3}
                value={inputs.topic}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, topic: event.target.value }))
                }
                placeholder="e.g. Founder-led storytelling for SaaS launches"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="angle" className="text-sm font-semibold text-zinc-800">
                  POV or angle
                </label>
                <input
                  id="angle"
                  name="angle"
                  value={inputs.angle}
                  onChange={(event) =>
                    setInputs((prev) => ({ ...prev, angle: event.target.value }))
                  }
                  placeholder="What's the unique lens you want to share?"
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                />
              </div>
              <div>
                <label htmlFor="audience" className="text-sm font-semibold text-zinc-800">
                  Primary audience
                </label>
                <input
                  id="audience"
                  name="audience"
                  value={inputs.audience}
                  onChange={(event) =>
                    setInputs((prev) => ({ ...prev, audience: event.target.value }))
                  }
                  placeholder="Who are we speaking to?"
                  className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="persona" className="text-sm font-semibold text-zinc-800">
                Expert persona or author voice
              </label>
              <input
                id="persona"
                name="persona"
                value={inputs.persona}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, persona: event.target.value }))
                }
                placeholder="e.g. RevOps leader, Technical founder"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-zinc-800">Tone system</legend>
              <div className="grid gap-2">
                {toneOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                      inputs.tone === option.value
                        ? "border-amber-400 bg-amber-50"
                        : "border-zinc-200 hover:border-amber-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tone"
                      value={option.value}
                      checked={inputs.tone === option.value}
                      onChange={() =>
                        setInputs((prev) => ({ ...prev, tone: option.value }))
                      }
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-zinc-800">{option.label}</p>
                      <p className="text-xs text-zinc-500">{option.helper}</p>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="keywords" className="text-sm font-semibold text-zinc-800">
                Keywords & themes
              </label>
              <textarea
                id="keywords"
                name="keywords"
                rows={3}
                value={inputs.keywords}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, keywords: event.target.value }))
                }
                placeholder="Comma separated, e.g. product storytelling, positioning, founder brand"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label htmlFor="callToAction" className="text-sm font-semibold text-zinc-800">
                Call-to-action
              </label>
              <textarea
                id="callToAction"
                name="callToAction"
                rows={2}
                value={inputs.callToAction}
                onChange={(event) =>
                  setInputs((prev) => ({ ...prev, callToAction: event.target.value }))
                }
                placeholder="What do you want readers to do after finishing the post?"
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
            </div>

            <div>
              <label htmlFor="wordCount" className="text-sm font-semibold text-zinc-800">
                Word count target
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  type="range"
                  id="wordCount"
                  name="wordCount"
                  min={600}
                  max={2000}
                  step={100}
                  value={inputs.wordCount}
                  onChange={(event) =>
                    setInputs((prev) => ({
                      ...prev,
                      wordCount: Number(event.target.value),
                    }))
                  }
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-amber-100 accent-amber-400"
                />
                <span className="text-sm font-medium text-zinc-700">{inputs.wordCount}w</span>
              </div>
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-zinc-800">
                Distribution plays
              </legend>
              <div className="grid gap-2">
                {distributionChannels.map((channel, index) => (
                  <label
                    key={channel}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 px-3 py-2 text-sm transition hover:border-amber-200"
                  >
                    <input
                      type="checkbox"
                      checked={inputs.distributions[index]}
                      onChange={(event) => {
                        const next = [...inputs.distributions];
                        next[index] = event.target.checked;
                        setInputs((prev) => ({ ...prev, distributions: next }));
                      }}
                    />
                    <span className="font-medium text-zinc-700">{channel}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {error ? <p className="text-sm text-red-500">{error}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-200 transition hover:from-amber-500 hover:to-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Crafting your content system…" : "Generate content system"}
            </button>

            <div className="rounded-2xl bg-amber-50 p-4 text-xs text-amber-700">
              <p className="font-semibold uppercase tracking-wide text-amber-600">
                Pro tip
              </p>
              <p>
                Start with a single strong brief, then iterate inputs to spin out derivative posts,
                campaigns, and nurture flows.
              </p>
            </div>
          </form>
          {result ? (
            <div className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-white p-6 text-sm text-amber-700">
              <p className="font-semibold uppercase tracking-wide">Ready to deploy</p>
              <p>
                Copy assets into your doc, load metadata into your CMS, and fire off the social +
                email set. Use the bundle below.
              </p>
              <CopyButton
                value={JSON.stringify(result, null, 2)}
                label="Copy JSON bundle"
                className="mt-3"
              />
            </div>
          ) : null}
        </section>

        <section className="space-y-6">
          {loading ? (
            <div className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-amber-200 bg-white">
              <div className="flex flex-col items-center gap-3">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
                <p className="text-sm font-medium text-zinc-600">
                  Assembling outline, draft, and go-to-market assets…
                </p>
              </div>
            </div>
          ) : result ? (
            renderBlogAssets(result)
          ) : (
            <div className="rounded-3xl border border-dashed border-amber-200 bg-white p-10 text-sm text-zinc-500">
              <p className="font-semibold text-zinc-700">You&apos;re one brief away.</p>
              <p className="mt-3">
                Fill out the brief on the left to auto-generate an outline, draft, SEO meta, social
                copy, email launch, and follow-up ideas. Every run adapts to topic, tone, and
                persona.
              </p>
              <ul className="mt-4 space-y-2 text-zinc-500">
                <li>• Align creative teams with a clear production plan.</li>
                <li>• Give subject-matter experts a head start on drafts.</li>
                <li>• Keep GTM teams equipped with distribution assets.</li>
              </ul>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
