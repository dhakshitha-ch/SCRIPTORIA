"use client"

import { useState, useCallback } from "react"
import LandingHero from "@/components/landing-hero"
import AppDescription from "@/components/app-description"
import StoryInput from "@/components/story-input"
import ContentSelector from "@/components/content-selector"
import OutputViewer from "@/components/output-viewer"
import StepIndicator from "@/components/step-indicator"

type ContentType = "screenplay" | "scenes" | "shots" | "storyboard"

interface StoryData {
  story: string
  genre: string
  duration: string
}

export default function Page() {
  const [currentStep, setCurrentStep] = useState(0)
  const [storyData, setStoryData] = useState<StoryData | null>(null)
  const [generatedContent, setGeneratedContent] = useState<Record<string, string>>({})
  const [streamingContent, setStreamingContent] = useState("")
  const [streamingType, setStreamingType] = useState<ContentType | null>(null)
  const [isGenerating, setIsGenerating] = useState<ContentType | null>(null)

  const handleGenerate = useCallback(
    async (type: ContentType) => {
      if (!storyData) return

      setIsGenerating(type)
      setStreamingContent("")
      setStreamingType(type)
      setCurrentStep(4) // Go to output page

      try {
        const body: Record<string, string> = { type }

        if (type === "screenplay") {
          body.story = storyData.story
          body.genre = storyData.genre
          body.duration = storyData.duration
        } else if (type === "scenes") {
          body.screenplay = generatedContent.screenplay || storyData.story
        } else if (type === "shots") {
          body.scenes = generatedContent.scenes || generatedContent.screenplay || storyData.story
        } else if (type === "storyboard") {
          body.shots =
            generatedContent.shots ||
            generatedContent.scenes ||
            generatedContent.screenplay ||
            storyData.story
        }

        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        })

        if (!response.ok) throw new Error("Generation failed")
        if (!response.body) throw new Error("No response body")

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let fullContent = ""

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value, { stream: true })
          fullContent += chunk
          setStreamingContent(fullContent)
        }

        setGeneratedContent((prev) => ({ ...prev, [type]: fullContent }))
        setStreamingContent("")
        setStreamingType(null)
      } catch (error) {
        console.error("Generation error:", error)
      } finally {
        setIsGenerating(null)
      }
    },
    [storyData, generatedContent]
  )

  const handleStorySubmit = (data: StoryData) => {
    setStoryData(data)
    setCurrentStep(3)
  }

  const handleStartOver = () => {
    setCurrentStep(0)
    setStoryData(null)
    setGeneratedContent({})
    setStreamingContent("")
    setStreamingType(null)
  }

  return (
    <main className="relative min-h-screen bg-background">
      <StepIndicator current={currentStep} />

      {currentStep === 0 && <LandingHero onNext={() => setCurrentStep(1)} />}

      {currentStep === 1 && (
        <AppDescription
          onNext={() => setCurrentStep(2)}
          onBack={() => setCurrentStep(0)}
        />
      )}

      {currentStep === 2 && (
        <StoryInput
          onNext={handleStorySubmit}
          onBack={() => setCurrentStep(1)}
          initialData={storyData || undefined}
        />
      )}

      {currentStep === 3 && (
        <ContentSelector
          onGenerate={handleGenerate}
          onBack={() => setCurrentStep(2)}
          isGenerating={isGenerating}
          generatedContent={generatedContent}
        />
      )}

      {currentStep === 4 && (
        <OutputViewer
          generatedContent={generatedContent}
          streamingContent={streamingContent}
          streamingType={streamingType}
          onBack={() => setCurrentStep(3)}
          onStartOver={handleStartOver}
        />
      )}
    </main>
  )
}
