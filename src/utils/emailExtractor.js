function extractEmail(text) {

  const emailRegex = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;

  const match = text.match(emailRegex);

  return match ? match[0] : null;
}

module.exports = extractEmail;