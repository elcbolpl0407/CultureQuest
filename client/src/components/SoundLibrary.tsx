import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Dice6 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import type { CulturalSound } from '@shared/schema';

interface SoundLibraryProps {
  onGenerateChallenge?: (category?: string) => void;
}

export function SoundLibrary({ onGenerateChallenge }: SoundLibraryProps) {
  const [playingSound, setPlayingSound] = useState<string | null>(null);

  const { data: sounds = [] } = useQuery<CulturalSound[]>({
    queryKey: ['/api/sounds'],
  });

  const challengeCategories = [
    { name: 'Traditions', icon: '🏮', count: 156 },
    { name: 'Cuisine', icon: '🍜', count: 203 },
    { name: 'Music & Arts', icon: '🎵', count: 89 },
    { name: 'History', icon: '🏛️', count: 134 },
  ];

  const playSound = (soundId: string) => {
    if (playingSound === soundId) {
      setPlayingSound(null);
    } else {
      setPlayingSound(soundId);
      // In a real app, you would actually play the audio file here
      // For now, we'll just simulate it
      setTimeout(() => setPlayingSound(null), 3000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Procedural Content Generator */}
      <Card className="glass-morphism">
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold gradient-text font-['Poppins']">
              Endless Discovery
            </h3>
            <Button
              onClick={() => onGenerateChallenge?.()}
              className="bg-accent hover:bg-accent/90"
            >
              <Dice6 className="w-4 h-4 mr-2" />
              Generate New Challenge
            </Button>
          </div>

          {/* Challenge Categories */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {challengeCategories.map((category) => (
              <Button
                key={category.name}
                variant="outline"
                className="p-4 h-auto flex-col space-y-2 bg-gradient-to-br from-gray-800 to-gray-700 hover:from-primary/20 hover:to-secondary/20 border-gray-600"
                onClick={() => onGenerateChallenge?.(category.name.toLowerCase())}
              >
                <div className="text-3xl">{category.icon}</div>
                <div className="font-medium">{category.name}</div>
                <div className="text-xs text-gray-400">{category.count} challenges</div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cultural Sound Library */}
      <Card className="glass-morphism">
        <CardContent className="p-6">
          <h3 className="text-2xl font-semibold mb-6 gradient-text font-['Poppins']">
            Cultural Soundscape
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sounds.map((sound) => (
              <div key={sound.id} className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{sound.name}</h4>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-primary hover:text-primary/80"
                    onClick={() => playSound(sound.id)}
                  >
                    {playingSound === sound.id ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <div className="text-sm text-gray-400 mb-3">{sound.origin}</div>
                
                {/* Audio waveform visualization */}
                <div className="flex items-center space-x-1 h-6">
                  {(sound.waveformData || [12, 18, 8, 22, 15, 20, 10, 25]).map((height, index) => (
                    <div
                      key={index}
                      className={`audio-wave ${playingSound === sound.id ? 'animate-pulse' : ''}`}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${index * 50}ms`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
            
            {sounds.length === 0 && (
              <div className="col-span-full text-center text-gray-400 py-8">
                <div className="text-4xl mb-4">🎵</div>
                <p>Cultural sounds will appear here</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
