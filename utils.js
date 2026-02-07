export const buildMarkovChain = (words) => {
  const chain = new Map();

  for (let i = 0; i < words.length - 1; i++) {
    const word = words[i];
    const next = words[i + 1];

    if (!chain.has(word)) {
      chain.set(word, new Map());
    }

    const nextMap = chain.get(word);
    nextMap.set(next, (nextMap.get(next) || 0) + 1);
  }

  return chain;
};

export const generate = (chain, startWord, length = 20) => {
  let word = startWord;
  const output = [word];

  for (let i = 0; i < length; i++) {
    const nextMap = chain.get(word);
    if (!nextMap) break;

    word = weightedRandom(nextMap);
    output.push(word);
  }

  return output.join(" ");
};


const weightedRandom = (freqMap) => {
  let total = 0;

  for (const count of freqMap.values()) {
    total += count;
  }

  let r = Math.random() * total;

  for (const [word, count] of freqMap.entries()) {
    if (r < count) return word;
    r -= count;
  }
};
