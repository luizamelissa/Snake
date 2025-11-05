"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function PythonTerminal() {
  const [code, setCode] = useState("")
  const [output, setOutput] = useState<string[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [pyodideReady, setPyodideReady] = useState(false)
  const pyodideRef = useRef<any>(null)

  useEffect(() => {
    // Carrega Pyodide (Python real no navegador)
    const loadPyodide = async () => {
      try {
        // @ts-ignore
        if (typeof window !== "undefined" && !window.loadPyodide) {
          const script = document.createElement("script")
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js"
          script.async = true
          document.head.appendChild(script)

          script.onload = async () => {
            // @ts-ignore
            const pyodide = await window.loadPyodide({
              indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/",
            })
            pyodideRef.current = pyodide
            setPyodideReady(true)
            setOutput(["Python 3.11.3 (Pyodide) - Terminal interativo pronto! 🐍"])
          }
        } else if (window.loadPyodide) {
          // @ts-ignore
          const pyodide = await window.loadPyodide({
            indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/",
          })
          pyodideRef.current = pyodide
          setPyodideReady(true)
          setOutput(["Python 3.11.3 (Pyodide) - Terminal interativo pronto! 🐍"])
        }
      } catch (error) {
        setOutput(["Erro ao carregar Python. Recarregue a página."])
      }
    }

    loadPyodide()
  }, [])

  const runCode = async () => {
    if (!pyodideReady || !pyodideRef.current) {
      setOutput([...output, "⏳ Aguarde, Python está carregando..."])
      return
    }

    setIsRunning(true)
    const newOutput = [...output, `>>> ${code}`]

    try {
      // Captura o stdout do Python
      pyodideRef.current.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
      `)

      // Executa o código do usuário
      await pyodideRef.current.runPythonAsync(code)

      // Pega o output
      const stdout = pyodideRef.current.runPython("sys.stdout.getvalue()")

      if (stdout) {
        newOutput.push(stdout)
      } else {
        newOutput.push("✓ Código executado com sucesso!")
      }
    } catch (error: any) {
      // Mostra erros reais do Python
      const errorMessage = error.message || String(error)
      newOutput.push(`❌ Erro:\n${errorMessage}`)
    }

    setOutput(newOutput)
    setIsRunning(false)
    setCode("")
  }

  const clearTerminal = () => {
    setOutput(pyodideReady ? ["Python 3.11.3 (Pyodide) - Terminal interativo pronto! 🐍"] : [])
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <span>💻</span>
            Terminal Python Interativo
            {!pyodideReady && <span className="text-sm text-muted-foreground">(Carregando...)</span>}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={clearTerminal}>
            Limpar
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Output */}
        <div className="bg-black/50 rounded-lg p-4 font-mono text-sm min-h-[200px] max-h-[400px] overflow-y-auto">
          {output.length === 0 ? (
            <p className="text-muted-foreground">Carregando Python...</p>
          ) : (
            output.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith(">>>")
                    ? "text-green-400 font-semibold mt-2"
                    : line.includes("Erro") || line.includes("❌")
                      ? "text-red-400"
                      : "text-gray-200"
                }
              >
                {line}
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className="space-y-2">
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Digite seu código Python aqui..."
            className="font-mono text-sm min-h-[120px] bg-black/30 border-border text-foreground"
            disabled={!pyodideReady}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.ctrlKey) {
                e.preventDefault()
                runCode()
              }
            }}
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {pyodideReady ? "Dica: Ctrl + Enter para executar" : "Carregando Python..."}
            </p>
            <Button onClick={runCode} disabled={isRunning || !code.trim() || !pyodideReady} size="sm">
              {isRunning ? "Executando..." : "▶ Executar"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
