'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Keep a module-level reference so Chromium/Safari GC does not collect the active utterance before onend fires.
let activeUtterance: SpeechSynthesisUtterance | null = null;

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
    const exactUS = englishVoices.filter((v) => v.lang === 'en-US');
    const candidates = exactUS.length ? exactUS : englishVoices;

    const byName = candidates.find((v) => maleHints.some((hint) => v.name.toLowerCase().includes(hint)));
    return byName ?? candidates[0];
  } catch (error) {
    console.error('Error picking voice:', error);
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
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    const voices = synth.getVoices();
    if (!Array.isArray(voices)) {
      console.log('❌ STRICT TTS: getVoices did not return an array');
      return false;
    }

    const englishVoices = voices.filter(
      (voice) => voice.lang && typeof voice.lang === 'string' && voice.lang.toLowerCase().startsWith('en'),
    );

    // STRICT: When the browser has loaded voices and none are English, NEVER speak (prevents Russian/foreign voice fallback)
    if (voices.length > 0 && englishVoices.length === 0) {
      console.log('❌ STRICT TTS: No English voices available - speech aborted');
      return false;
    }

    const preferredVoice = englishVoices.length > 0 ? pickPreferredEnglishVoice(englishVoices) : null;
    const fallbackLocalVoice =
      englishVoices.find((v) => v.localService && v !== preferredVoice) ??
      englishVoices.find((v) => v !== preferredVoice) ??
      null;

    const wasSpeaking = synth.speaking || synth.pending;
    if (wasSpeaking) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    const runUtterance = (voice: SpeechSynthesisVoice | null, allowFallbackRetry: boolean) => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        activeUtterance = utterance;
        if (voice) {
          utterance.voice = voice;
          utterance.lang = voice.lang || 'en-US';
        } else {
          utterance.lang = 'en-US';
        }
        utterance.rate = 0.8;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => {
          callbacks?.onStart?.();
        };
        utterance.onend = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          callbacks?.onEnd?.();
        };
        utterance.onerror = (event) => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (allowFallbackRetry && fallbackLocalVoice && voice !== fallbackLocalVoice) {
            runUtterance(fallbackLocalVoice, false);
            return;
          }
          console.warn('StrictEnglishTTS utterance error:', event);
          callbacks?.onError?.(event);
        };

        if (synth.paused) {
          synth.resume();
        }
        synth.speak(utterance);
      } catch (error) {
        console.error('❌ Error creating utterance:', error);
        callbacks?.onError?.(error);
      }
    };

    if (wasSpeaking) {
      setTimeout(() => runUtterance(preferredVoice, true), 50);
    } else {
      runUtterance(preferredVoice, true);
    }

    return true;
  } catch (error) {
    console.error('❌ StrictEnglishTTS error:', error);
    return false;
  }
}

export interface StrictEnglishTTSProps {
  text: string;
  className?: string;
  autoPlay?: boolean;
}

export function StrictEnglishTTS({ text, className = '', autoPlay = false }: StrictEnglishTTSProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const hasAutoPlayedRef = useRef<string | null>(null);

  // Load voices on mount
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      try {
        const voices = window.speechSynthesis.getVoices();

        if (voices.length === 0) {
          setVoicesLoaded(false);
          return false;
        }

        const englishVoices = voices.filter(
          (voice) => voice.lang && voice.lang.toLowerCase().startsWith('en'),
        );

        if (englishVoices.length === 0) {
          console.log('❌ NO ENGLISH VOICES - TTS DISABLED');
          setIsSupported(false);
        } else {
          setIsSupported(true);
        }

        setVoicesLoaded(true);
        return true;
      } catch (error) {
        console.error('❌ Error loading voices:', error);
        setIsSupported(false);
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
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsSupported(false);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const englishVoices = voices.filter(
        (voice) => voice.lang && voice.lang.toLowerCase().startsWith('en'),
      );
      if (englishVoices.length === 0) {
        setIsSupported(false);
        return;
      }
      setVoicesLoaded(true);
      setIsSupported(true);
    }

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
    if (autoPlay && isSupported && voicesLoaded && hasAutoPlayedRef.current !== text) {
      hasAutoPlayedRef.current = text;
      speak();
    }
  }, [autoPlay, isSupported, speak, text, voicesLoaded]);

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  if (!isSupported) {
    return (
      <div className={`flex items-center text-zinc-500 ${className}`} title="English TTS not available">
        <VolumeX className="w-4 h-4" />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={isSpeaking ? stopSpeaking : speak}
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
