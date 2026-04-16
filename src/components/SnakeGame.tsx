import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setFood(generateFood());
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
        setSpeed(prev => Math.max(prev - 2, 50));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, gameOver, speed]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] font-pixel text-xs text-neon-cyan">
        <div className="flex flex-col">
          <span>SCORE: {score.toString().padStart(5, '0')}</span>
          <span>HIGH: {highScore.toString().padStart(5, '0')}</span>
        </div>
        <div className="text-right">
          <span>SPEED: {Math.floor(200 - speed)}</span>
        </div>
      </div>

      <div className="relative w-[400px] h-[400px] neon-border bg-black/50 pixel-grid overflow-hidden">
        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{
              left: `${segment.x * (100 / GRID_SIZE)}%`,
              top: `${segment.y * (100 / GRID_SIZE)}%`,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={`absolute w-[5%] h-[5%] ${
              i === 0 ? 'bg-neon-cyan shadow-[0_0_10px_#00ffff]' : 'bg-neon-cyan/60'
            } border border-black/20`}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ repeat: Infinity, duration: 1 }}
          style={{
            left: `${food.x * (100 / GRID_SIZE)}%`,
            top: `${food.y * (100 / GRID_SIZE)}%`,
          }}
          className="absolute w-[5%] h-[5%] bg-neon-magenta shadow-[0_0_15px_#ff00ff] rounded-full"
        />

        {/* Overlays */}
        <AnimatePresence>
          {gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <h2 className="text-4xl font-pixel text-neon-magenta glitch mb-4" data-text="GAME OVER">GAME OVER</h2>
              <button
                onClick={resetGame}
                className="px-6 py-2 neon-border-magenta font-pixel text-neon-magenta hover:bg-neon-magenta hover:text-black transition-colors"
              >
                RESTART_SYSTEM
              </button>
            </motion.div>
          )}

          {isPaused && !gameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]"
            >
              <h2 className="text-2xl font-pixel text-neon-cyan glitch mb-4" data-text="SYSTEM PAUSED">SYSTEM PAUSED</h2>
              <button
                onClick={() => setIsPaused(false)}
                className="px-6 py-2 neon-border font-pixel text-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors"
              >
                RESUME_EXECUTION
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="font-pixel text-[10px] text-white/40 uppercase tracking-widest">
        [ ARROWS ] TO MOVE | [ SPACE ] TO PAUSE
      </div>
    </div>
  );
}
