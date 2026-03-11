function extractPhone(text) {

  const phoneRegex = /(\+?\d{1,3}[\s-]?)?\d{10}/;

  const match = text.match(phoneRegex);

  return match ? match[0] : null;
}

module.exports = extractPhone;