function calculateMatchingScore(jdSkills, resumeSkills) {

  let matched = 0;

  const analysis = jdSkills.map(skill => {

    const present = resumeSkills.includes(skill);

    if (present) matched++;

    return {
      skill,
      presentInResume: present
    };

  });

  const score = (matched / jdSkills.length) * 100;

  return {
    skillsAnalysis: analysis,
    matchingScore: score
  };
}

module.exports = { calculateMatchingScore };