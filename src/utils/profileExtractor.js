function extractProfiles(text) {

  const linkedin = text.match(/(https?:\/\/)?(www\.)?linkedin\.com\/[^\s]+/i);
  const github = text.match(/(https?:\/\/)?(www\.)?github\.com\/[^\s]+/i);
  const leetcode = text.match(/(https?:\/\/)?(www\.)?leetcode\.com\/[^\s]+/i);

  // portfolio = any other personal website
  const portfolio = text.match(/(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.(dev|io|me|com|app|site)\/?[^\s]*/i);

  return {
    linkedin: linkedin ? linkedin[0] : null,
    github: github ? github[0] : null,
    leetcode: leetcode ? leetcode[0] : null,
    portfolio: portfolio ? portfolio[0] : null
  };

}

module.exports = extractProfiles;