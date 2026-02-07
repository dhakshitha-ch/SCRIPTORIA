"use client"

import { useState } from "react"
import { JSX } from "react"

type ContentType = "screenplay" | "scenes" | "shots" | "storyboard"

const tabLabels: Record<ContentType, string> = {
  screenplay: "Screenplay",
  scenes: "Scene Breakdown",
  shots: "Shot Lists",
  storyboard: "Storyboard Prompts",
}

const tabIcons: Record<ContentType, JSX.Element> = {
  screenplay: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  scenes: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
  ),
  shots: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  ),
  storyboard: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5A1.5 1.5 0 003.75 21z" />
    </svg>
  ),
}

export default function OutputViewer({
  generatedContent,
  streamingContent,
  streamingType,
  onBack,
  onStartOver,
}: {
  generatedContent: Record<string, string>
  streamingContent: string
  streamingType: ContentType | null
  onBack: () => void
  onStartOver: () => void
}) {
  const availableTabs = (Object.keys(generatedContent) as ContentType[]).filter(
    (k) => generatedContent[k]
  )

  // Include the streaming tab if it's not already in available
  if (streamingType && !availableTabs.includes(streamingType)) {
    availableTabs.push(streamingType)
  }

  const [activeTab, setActiveTab] = useState<ContentType>(
    streamingType || availableTabs[0] || "screenplay"
  )

  // Switch to the streaming tab if content starts streaming
  if (streamingType && activeTab !== streamingType && !generatedContent[streamingType]) {
    setActiveTab(streamingType)
  }

  const displayContent =
    activeTab === streamingType && streamingContent
      ? streamingContent
      : generatedContent[activeTab] || ""

  const isStreaming = activeTab === streamingType && !!streamingContent && !generatedContent[activeTab]

  return (
    <section className="relative min-h-screen flex flex-col bg-background overflow-hidden">
      <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto px-4 pt-20 pb-12 md:pt-24 md:pb-16">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-2">
            Production <span className="gradient-text">Output</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Your AI-generated pre-production assets
          </p>
        </div>

        {/* Tabs */}
        {availableTabs.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {availableTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                  activeTab === tab
                    ? "border-primary/50 text-primary bg-primary/10"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                {tabIcons[tab]}
                {tabLabels[tab]}
                {tab === streamingType && !generatedContent[tab] && (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                )}
              </button>
            ))}
          </div>
        )}

        {/* Content area */}
        <div className="flex-1 rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/30">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/50" />
              <div className="w-3 h-3 rounded-full bg-chart-4/50" />
              <div className="w-3 h-3 rounded-full bg-primary/50" />
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              {tabLabels[activeTab]}
              {isStreaming && " (streaming...)"}
            </span>
            {displayContent && (
              <button
                onClick={() => navigator.clipboard.writeText(displayContent)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                title="Copy to clipboard"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
                Copy
              </button>
            )}
          </div>
          <div className="p-5 md:p-8 overflow-auto max-h-[60vh]">
            {displayContent ? (
              <pre className="whitespace-pre-wrap font-mono text-sm text-foreground/90 leading-relaxed">
                {displayContent}
                {isStreaming && (
                  <span className="inline-block w-2 h-4 bg-primary/70 animate-pulse ml-0.5" />
                )}
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <svg className="w-12 h-12 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <p className="text-sm">No content generated yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8">
          <button
            onClick={onBack}
            className="px-6 py-3 rounded-full text-sm font-medium text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground transition-all duration-200"
          >
            Back to Options
          </button>
          <button
            onClick={onStartOver}
            className="px-8 py-3 rounded-full text-sm font-semibold text-background transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #6ee2f5, #6454f0)" }}
          >
            New Story
          </button>
        </div>
      </div>
    </section>
  )
}
