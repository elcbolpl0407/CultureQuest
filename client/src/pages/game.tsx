import { useEffect } from 'react';
import { AudioVisualizer } from '@/components/AudioVisualizer';
import { GameHeader } from '@/components/GameHeader';
import { CulturalChallenge } from '@/components/CulturalChallenge';
import { WorldMap } from '@/components/WorldMap';
import { SoundLibrary } from '@/components/SoundLibrary';
import { useAudio } from '@/hooks/useAudio';
import { useGame } from '@/hooks/useGame';
import { useToast } from '@/hooks/use-toast';

export default function Game() {
  const { audioState, toggleAudio, playSuccessSound, playErrorSound } = useAudio();
  const {
    gameState,
    regions,
    achievements,
    challengeLoading,
    formatTime,
    selectAnswer,
    submitAnswer,
    nextChallenge,
    skipChallenge,
    generateNewChallenge,
    useHint,
    isSubmitting,
  } = useGame();
  const { toast } = useToast();

  // Handle answer submission with audio feedback
  const handleSubmitAnswer = async () => {
    const result = await submitAnswer();
    
    if (result.success) {
      playSuccessSound();
      toast({
        title: "Correct! ✅",
        description: `You earned ${result.pointsEarned} points!`,
        variant: "default",
      });
      
      // Auto-advance to next challenge after a delay
      setTimeout(() => {
        nextChallenge();
      }, 2000);
    } else {
      playErrorSound();
      toast({
        title: "Incorrect ❌",
        description: result.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen game-background overflow-hidden">
      {/* Background Video Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 cultural-pattern"></div>
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-16 h-16 bg-primary rounded-full animate-float"></div>
          <div 
            className="absolute top-40 right-32 w-12 h-12 bg-secondary rounded-full animate-float"
            style={{ animationDelay: '-2s' }}
          ></div>
          <div 
            className="absolute bottom-32 left-1/3 w-20 h-20 bg-accent rounded-full animate-float"
            style={{ animationDelay: '-4s' }}
          ></div>
          <div 
            className="absolute bottom-20 right-20 w-14 h-14 bg-success rounded-full animate-float"
            style={{ animationDelay: '-1s' }}
          ></div>
        </div>
      </div>

      {/* Audio Visualizer Layer */}
      <AudioVisualizer isEnabled={audioState.isEnabled} />

      {/* Main UI Layer */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <GameHeader
          score={gameState.score}
          level={gameState.level}
          culturesUnlocked={gameState.culturesUnlocked}
          timeLeft={gameState.timeLeft}
          audioEnabled={audioState.isEnabled}
          formatTime={formatTime}
          onToggleAudio={toggleAudio}
        />

        {/* Main Game Area */}
        <main className="container mx-auto px-6 py-8">
          {/* Challenge Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Current Challenge */}
            <CulturalChallenge
              challenge={gameState.currentChallenge}
              selectedAnswer={gameState.selectedAnswer}
              isAnswered={gameState.isAnswered}
              timeLeft={gameState.timeLeft}
              formatTime={formatTime}
              onSelectAnswer={selectAnswer}
              onSubmitAnswer={handleSubmitAnswer}
              onUseHint={useHint}
              onSkipChallenge={skipChallenge}
              isSubmitting={isSubmitting}
            />

            {/* World Map & Progress */}
            <WorldMap
              regions={regions}
              achievements={achievements}
              onSelectRegion={(region) => {
                toast({
                  title: region.name,
                  description: `${region.challengeCount} challenges available`,
                });
              }}
            />
          </div>

          {/* Sound Library and Content Generator */}
          <SoundLibrary onGenerateChallenge={generateNewChallenge} />
        </main>
      </div>
    </div>
  );
}
