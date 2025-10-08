import jaconv from 'jaconv';

/**
 * Normalize text by removing punctuation and spaces
 */
const normalizeText = (text) => {
  if (!text) return '';
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s\u3000]/g, '') // remove space (half/full width)
    .replace(/[。、！？「」『』（）［］｛｝【】〈〉《》・‥…‧,;:!?()[\]{}'"？]/g, ''); // punctuation
};

/**
 * Convert kana/romaji to Hiragana
 */
const toHiraganaFull = (text) => {
  if (!text) return '';
  return jaconv.toHiragana(text);
};

/**
 * Detect if text contains romaji (a-z)
 */
const hasRomaji = (text) => /[a-zA-Z]/.test(text);

/**
 * Detect if text contains Japanese characters (kana or kanji)
 */
const hasJapanese = (text) => /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]/.test(text);

/**
 * Simple similarity calculation (character match ratio)
 */
const calculateSimilarity = (t1, t2) => {
  if (t1 === t2) return 1;
  const max = Math.max(t1.length, t2.length);
  if (!max) return 1;
  let matches = 0;
  for (let i = 0; i < Math.min(t1.length, t2.length); i++) {
    if (t1[i] === t2[i]) matches++;
  }
  return matches / max;
};

/**
 * Main comparison function
 * @param {string} userAnswer
 * @param {object} sentence - { japaneseText, hiraganaText, romajiText }
 */
export const compareAnswers = (
  userAnswer,
  sentence,
  { mode = 'kana-only', similarityThreshold = 0.8 } = {}
) => {
  const { japaneseText, hiraganaText, romajiText } = sentence;

  if (!userAnswer?.trim()) {
    return {
      isCorrect: false,
      score: 0,
      similarity: 0,
      reason: 'Empty',
      feedback: 'Please provide an answer'
    };
  }

  // KANA ONLY
  if (mode === 'kana-only') {
    if (hasRomaji(userAnswer)) {
      return { isCorrect: false, score: 0, similarity: 0, reason: 'Romaji not allowed', feedback: 'Use kana only.' };
    }
    if (/[\u4e00-\u9faf]/.test(userAnswer)) {
      return { isCorrect: false, score: 0, similarity: 0, reason: 'Kanji not allowed', feedback: 'Use kana only.' };
    }

    const userNorm = normalizeText(toHiraganaFull(userAnswer));
    const correctNorm = normalizeText(hiraganaText); // use hiragana from JSON

    if (userNorm === correctNorm) {
      return { isCorrect: true, score: 100, similarity: 1, reason: 'Exact kana match', feedback: 'Perfect!' };
    }
    const sim = calculateSimilarity(userNorm, correctNorm);
    return { isCorrect: sim >= similarityThreshold, score: Math.round(sim * 100), similarity: sim, reason: 'Kana Only', feedback: sim >= 0.8 ? 'Good!' : 'Try again.' };
  }

  // KANJI
  if (mode === 'kanji') {
    const userNorm = normalizeText(userAnswer);
    const correctNorm = normalizeText(japaneseText);

    console.log('userNorm', userNorm);
    console.log('correctNorm', correctNorm);

    if (userNorm === correctNorm) {
      return { isCorrect: true, score: 100, similarity: 1, reason: 'Exact kanji match', feedback: 'Perfect!' };
    }
    const sim = calculateSimilarity(userNorm, correctNorm);
    return { isCorrect: sim >= similarityThreshold, score: Math.round(sim * 100), similarity: sim, reason: 'Kanji', feedback: sim >= 0.8 ? 'Close!' : 'Check kanji.' };
  }

  // ROMAJI
  if (mode === 'romaji') {
    if (hasJapanese(userAnswer)) {
      return { isCorrect: false, score: 0, similarity: 0, reason: 'Japanese not allowed', feedback: 'Answer in romaji only.' };
    }

    const userRoma = normalizeText(userAnswer.replace(/-/g, 'ー'));
    const correctRoma = normalizeText(romajiText);

    if (userRoma === correctRoma) {
      return { isCorrect: true, score: 100, similarity: 1, reason: 'Exact romaji match', feedback: 'Perfect!' };
    }
    const sim = calculateSimilarity(userRoma, correctRoma);
    return { isCorrect: sim >= similarityThreshold, score: Math.round(sim * 100), similarity: sim, reason: 'Romaji', feedback: sim >= 0.8 ? 'Close!' : 'Check spelling.' };
  }

  return { isCorrect: false, score: 0, similarity: 0, reason: 'Invalid mode', feedback: 'Invalid comparison mode.' };
};

const answerComparison = { compareAnswers };
export default answerComparison;
