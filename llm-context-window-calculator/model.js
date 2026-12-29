// The mandatory prompt and reserved output must both fit before any optional text.
function allocate({
  windowSize = 4096,
  reply = 1024,
  history = 1400,
  passages = 5,
  passagesFirst = false,
} = {}) {
  if (
    ![windowSize, reply, history, passages].every(
      (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1000000,
    ) ||
    windowSize === 0 ||
    typeof passagesFirst !== "boolean"
  )
    throw new RangeError("Choose whole token counts and a positive window.");
  const prompt = 600;
  const size = 450;
  let free = windowSize - prompt - reply;
  if (free < 0) return { fits: false, shortfall: -free };
  let keptHistory = 0,
    keptPassages = 0;
  function addHistory() {
    keptHistory = Math.min(history, free);
    free -= keptHistory;
  }
  function addPassages() {
    keptPassages = Math.min(passages, Math.floor(free / size));
    free -= keptPassages * size;
  }
  if (passagesFirst) {
    addPassages();
    addHistory();
  } else {
    addHistory();
    addPassages();
  }
  return {
    fits: true,
    prompt,
    reply,
    keptHistory,
    keptPassages,
    passageTokens: keptPassages * size,
    free,
    used: windowSize - free,
  };
}
if (typeof module !== "undefined") module.exports = { allocate };
