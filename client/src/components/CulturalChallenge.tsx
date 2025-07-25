import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Check, Lightbulb, FastForward } from 'lucide-react';
import type { CulturalChallenge } from '@shared/schema';

interface CulturalChallengeProps {
  challenge: CulturalChallenge | null;
  selectedAnswer: number | null;
  isAnswered: boolean;
  timeLeft: number;
  formatTime: (seconds: number) => string;
  onSelectAnswer: (index: number) => void;
  onSubmitAnswer: () => void;
  onUseHint: () => string | null;
  onSkipChallenge: () => void;
  isSubmitting: boolean;
}

export function CulturalChallenge({
  challenge,
  selectedAnswer,
  isAnswered,
  timeLeft,
  formatTime,
  onSelectAnswer,
  onSubmitAnswer,
  onUseHint,
  onSkipChallenge,
  isSubmitting,
}: CulturalChallengeProps) {
  if (!challenge) {
    return (
      <div className="lg:col-span-2">
        <Card className="glass-morphism">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
              <p>Loading new challenge...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleHint = () => {
    const hint = onUseHint();
    if (hint) {
      // In a real app, you might show this in a toast or modal
      alert(hint);
    }
  };

  return (
    <div className="lg:col-span-2">
      <Card className="glass-morphism">
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold gradient-text font-['Poppins']">
              Current Challenge
            </h2>
            <div className="flex items-center space-x-2 text-secondary">
              <Clock className="w-4 h-4" />
              <span className="font-bold">{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Challenge Card */}
          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl p-6 mb-6">
            {challenge.imageUrl && (
              <img
                src={challenge.imageUrl}
                alt={challenge.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            )}

            <h3 className="text-xl font-semibold mb-3 font-['Poppins']">
              {challenge.title}
            </h3>
            <p className="text-gray-300 mb-4">{challenge.description}</p>

            {/* Question */}
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="font-medium mb-4">{challenge.question}</p>

              {/* Answer Options */}
              <div className="space-y-3">
                {challenge.options.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className={`w-full text-left p-3 h-auto justify-start ${
                      selectedAnswer === index
                        ? 'border-primary bg-primary/20'
                        : 'bg-gray-700/50 hover:bg-primary/30 border-gray-600 hover:border-primary'
                    } ${isAnswered ? 'cursor-not-allowed' : ''}`}
                    onClick={() => onSelectAnswer(index)}
                    disabled={isAnswered}
                  >
                    {String.fromCharCode(65 + index)}) {option.text}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button
              onClick={onSubmitAnswer}
              disabled={selectedAnswer === null || isAnswered || isSubmitting}
              className="flex-1 bg-success hover:bg-success/90"
            >
              <Check className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Submitting...' : 'Submit Answer'}
            </Button>
            <Button
              onClick={handleHint}
              disabled={isAnswered}
              variant="secondary"
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Hint
            </Button>
            <Button
              onClick={onSkipChallenge}
              disabled={isAnswered}
              className="bg-secondary hover:bg-secondary/90 text-black"
            >
              <FastForward className="w-4 h-4 mr-2" />
              Skip
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
