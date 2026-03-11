const { extractTextFromResume } = require("../services/resumeParser");
const extractSkills = require("../utils/skillExtractor");
const extractExperience = require("../utils/experienceExtractor");
const { extractSkillsFromJD } = require("../services/jobParser");
const extractEducation = require("../utils/educationExtractor");
const { calculateMatchingScore } = require("../services/matchingService");
const extractName = require("../utils/nameExtractor");
const extractProfiles = require("../utils/profileExtractor");
const extractEmail = require("../utils/emailExtractor");
const extractPhone = require("../utils/phoneExtractor");

const parseResume = async (req, res) => {

  try {

    if (!req.file) {
      return res.status(400).json({
        message: "No resume uploaded"
      });
    }

    const filePath = req.file.path;

    const resumeText = await extractTextFromResume(filePath);

    const resumeSkills = extractSkills(resumeText);

    const experience = extractExperience(resumeText);

    const candidateName = extractName(resumeText);

    const education = extractEducation(resumeText);

    const profiles = extractProfiles(resumeText);

    const email = extractEmail(resumeText);

    const phone = extractPhone(resumeText);

    const jobs = [
      {
        id: "JD001",
        role: "Backend Developer",
        description: "Java Spring Boot MySQL Docker Kafka",
        salary: "120000"
      },
      {
        id: "JD002",
        role: "Frontend Developer",
        description: "React Javascript CSS HTML",
        salary: "100000"
      }
    ];

    const matchingJobs = [];

    jobs.forEach(job => {

      const jdSkills = extractSkillsFromJD(job.description);

      const match = calculateMatchingScore(jdSkills, resumeSkills);

      matchingJobs.push({
        jobId: job.id,
        role: job.role,
        salary: job.salary,
        skillsAnalysis: match.skillsAnalysis,
        matchingScore: match.matchingScore
      });

    });

    res.json({
      name: candidateName,
      email: email,
      phone: phone,
      yearOfExperience: experience,
      education: education,
      resumeSkills: resumeSkills,
      resumeText: resumeText.substring(0, 500), 
      matchingJobs: matchingJobs,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = { parseResume };