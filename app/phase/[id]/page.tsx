"use client"

import { phases } from "@/lib/phases"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TopicView } from "@/components/topic-view"
import { useState } from "react"

export default function PhasePage({ params }: { params: { id: string } }) {
  const phase = phases.find((p) => p.id === Number.parseInt(params.id))
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0)

  if (!phase) {
    return <div>Fase não encontrada</div>
  }

  const currentTopic = phase.topics[currentTopicIndex]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <span className="mr-2">←</span>
                  Voltar
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{phase.icon}</span>
                <div>
                  <h1 className="text-lg font-bold">{phase.title}</h1>
                  <p className="text-sm text-muted-foreground">
                    Tópico {currentTopicIndex + 1} de {phase.topics.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Topic Navigation */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {phase.topics.map((topic, index) => (
              <Button
                key={topic.id}
                variant={index === currentTopicIndex ? "default" : "ghost"}
                size="sm"
                onClick={() => setCurrentTopicIndex(index)}
                className="whitespace-nowrap"
              >
                <span className="mr-2">📖</span>
                {topic.title}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <TopicView
          topic={currentTopic}
          onNext={() => {
            if (currentTopicIndex < phase.topics.length - 1) {
              setCurrentTopicIndex(currentTopicIndex + 1)
            }
          }}
          onPrevious={() => {
            if (currentTopicIndex > 0) {
              setCurrentTopicIndex(currentTopicIndex - 1)
            }
          }}
          isFirst={currentTopicIndex === 0}
          isLast={currentTopicIndex === phase.topics.length - 1}
        />
      </main>
    </div>
  )
}
