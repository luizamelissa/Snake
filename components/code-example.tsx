"use client"

import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { CodeExample as CodeExampleType } from "@/lib/phases"
import { useState } from "react"

interface CodeExampleProps {
  example: CodeExampleType
  index: number
}

export function CodeExample({ example, index }: CodeExampleProps) {
  const [output, setOutput] = useState<string>("")
  const [isRunning, setIsRunning] = useState(false)

  const runCode = async () => {
    setIsRunning(true)
    // Simulate code execution
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Extract print statements from code for demo
    const printMatches = example.code.match(/print$$(.*?)$$/g)
    if (printMatches) {
      const outputs = printMatches.map((match) => {
        const content = match.match(/print$$(.*?)$$/)?.[1] || ""
        // Simple evaluation for demo purposes
        return content.replace(/['"]/g, "")
      })
      setOutput(outputs.join("\n"))
    } else {
      setOutput("Código executado com sucesso!")
    }

    setIsRunning(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardDescription className="leading-relaxed">{example.explanation}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code className="text-sm font-mono">{example.code}</code>
          </pre>
          <Button size="sm" className="absolute top-2 right-2" onClick={runCode} disabled={isRunning}>
            <span className="mr-1">▶️</span>
            {isRunning ? "Executando..." : "Executar"}
          </Button>
        </div>

        {output && (
          <div className="bg-secondary/50 p-4 rounded-lg border border-border">
            <p className="text-xs font-semibold text-muted-foreground mb-2">Saída:</p>
            <pre className="text-sm font-mono whitespace-pre-wrap">{output}</pre>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
