import { useCallback, useRef, useState } from "react";

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const startAudio = useCallback(() => {
    if (isPlaying) return;

    const audio = new Audio("/music.mp4"); // file inside public folder
    audio.loop = true;
    audio.volume = 0.7;

    audio.play().catch((err) => {
      console.error("Audio play failed:", err);
    });

    audioRef.current = audio;
    setIsPlaying(true);
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;

    const newMuted = !isMuted;
    audioRef.current.muted = newMuted;
    setIsMuted(newMuted);
  }, [isMuted]);

  return { startAudio, toggleMute, isMuted, isPlaying };
}
