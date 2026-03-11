const skills = [
  "javascript",
  "node",
  "react",
  "angular",
  "java",
  "spring boot",
  "python",
  "docker",
  "kubernetes",
  "mysql",
  "mongodb",
  "sql",
  "aws",
  "kafka"
];

function extractSkillsFromJD(text) {

  const lowerText = text.toLowerCase();

  const foundSkills = [];

  skills.forEach(skill => {

    if (lowerText.includes(skill)) {
      foundSkills.push(skill);
    }

  });

  return foundSkills;
}

module.exports = { extractSkillsFromJD };