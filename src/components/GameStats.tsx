import { TrendingUp, Target, Zap } from 'lucide-react';

interface GameStatsProps {
  score: number;
  correct: number;
  incorrect: number;
  speed: number;
}

export function GameStats({ score, correct, incorrect, speed }: GameStatsProps) {
  return (
    <div className="flex gap-4">
      <div className="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-600" />
          <div>
            <p className="text-xs text-gray-600">Score</p>
            <p className="text-xl">{score}</p>
          </div>
        </div>
      </div>
      <div className="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          <div>
            <p className="text-xs text-gray-600">Correct</p>
            <p className="text-xl text-green-600">{correct}</p>
          </div>
        </div>
      </div>
      <div className="bg-white border-2 border-gray-800 rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-orange-600" />
          <div>
            <p className="text-xs text-gray-600">Speed</p>
            <p className="text-xl">{speed.toFixed(1)}x</p>
          </div>
        </div>
      </div>
    </div>
  );
}
