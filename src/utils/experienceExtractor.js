function extractExperience(text) {

  // match years
  const yearRegex = /(\d+(\.\d+)?)\s*(year|years|yr|yrs)/i;

  // match months
  const monthRegex = /(\d+)\s*(month|months|mo)/i;

  const yearMatch = text.match(yearRegex);
  const monthMatch = text.match(monthRegex);

  let months = 0;

  if (yearMatch) {
    const years = parseFloat(yearMatch[1]);
    months += Math.round(years * 12);
  }

  if (monthMatch) {
    months += parseInt(monthMatch[1]);
  }

  return months;
}

module.exports = extractExperience;