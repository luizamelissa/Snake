"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import type { CodeChallenge as CodeChallengeType } from "@/lib/phases"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface CodeChallengeProps {
  challenge: CodeChallengeType
}

export function CodeChallenge({ challenge }: CodeChallengeProps) {
  const [code, setCode] = useState(challenge.starterCode)
  const [output, setOutput] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [testResults, setTestResults] = useState<boolean[]>([])
  const [pyodideReady, setPyodideReady] = useState(false)
  const pyodideRef = useRef<any>(null)

  useEffect(() => {
    const loadPyodide = async () => {
      try {
        // @ts-ignore
        if (typeof window !== "undefined" && window.loadPyodide) {
          // @ts-ignore
          const pyodide = await window.loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/",
          })
          pyodideRef.current = pyodide
          setPyodideReady(true)
        }
      } catch (error) {
        console.error("Erro ao carregar Pyodide:", error)
      }
    }

    loadPyodide()
  }, [])

  const runCode = async () => {
    if (!pyodideReady || !pyodideRef.current) {
      setOutput(["⏳ Aguarde, Python está carregando..."])
      return
    }

    setIsRunning(true)
    setOutput([])
    const newOutput: string[] = []
    const results: boolean[] = []

    try {
      // Captura stdout
      pyodideRef.current.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
      `)

      // Executa o código
      await pyodideRef.current.runPythonAsync(code)

      // Pega o output
      const stdout = pyodideRef.current.runPython("sys.stdout.getvalue()")

      if (stdout) {
        newOutput.push("📤 Saída do programa:")
        newOutput.push(stdout)
      }

      // Valida os test cases
      if (challenge.testCases.length > 0) {
        newOutput.push("\n🧪 Testando seu código...")

        for (let i = 0; i < challenge.testCases.length; i++) {
          const testCase = challenge.testCases[i]
          try {
            // Executa o teste
            pyodideRef.current.runPython(`
sys.stdout = StringIO()
            `)

            if (testCase.input) {
              await pyodideRef.current.runPythonAsync(testCase.input)
            }

            const testOutput = pyodideRef.current.runPython("sys.stdout.getvalue()").trim()
            const expected = testCase.expectedOutput.trim()

            const passed = testOutput.includes(expected) || expected.includes(testOutput)
            results.push(passed)

            newOutput.push(`\nTeste ${i + 1}: ${passed ? "✅ Passou" : "❌ Falhou"}`)
            if (!passed) {
              newOutput.push(`  Esperado: ${expected}`)
              newOutput.push(`  Obtido: ${testOutput}`)
            }
          } catch (error: any) {
            results.push(false)
            newOutput.push(`\nTeste ${i + 1}: ❌ Erro - ${error.message}`)
          }
        }

        const allPassed = results.every((r) => r)
        if (allPassed) {
          newOutput.push("\n🎉 Parabéns! Todos os testes passaram!")
        } else {
          newOutput.push("\n💡 Alguns testes falharam. Tente novamente!")
        }
      } else {
        newOutput.push("\n✓ Código executado com sucesso!")
      }
    } catch (error: any) {
      newOutput.push(`❌ Erro:\n${error.message}`)
    }

    setOutput(newOutput)
    setTestResults(results)
    setIsRunning(false)
  }

  const resetCode = () => {
    setCode(challenge.starterCode)
    setOutput([])
    setShowSolution(false)
    setTestResults([])
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl text-balance flex items-center gap-2">
            <span>🎯</span>
            {challenge.title}
          </CardTitle>
          <CardDescription className="text-base leading-relaxed">{challenge.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Code Editor */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold">💻 Seu Código:</label>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={resetCode}>
                  <span className="mr-1">🔄</span>
                  Resetar
                </Button>
                <Button variant="outline" size="sm" onClick={() => setShowSolution(!showSolution)}>
                  <span className="mr-1">💡</span>
                  {showSolution ? "Ocultar" : "Ver"} Solução
                </Button>
              </div>
            </div>

            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="font-mono text-sm min-h-[300px] resize-y bg-black/30 border-border"
              placeholder="Escreva seu código aqui..."
              disabled={!pyodideReady}
            />
          </div>

          {/* Run Button */}
          <Button onClick={runCode} disabled={isRunning || !pyodideReady} className="w-full" size="lg">
            <span className="mr-2">▶️</span>
            {isRunning ? "Executando..." : pyodideReady ? "Executar e Testar" : "Carregando Python..."}
          </Button>

          {/* Output */}
          {output.length > 0 && (
            <Alert className="bg-black/50 border-primary/30">
              <AlertDescription>
                <pre className="text-sm font-mono whitespace-pre-wrap text-gray-200">
                  {output.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.includes("✅")
                          ? "text-green-400"
                          : line.includes("❌")
                            ? "text-red-400"
                            : line.includes("🎉")
                              ? "text-yellow-400 font-bold"
                              : ""
                      }
                    >
                      {line}
                    </div>
                  ))}
                </pre>
              </AlertDescription>
            </Alert>
          )}

          {/* Solution */}
          {showSolution && (
            <Alert className="bg-accent/10 border-accent">
              <AlertDescription>
                <p className="font-semibold mb-2">💡 Solução:</p>
                <pre className="bg-black/50 p-4 rounded-lg overflow-x-auto">
                  <code className="text-sm font-mono text-gray-200">{challenge.solution}</code>
                </pre>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
