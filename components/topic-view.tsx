"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Topic } from "@/lib/phases"
import { CodeExample } from "@/components/code-example"
import { Card, CardContent } from "@/components/ui/card"

interface TopicViewProps {
  topic: Topic
  onNext: () => void
  onPrevious: () => void
  isFirst: boolean
  isLast: boolean
}

export function TopicView({ topic, onNext, onPrevious, isFirst, isLast }: TopicViewProps) {
  const [activeTab, setActiveTab] = useState("learn")

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="pt-6">
          <h2 className="text-3xl font-bold text-balance mb-3">{topic.title}</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/90 leading-relaxed whitespace-pre-line">{topic.content}</p>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-muted">
          <TabsTrigger value="learn" className="gap-2">
            📖 Aprender
          </TabsTrigger>
          <TabsTrigger value="exercises" className="gap-2">
            ✏️ Exercícios ({topic.exercises?.length || 0})
          </TabsTrigger>
        </TabsList>

        {/* Learn Tab - Examples */}
        <TabsContent value="learn" className="space-y-6 mt-6">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Exemplos Práticos</h3>
            {topic.examples.map((example, index) => (
              <CodeExample key={index} example={example} index={index} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="exercises" className="mt-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4">📝 Lista de Exercícios</h3>
              <p className="text-muted-foreground mb-6">
                Pratique o que você aprendeu! Tente resolver esses exercícios por conta própria.
              </p>

              {topic.exercises && topic.exercises.length > 0 ? (
                <div className="space-y-4">
                  {topic.exercises.map((exercise, index) => (
                    <Card key={index} className="bg-muted/50">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-2">{exercise.title}</h4>
                            <p className="text-foreground/80 whitespace-pre-line">{exercise.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Nenhum exercício disponível para este tópico ainda.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button variant="outline" onClick={onPrevious} disabled={isFirst}>
          ← Anterior
        </Button>
        <Button onClick={onNext} disabled={isLast} className="bg-primary hover:bg-primary/90">
          Próximo →
        </Button>
      </div>
    </div>
  )
}
