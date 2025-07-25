import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GameHeaderProps {
  score: number;
  level: number;
  culturesUnlocked: number;
  timeLeft: number;
  audioEnabled: boolean;
  formatTime: (seconds: number) => string;
  onToggleAudio: () => void;
}

export function GameHeader({
  score,
  level,
  culturesUnlocked,
  timeLeft,
  audioEnabled,
  formatTime,
  onToggleAudio,
}: GameHeaderProps) {
  return (
    <header className="glass-morphism p-4">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <div className="text-3xl">🌍</div>
          <h1 className="text-2xl font-bold gradient-text font-['Poppins']">
            CulturalQuest
          </h1>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center space-x-4">
          <Button
            onClick={onToggleAudio}
            variant="default"
            size="sm"
            className="bg-primary hover:bg-primary/90"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>

          {/* Audio Visualizer Bars */}
          <div className="flex items-end space-x-1 h-8">
            {[20, 35, 15, 28, 40, 25].map((height, index) => (
              <div
                key={index}
                className="audio-wave"
                style={{
                  height: audioEnabled ? `${height}px` : '4px',
                  animationDelay: `${index * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Player Stats */}
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-secondary font-bold text-xl">
              {score.toLocaleString()}
            </div>
            <div className="text-xs">Score</div>
          </div>
          <div className="text-center">
            <div className="text-success font-bold text-xl">Level {level}</div>
            <div className="text-xs">Explorer</div>
          </div>
          <div className="text-center">
            <div className="text-accent font-bold text-xl">{culturesUnlocked}</div>
            <div className="text-xs">Cultures</div>
          </div>
          <div className="text-center">
            <div className="text-primary font-bold text-xl">{formatTime(timeLeft)}</div>
            <div className="text-xs">Time Left</div>
          </div>
        </div>
      </div>
    </header>
  );
}
