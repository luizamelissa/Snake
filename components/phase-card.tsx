"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Phase } from "@/lib/phases"

interface PhaseCardProps {
  phase: Phase
  onClick: () => void
}

export function PhaseCard({ phase, onClick }: PhaseCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 border-2 ${
        phase.locked
          ? "opacity-50 border-blue-200 bg-blue-50/50"
          : "hover:shadow-2xl hover:shadow-blue-200/50 hover:scale-105 hover:-translate-y-1 border-blue-200 bg-white"
      }`}
      onClick={phase.locked ? undefined : onClick}
    >
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="text-5xl mb-2 drop-shadow-sm">{phase.icon}</div>
          {phase.locked && (
            <Badge className="gap-1.5 bg-blue-100 text-blue-700 border border-blue-200 rounded-full px-3">
              <span>🔒</span>
              Bloqueado
            </Badge>
          )}
          {!phase.locked && phase.topics.length > 0 && (
            <Badge className="gap-1.5 bg-blue-500 text-white border-0 rounded-full px-3">
              <span>✓</span>
              Disponível
            </Badge>
          )}
        </div>
        <CardTitle className="text-xl font-bold text-blue-900">{phase.title}</CardTitle>
        <CardDescription className="text-base leading-relaxed text-blue-600">{phase.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
          <span>📚</span>
          <span>{phase.topics.length > 0 ? `${phase.topics.length} tópicos` : "Em breve"}</span>
        </div>
      </CardContent>
    </Card>
  )
}
