function extractEducation(text) {

  const degreePatterns = [
    /bachelor/i,
    /b\.?\s?tech/i,
    /b\.?\s?e/i,
    /master/i,
    /m\.?\s?tech/i,
    /bsc/i,
    /msc/i,
    /phd/i
  ];

  const lines = text.split("\n");

  const education = [];

  for (let line of lines) {

    let clean = line.trim();

    if (!clean) continue;

    // ignore long descriptive lines
    if (clean.length > 80) continue;

    // fix missing spaces from PDF parsing
    clean = clean.replace(/([a-z])([A-Z])/g, "$1 $2");

    for (let pattern of degreePatterns) {
      if (pattern.test(clean)) {
        education.push(clean);
        break;
      }
    }
  }

  return [...new Set(education)];
}

module.exports = extractEducation;