"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import type { QuizQuestion } from "@/lib/phases"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"

interface QuizProps {
  questions: QuizQuestion[]
}

export function Quiz({ questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false))

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer
  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    setShowResult(true)

    if (isCorrect && !answeredQuestions[currentQuestion]) {
      setScore(score + 1)
      const newAnswered = [...answeredQuestions]
      newAnswered[currentQuestion] = true
      setAnsweredQuestions(newAnswered)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Array(questions.length).fill(false))
  }

  const isLastQuestion = currentQuestion === questions.length - 1
  const quizFinished = isLastQuestion && showResult

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Questão {currentQuestion + 1} de {questions.length}
          </span>
          <span className="font-semibold text-primary">
            Pontuação: {score}/{questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed text-balance">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup
            value={selectedAnswer?.toString()}
            onValueChange={(value) => setSelectedAnswer(Number.parseInt(value))}
            disabled={showResult}
          >
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                    showResult
                      ? index === question.correctAnswer
                        ? "border-green-500 bg-green-500/10"
                        : index === selectedAnswer
                          ? "border-red-500 bg-red-500/10"
                          : "border-border"
                      : selectedAnswer === index
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer leading-relaxed">
                    {option}
                  </Label>
                  {showResult && index === question.correctAnswer && <span className="text-xl">✅</span>}
                  {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                    <span className="text-xl">❌</span>
                  )}
                </div>
              ))}
            </div>
          </RadioGroup>

          {showResult && (
            <Alert className={isCorrect ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10"}>
              <AlertDescription className="leading-relaxed">
                <strong className="block mb-1 text-lg">{isCorrect ? "🎉 Correto!" : "❌ Incorreto!"}</strong>
                <p className="text-base">{question.explanation}</p>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex items-center justify-between pt-4">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              ← Anterior
            </Button>

            {!showResult ? (
              <Button onClick={handleSubmit} disabled={selectedAnswer === null} size="lg">
                Verificar Resposta
              </Button>
            ) : quizFinished ? (
              <Button onClick={restartQuiz} size="lg" variant="default">
                🔄 Refazer Quiz
              </Button>
            ) : (
              <Button onClick={handleNext} size="lg">
                Próxima Questão →
              </Button>
            )}
          </div>

          {quizFinished && (
            <Alert className="bg-primary/10 border-primary">
              <AlertDescription className="text-center">
                <p className="text-lg font-bold mb-2">Quiz Finalizado! 🎊</p>
                <p className="text-2xl font-bold text-primary">
                  {score}/{questions.length} corretas
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  {score === questions.length
                    ? "Perfeito! Você dominou este conteúdo! 🌟"
                    : score >= questions.length * 0.7
                      ? "Muito bem! Continue assim! 👏"
                      : "Continue estudando, você vai conseguir! 💪"}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
