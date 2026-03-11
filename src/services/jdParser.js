const skills = require("../data/skillsDatabase");

const extractSkillsFromJD = (jdText) => {

  const jdSkills = [];

  const lower = jdText.toLowerCase();

  skills.forEach(skill => {

    if (lower.includes(skill)) {
      jdSkills.push(skill);
    }

  });

  return jdSkills;

};

module.exports = { extractSkillsFromJD };