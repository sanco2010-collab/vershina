/** Озвучка английского текста встроенным голосом системы (без интернета на Windows/Mac). */
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export function speakEn(text: string, rate = 0.9) {
  if (!canSpeak()) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = rate
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel()
}
