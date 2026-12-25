'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Keep a module-level reference so Chromium/Safari GC does not collect the active utterance before onend fires.
let activeUtterance: SpeechSynthesisUtterance | null = null;
let activeAudio: HTMLAudioElement | null = null;
let activeWatchdog: number | null = null;

function clearActiveAudio() {
  if (activeWatchdog !== null) {
    window.clearTimeout(activeWatchdog);
    activeWatchdog = null;
  }
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio = null;
  }
}

function playFallbackAudio(
  text: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (event: any) => void;
  },
  precreatedAudio?: HTMLAudioElement | null,
) {
  if (typeof window === 'undefined') return;
  clearActiveAudio();

  const audio = precreatedAudio ?? new Audio();
  activeAudio = audio;
  audio.src = `/api/tts?text=${encodeURIComponent(text)}`;
  audio.onplay = () => {
    callbacks?.onStart?.();
  };
  audio.onended = () => {
    if (activeAudio === audio) activeAudio = null;
    callbacks?.onEnd?.();
  };
  audio.onerror = (event) => {
    if (activeAudio === audio) activeAudio = null;
    callbacks?.onError?.(event);
  };

  void audio.play().catch((error) => {
    if (activeAudio === audio) activeAudio = null;
    callbacks?.onError?.(error);
  });
}

function isEnglishVoice(voice: SpeechSynthesisVoice): boolean {
  if (!voice.lang || typeof voice.lang !== 'string') return false;
  const normalized = voice.lang.replace('_', '-').toLowerCase();
  return normalized === 'en' || normalized.startsWith('en-');
}

export function pickPreferredEnglishVoice(englishVoices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!englishVoices || englishVoices.length === 0) return null;

  const maleHints = [
    'male',
    'david',
    'mark',
    'daniel',
    'alex',
    'michael',
    'thomas',
    'george',
    'james',
    'john',
    'peter',
    'paul',
    'brian',
    'fred',
    'ralph',
  ];

  try {
    const exactUS = englishVoices.filter((v) => v.lang.replace('_', '-').toLowerCase() === 'en-us');
    const pool = exactUS.length ? exactUS : englishVoices;
    const localPool = pool.filter((v) => v.localService);
    const candidates = localPool.length ? localPool : pool;

    const byName = candidates.find((v) => maleHints.some((hint) => v.name.toLowerCase().includes(hint)));
    return byName ?? candidates[0];
  } catch {
    return englishVoices[0] || null;
  }
}

export function speakStrictEnglish(
  text: string,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (event: any) => void;
  },
): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  clearActiveAudio();

  const hasSpeechSynthesis = 'speechSynthesis' in window;
  if (!hasSpeechSynthesis) {
    playFallbackAudio(text, callbacks);
    return true;
  }

  try {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    if (!Array.isArray(voices)) {
      playFallbackAudio(text, callbacks);
      return true;
    }

    const englishVoices = voices.filter(isEnglishVoice);

    // STRICT: When the browser has loaded voices and none are English, use English server TTS instead of foreign OS voices.
    if (voices.length > 0 && englishVoices.length === 0) {
      playFallbackAudio(text, callbacks);
      return true;
    }

    const preferredVoice = englishVoices.length > 0 ? pickPreferredEnglishVoice(englishVoices) : null;
    const fallbackVoice =
      englishVoices.find((v) => v.localService && v !== preferredVoice) ??
      englishVoices.find((v) => v !== preferredVoice) ??
      null;

    // Pre-create Audio synchronously inside the user gesture so fallback playback is allowed on mobile browsers.
    const precreatedAudio = new Audio();

    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    let started = false;
    let settled = false;

    const triggerAudioFallback = () => {
      if (settled) return;
      settled = true;
      if (activeWatchdog !== null) {
        window.clearTimeout(activeWatchdog);
        activeWatchdog = null;
      }
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
      activeUtterance = null;
      playFallbackAudio(text, callbacks, precreatedAudio);
    };

    const runUtterance = (voice: SpeechSynthesisVoice | null, allowFallbackRetry: boolean) => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        activeUtterance = utterance;
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang.replace('_', '-') || 'en-US';
        } else {
          utterance.lang = 'en-US';
        }
        utterance.rate = 0.8;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => {
          started = true;
          if (activeWatchdog !== null) {
            window.clearTimeout(activeWatchdog);
            activeWatchdog = null;
          }
          callbacks?.onStart?.();
        };
        utterance.onend = () => {
          settled = true;
          if (activeWatchdog !== null) {
            window.clearTimeout(activeWatchdog);
            activeWatchdog = null;
          }
          if (activeUtterance === utterance) activeUtterance = null;
          callbacks?.onEnd?.();
        };
        utterance.onerror = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (allowFallbackRetry && fallbackVoice && voice !== fallbackVoice) {
            runUtterance(fallbackVoice, false);
            return;
          }
          triggerAudioFallback();
        };

        if (synth.paused) {
          synth.resume();
        }
        synth.speak(utterance);
      } catch {
        triggerAudioFallback();
      }
    };

    activeWatchdog = window.setTimeout(() => {
      if (!started && !settled) {
        triggerAudioFallback();
      }
    }, 500);

    runUtterance(preferredVoice, true);
    return true;
  } catch {
    playFallbackAudio(text, callbacks);
    return true;
  }
}

export interface StrictEnglishTTSProps {
  text: string;
  className?: string;
  autoPlay?: boolean;
}

export function StrictEnglishTTS({ text, className = '', autoPlay = false }: StrictEnglishTTSProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const hasAutoPlayedRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const loadVoices = () => {
      try {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length === 0) {
          setVoicesLoaded(false);
          return false;
        }
        setVoicesLoaded(true);
        return true;
      } catch {
        return false;
      }
    };

    loadVoices();

    const handleVoicesChanged = () => {
      loadVoices();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', handleVoicesChanged);

    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      const done = loadVoices();
      if (done || attempts >= 20) {
        window.clearInterval(interval);
      }
    }, 300);

    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoicesChanged);
      window.clearInterval(interval);
    };
  }, []);

  const speak = useCallback(() => {
    const success = speakStrictEnglish(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });

    if (!success) {
      setIsSpeaking(false);
    }
  }, [text]);

  useEffect(() => {
    if (autoPlay && voicesLoaded && hasAutoPlayedRef.current !== text) {
      hasAutoPlayedRef.current = text;
      speak();
    }
  }, [autoPlay, speak, text, voicesLoaded]);

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearActiveAudio();
    setIsSpeaking(false);
  };

  const handleClick = () => {
    const speechActive =
      typeof window !== 'undefined' &&
      ('speechSynthesis' in window ? window.speechSynthesis.speaking : false);
    const audioActive = activeAudio !== null && !activeAudio.paused;

    if (isSpeaking && (speechActive || audioActive)) {
      stopSpeaking();
      return;
    }
    speak();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`strict-english-tts-button flex items-center justify-center w-8 h-8 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 transition-colors ${className}`}
      title={isSpeaking ? 'Stop speaking' : 'Speak text (English Only)'}
    >
      {isSpeaking ? (
        <VolumeX className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </button>
  );
}
