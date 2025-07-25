import { useState, useEffect, useRef } from 'react';

interface AudioState {
  isEnabled: boolean;
  isPlaying: boolean;
  volume: number;
}

export function useAudio() {
  const [audioState, setAudioState] = useState<AudioState>({
    isEnabled: false,
    isPlaying: false,
    volume: 0.7,
  });

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Initialize audio context when component mounts
    return () => {
      // Cleanup audio context on unmount
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const initializeAudio = async () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      return true;
    } catch (error) {
      console.error('Failed to initialize audio:', error);
      return false;
    }
  };

  const toggleAudio = async () => {
    const initialized = await initializeAudio();
    if (!initialized) return;

    setAudioState(prev => ({
      ...prev,
      isEnabled: !prev.isEnabled,
    }));
  };

  const playTone = (frequency: number, duration: number = 500) => {
    if (!audioContextRef.current || !audioState.isEnabled) return;

    try {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);

      oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
      gainNode.gain.linearRampToValueAtTime(audioState.volume * 0.3, audioContextRef.current.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + duration / 1000);

      oscillator.start(audioContextRef.current.currentTime);
      oscillator.stop(audioContextRef.current.currentTime + duration / 1000);
    } catch (error) {
      console.error('Failed to play tone:', error);
    }
  };

  const playSuccessSound = () => {
    playTone(523.25, 200); // C5
    setTimeout(() => playTone(659.25, 200), 100); // E5
    setTimeout(() => playTone(783.99, 300), 200); // G5
  };

  const playErrorSound = () => {
    playTone(220, 500); // A3
  };

  const playAmbientSound = () => {
    if (!audioContextRef.current || !audioState.isEnabled) return;

    try {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);

      oscillator.frequency.setValueAtTime(110, audioContextRef.current.currentTime);
      oscillator.type = 'sawtooth';

      gainNode.gain.setValueAtTime(0.05, audioContextRef.current.currentTime);

      oscillator.start();
      oscillatorRef.current = oscillator;
      gainNodeRef.current = gainNode;

      setAudioState(prev => ({ ...prev, isPlaying: true }));
    } catch (error) {
      console.error('Failed to play ambient sound:', error);
    }
  };

  const stopAmbientSound = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
    setAudioState(prev => ({ ...prev, isPlaying: false }));
  };

  const setVolume = (volume: number) => {
    setAudioState(prev => ({ ...prev, volume }));
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = volume * 0.05;
    }
  };

  return {
    audioState,
    toggleAudio,
    playTone,
    playSuccessSound,
    playErrorSound,
    playAmbientSound,
    stopAmbientSound,
    setVolume,
  };
}
