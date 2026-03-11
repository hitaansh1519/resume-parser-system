function extractName(text) {

  const lines = text.split("\n");

  for (let line of lines) {

    const clean = line.trim();

    // skip empty lines
    if (clean.length === 0) continue;

    // candidate name usually short and letters only
    if (clean.length > 2 && clean.length < 40) {
      return clean;
    }

  }

  return "Unknown Candidate";
}

module.exports = extractName;