import { useState, useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { CulturalChallenge, CulturalRegion, Achievement } from '@shared/schema';

interface GameState {
  score: number;
  level: number;
  culturesUnlocked: number;
  currentChallenge: CulturalChallenge | null;
  timeLeft: number;
  selectedAnswer: number | null;
  isAnswered: boolean;
}

interface PlayerStats {
  score: number;
  level: number;
  culturesUnlocked: number;
}

export function useGame() {
  const [gameState, setGameState] = useState<GameState>({
    score: 2450,
    level: 12,
    culturesUnlocked: 27,
    currentChallenge: null,
    timeLeft: 165, // 2:45
    selectedAnswer: null,
    isAnswered: false,
  });

  const queryClient = useQueryClient();

  // Fetch random challenge
  const { data: currentChallenge, isLoading: challengeLoading, refetch: refetchChallenge } = useQuery({
    queryKey: ['/api/challenges/random'],
    enabled: true,
  });

  // Fetch regions
  const { data: regions = [] } = useQuery<CulturalRegion[]>({
    queryKey: ['/api/regions'],
  });

  // Fetch achievements
  const { data: achievements = [] } = useQuery<Achievement[]>({
    queryKey: ['/api/achievements'],
  });

  // Submit progress mutation
  const submitProgressMutation = useMutation({
    mutationFn: async (data: { challengeId: string; completed: boolean; score: number; timeSpent: number }) => {
      return apiRequest('POST', '/api/progress', {
        ...data,
        userId: 'demo-user', // In real app, this would come from auth
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/progress'] });
    },
  });

  // Timer effect
  useEffect(() => {
    if (gameState.timeLeft > 0 && !gameState.isAnswered) {
      const timer = setTimeout(() => {
        setGameState(prev => ({ ...prev, timeLeft: prev.timeLeft - 1 }));
      }, 1000);
      return () => clearTimeout(timer);
    } else if (gameState.timeLeft === 0 && !gameState.isAnswered) {
      // Time's up - auto-submit
      handleTimeUp();
    }
  }, [gameState.timeLeft, gameState.isAnswered]);

  // Update current challenge when data changes
  useEffect(() => {
    if (currentChallenge && !gameState.currentChallenge) {
      setGameState(prev => ({
        ...prev,
        currentChallenge,
        timeLeft: 165,
        selectedAnswer: null,
        isAnswered: false,
      }));
    }
  }, [currentChallenge, gameState.currentChallenge]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const selectAnswer = (answerIndex: number) => {
    if (!gameState.isAnswered) {
      setGameState(prev => ({ ...prev, selectedAnswer: answerIndex }));
    }
  };

  const submitAnswer = useCallback(async () => {
    if (!gameState.currentChallenge || gameState.selectedAnswer === null || gameState.isAnswered) {
      return { success: false, message: 'No answer selected' };
    }

    const challenge = gameState.currentChallenge;
    const selectedOption = challenge.options[gameState.selectedAnswer];
    const isCorrect = selectedOption.correct;
    const timeSpent = 165 - gameState.timeLeft;
    const pointsEarned = isCorrect ? Math.max(100 - timeSpent, 10) : 0;

    setGameState(prev => ({
      ...prev,
      isAnswered: true,
      score: prev.score + pointsEarned,
    }));

    // Submit progress to backend
    try {
      await submitProgressMutation.mutateAsync({
        challengeId: challenge.id,
        completed: isCorrect,
        score: pointsEarned,
        timeSpent,
      });
    } catch (error) {
      console.error('Failed to submit progress:', error);
    }

    return {
      success: isCorrect,
      message: isCorrect ? 'Correct!' : 'Incorrect. Try again!',
      pointsEarned,
    };
  }, [gameState.currentChallenge, gameState.selectedAnswer, gameState.isAnswered, gameState.timeLeft, submitProgressMutation]);

  const handleTimeUp = useCallback(async () => {
    if (!gameState.currentChallenge || gameState.isAnswered) return;

    setGameState(prev => ({ ...prev, isAnswered: true }));

    try {
      await submitProgressMutation.mutateAsync({
        challengeId: gameState.currentChallenge.id,
        completed: false,
        score: 0,
        timeSpent: 165,
      });
    } catch (error) {
      console.error('Failed to submit timeout progress:', error);
    }

    return {
      success: false,
      message: "Time's up! Moving to next challenge...",
      pointsEarned: 0,
    };
  }, [gameState.currentChallenge, gameState.isAnswered, submitProgressMutation]);

  const nextChallenge = useCallback(async () => {
    setGameState(prev => ({
      ...prev,
      currentChallenge: null,
      selectedAnswer: null,
      isAnswered: false,
      timeLeft: 165,
    }));
    await refetchChallenge();
  }, [refetchChallenge]);

  const skipChallenge = useCallback(async () => {
    if (!gameState.currentChallenge) return;

    try {
      await submitProgressMutation.mutateAsync({
        challengeId: gameState.currentChallenge.id,
        completed: false,
        score: 0,
        timeSpent: 165 - gameState.timeLeft,
      });
    } catch (error) {
      console.error('Failed to submit skip progress:', error);
    }

    await nextChallenge();
  }, [gameState.currentChallenge, gameState.timeLeft, submitProgressMutation, nextChallenge]);

  const generateNewChallenge = useCallback(async (category?: string) => {
    await nextChallenge();
  }, [nextChallenge]);

  const useHint = () => {
    if (!gameState.currentChallenge) return null;

    // Simple hint: eliminate one wrong answer
    const options = gameState.currentChallenge.options;
    const wrongAnswers = options
      .map((option, index) => ({ option, index }))
      .filter(({ option }) => !option.correct);

    if (wrongAnswers.length > 0) {
      const hintIndex = wrongAnswers[0].index;
      return `Hint: Option ${String.fromCharCode(65 + hintIndex)} is not correct.`;
    }

    return 'No hint available for this question.';
  };

  return {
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
    isSubmitting: submitProgressMutation.isPending,
  };
}
