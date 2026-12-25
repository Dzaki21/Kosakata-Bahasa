const AUDIO_STORAGE_KEY = 'kosakta_audio_enabled';

/**
 * Checks whether audio pronunciation is enabled (defaults to true).
 */
export function isAudioEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const stored = window.localStorage.getItem(AUDIO_STORAGE_KEY);
  return stored === null ? true : stored === 'true';
}

/**
 * Enables or disables audio pronunciation and persists the setting.
 */
export function setAudioEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(AUDIO_STORAGE_KEY, String(enabled));
  if (!enabled && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Plays German text pronunciation using browser's built-in Web Speech API.
 */
export function speakGerman(text: string): void {
  if (!isAudioEnabled()) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-DE';
  utterance.rate = 0.9; // Slightly slower for language learners

  // Try to pick a German voice if available
  const voices = window.speechSynthesis.getVoices();
  const germanVoice = voices.find(v => v.lang.startsWith('de'));
  if (germanVoice) {
    utterance.voice = germanVoice;
  }

  window.speechSynthesis.speak(utterance);
}

