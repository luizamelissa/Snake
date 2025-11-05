"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"
type Position = { x: number; y: number }

const GRID_WIDTH = 30
const GRID_HEIGHT = 15
const CELL_SIZE = 20
const INITIAL_SPEED = 150

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 7 }])
  const [food, setFood] = useState<Position>({ x: 20, y: 7 })
  const [direction, setDirection] = useState<Direction>("RIGHT")
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("snakeHighScore")
    if (saved) setHighScore(Number.parseInt(saved))
  }, [])

  // Generate random food position
  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_WIDTH),
      y: Math.floor(Math.random() * GRID_HEIGHT),
    }
    setFood(newFood)
  }, [])

  // Reset game
  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 7 }])
    setDirection("RIGHT")
    setGameOver(false)
    setScore(0)
    setIsPaused(false)
    setGameStarted(true)
    generateFood()
  }, [generateFood])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameStarted && e.key === " ") {
        resetGame()
        return
      }

      if (gameOver) return

      if (e.key === " ") {
        setIsPaused((prev) => !prev)
        return
      }

      switch (e.key) {
        case "ArrowUp":
          if (direction !== "DOWN") setDirection("UP")
          break
        case "ArrowDown":
          if (direction !== "UP") setDirection("DOWN")
          break
        case "ArrowLeft":
          if (direction !== "RIGHT") setDirection("LEFT")
          break
        case "ArrowRight":
          if (direction !== "LEFT") setDirection("RIGHT")
          break
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [direction, gameOver, gameStarted, resetGame])

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) return

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = { ...prevSnake[0] }

        // Move head
        switch (direction) {
          case "UP":
            head.y -= 1
            break
          case "DOWN":
            head.y += 1
            break
          case "LEFT":
            head.x -= 1
            break
          case "RIGHT":
            head.x += 1
            break
        }

        if (head.x < 0 || head.x >= GRID_WIDTH || head.y < 0 || head.y >= GRID_HEIGHT) {
          setGameOver(true)
          return prevSnake
        }

        // Check self collision
        if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true)
          return prevSnake
        }

        const newSnake = [head, ...prevSnake]

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          setScore((prev) => {
            const newScore = prev + 10
            if (newScore > highScore) {
              setHighScore(newScore)
              localStorage.setItem("snakeHighScore", newScore.toString())
            }
            return newScore
          })
          generateFood()
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }

    const gameInterval = setInterval(moveSnake, INITIAL_SPEED)
    return () => clearInterval(gameInterval)
  }, [direction, food, gameOver, isPaused, gameStarted, generateFood, highScore])

  // Draw game
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas with dark background
    ctx.fillStyle = "#0a0a0a"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "#1a1a1a"
    ctx.lineWidth = 1
    for (let i = 0; i <= GRID_WIDTH; i++) {
      ctx.beginPath()
      ctx.moveTo(i * CELL_SIZE, 0)
      ctx.lineTo(i * CELL_SIZE, GRID_HEIGHT * CELL_SIZE)
      ctx.stroke()
    }
    for (let i = 0; i <= GRID_HEIGHT; i++) {
      ctx.beginPath()
      ctx.moveTo(0, i * CELL_SIZE)
      ctx.lineTo(GRID_WIDTH * CELL_SIZE, i * CELL_SIZE)
      ctx.stroke()
    }

    snake.forEach((segment, index) => {
      const gradient = ctx.createLinearGradient(
        segment.x * CELL_SIZE,
        segment.y * CELL_SIZE,
        (segment.x + 1) * CELL_SIZE,
        (segment.y + 1) * CELL_SIZE,
      )

      if (index === 0) {
        // Head - bright green
        gradient.addColorStop(0, "#00ff88")
        gradient.addColorStop(1, "#00cc66")
      } else {
        // Body - darker green gradient
        const ratio = index / snake.length
        gradient.addColorStop(0, `hsl(${150 - ratio * 10}, 100%, ${50 - ratio * 20}%)`)
        gradient.addColorStop(1, `hsl(${150 - ratio * 10}, 100%, ${40 - ratio * 20}%)`)
      }

      ctx.fillStyle = gradient
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2)

      // Add glow effect
      ctx.shadowBlur = 10
      ctx.shadowColor = "#00ff88"
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2)
      ctx.shadowBlur = 0
    })

    const foodGradient = ctx.createRadialGradient(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      0,
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE / 2,
    )
    foodGradient.addColorStop(0, "#ff4444")
    foodGradient.addColorStop(1, "#cc0000")

    ctx.fillStyle = foodGradient
    ctx.beginPath()
    ctx.arc(food.x * CELL_SIZE + CELL_SIZE / 2, food.y * CELL_SIZE + CELL_SIZE / 2, CELL_SIZE / 2 - 2, 0, Math.PI * 2)
    ctx.fill()

    // Add glow to food
    ctx.shadowBlur = 15
    ctx.shadowColor = "#ff4444"
    ctx.beginPath()
    ctx.arc(food.x * CELL_SIZE + CELL_SIZE / 2, food.y * CELL_SIZE + CELL_SIZE / 2, CELL_SIZE / 2 - 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }, [snake, food])

  return (
    <div className="h-screen w-screen bg-background flex flex-col items-center justify-center overflow-hidden">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            SNAKE
          </h1>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Pontos</p>
              <p className="text-2xl font-bold text-green-400">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Recorde</p>
              <p className="text-2xl font-bold text-emerald-400">{highScore}</p>
            </div>
          </div>
        </div>

        <div className="relative border-2 border-green-500/20 rounded-lg overflow-hidden">
          <canvas ref={canvasRef} width={GRID_WIDTH * CELL_SIZE} height={GRID_HEIGHT * CELL_SIZE} className="block" />

          {gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/90 backdrop-blur-sm">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold text-red-500">Game Over!</h2>
                <p className="text-xl text-foreground">Pontuação: {score}</p>
                <Button onClick={resetGame} size="lg" className="bg-green-500 hover:bg-green-600">
                  Jogar Novamente
                </Button>
              </div>
            </div>
          )}

          {!gameStarted && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/90 backdrop-blur-sm">
              <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Pronto?
                </h2>
                <p className="text-sm text-muted-foreground">Use as setas ↑ ↓ ← → | ESPAÇO para pausar</p>
                <Button onClick={resetGame} size="lg" className="bg-green-500 hover:bg-green-600">
                  Começar
                </Button>
              </div>
            </div>
          )}

          {isPaused && gameStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-emerald-400">Pausado</h2>
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground mt-4">Feito pelos alunos do 2° Desenvolvimento de Sistemas</p>
      </div>
    </div>
  )
}
