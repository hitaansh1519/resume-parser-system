function extractSalary(text) {

  const salaryRegex = /\$?\d+(,\d+)?(\s?-\s?\$?\d+(,\d+)?)?/;

  const match = text.match(salaryRegex);

  if (match) {
    return match[0];
  }

  return null;
}

module.exports = extractSalary;