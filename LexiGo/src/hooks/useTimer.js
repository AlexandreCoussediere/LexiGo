import { useEffect, useRef, useState, useCallback } from 'react';

export function useTimer({ duration = 60, onEnd, autoStart = true }) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);
  const isRunningRef = useRef(false);
  const onEndRef = useRef(onEnd);
  const durationRef = useRef(duration);

  useEffect(() => {
    onEndRef.current = onEnd;
    durationRef.current = duration;
    isRunningRef.current = isRunning;
  }, [onEnd, duration, isRunning]);

  const start = useCallback(() => {
    if (isRunningRef.current) return;
    setIsRunning(true);
    isRunningRef.current = true;
    startTimeRef.current = Date.now();
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const remaining = Math.max(0, durationRef.current - elapsed);
      setTimeLeft(remaining);
      if (remaining <= 0) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsRunning(false);
        isRunningRef.current = false;
        if (onEndRef.current) onEndRef.current();
      }
    }, 200);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
    isRunningRef.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    pause();
    setTimeLeft(durationRef.current);
    startTimeRef.current = null;
  }, [pause]);

  // Auto-start au montage : lance réellement l'intervalle (différé pour
  // éviter un setState synchrone dans l'effet)
  useEffect(() => {
    if (!autoStart) return undefined;
    const id = setTimeout(() => start(), 0);
    return () => {
      clearTimeout(id);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoStart, start]);

  // Nettoyage à la démontée pour éviter qu'il tourne en arrière-plan
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { timeLeft, isRunning, start, pause, reset };
}
