const skillList = [
  "Microsoft 365",
  "Active Directory",
  "Entra ID",
  "Intune",
  "Exchange Online",
  "SharePoint",
  "Teams",
  "PowerShell",
  "Windows Server",
  "Networking",
  "Azure",
  "Cyber Security",
  "Jira",
  "Service Desk",
  "Troubleshooting",
  "Device Deployment",
  "MFA",
  "Defender",
  "OneDrive",
  "Remote Support",
  "User Support",
  "Ticketing"
];

const recommendedTitles = [
  "ICT Support Officer",
  "IT Support Engineer",
  "Technical Support Engineer",
  "Systems Administrator",
  "Microsoft 365 Administrator",
  "Cloud Support Associate",
  "Junior Cyber Security Analyst",
  "Service Desk Analyst"
];

function analyseApplication() {
  const resumeText = document.getElementById("resumeText").value.trim();
  const jobText = document.getElementById("jobText").value.trim();

  if (!resumeText || !jobText) {
    alert("Please paste both resume text and job description.");
    return;
  }

  const resumeLower = resumeText.toLowerCase();
  const jobLower = jobText.toLowerCase();

  const matchingSkills = [];
  const missingSkills = [];

  skillList.forEach(skill => {
    const skillLower = skill.toLowerCase();

    if (jobLower.includes(skillLower) && resumeLower.includes(skillLower)) {
      matchingSkills.push(skill);
    }

    if (jobLower.includes(skillLower) && !resumeLower.includes(skillLower)) {
      missingSkills.push(skill);
    }
  });

  const score = calculateScore(resumeLower, jobLower, matchingSkills, missingSkills);
  const statusData = getStatus(score);

  showResults(score, statusData, matchingSkills, missingSkills);
}

function calculateScore(resumeLower, jobLower, matchingSkills, missingSkills) {
  let score = 0;

  // Keyword match: 40 points
  const totalJobSkills = matchingSkills.length + missingSkills.length;
  if (totalJobSkills > 0) {
    score += Math.round((matchingSkills.length / totalJobSkills) * 40);
  }

  // Experience match: 25 points
  const experienceWords = [
    "experience",
    "support",
    "users",
    "sites",
    "tickets",
    "deployment",
    "troubleshooting",
    "administration",
    "managed",
    "resolved"
  ];

  let experienceCount = 0;

  experienceWords.forEach(word => {
    if (resumeLower.includes(word)) {
      experienceCount++;
    }
  });

  score += Math.min(25, experienceCount * 3);

  // Technical skills match: 20 points
  score += Math.min(20, matchingSkills.length * 3);

  // Soft skills match: 10 points
  const softSkills = [
    "communication",
    "customer service",
    "team",
    "stakeholder",
    "training",
    "documentation",
    "problem solving"
  ];

  let softSkillCount = 0;

  softSkills.forEach(skill => {
    if (resumeLower.includes(skill)) {
      softSkillCount++;
    }
  });

  score += Math.min(10, softSkillCount * 2);

  // Location / work rights match: 5 points
  const locationWords = [
    "australia",
    "australian",
    "queensland",
    "brisbane",
    "gold coast",
    "work rights",
    "full working rights"
  ];

  let locationMatched = locationWords.some(word => resumeLower.includes(word));

  if (locationMatched) {
    score += 5;
  }

  if (score > 100) {
    score = 100;
  }

  return score;
}

function getStatus(score) {
  if (score >= 80) {
    return {
      text: "Strong Application",
      className: "status-strong"
    };
  } else if (score >= 60) {
    return {
      text: "Moderate Application",
      className: "status-moderate"
    };
  } else {
    return {
      text: "Weak Application",
      className: "status-weak"
    };
  }
}

function showResults(score, statusData, matchingSkills, missingSkills) {
  const resultBox = document.getElementById("resultBox");
  const scoreValue = document.getElementById("scoreValue");
  const statusBadge = document.getElementById("statusBadge");
  const matchingSkillsBox = document.getElementById("matchingSkills");
  const missingSkillsBox = document.getElementById("missingSkills");
  const resumeWeakness = document.getElementById("resumeWeakness");
  const jobTitles = document.getElementById("jobTitles");
  const improvementPlan = document.getElementById("improvementPlan");
  const finalReport = document.getElementById("finalReport");

  resultBox.classList.remove("hidden");

  scoreValue.textContent = `${score}/100`;

  statusBadge.textContent = statusData.text;
  statusBadge.className = "";
  statusBadge.classList.add(statusData.className);

  matchingSkillsBox.innerHTML = "";
  missingSkillsBox.innerHTML = "";
  jobTitles.innerHTML = "";
  improvementPlan.innerHTML = "";

  if (matchingSkills.length > 0) {
    matchingSkills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      matchingSkillsBox.appendChild(li);
    });
  } else {
    matchingSkillsBox.innerHTML = "<li>No strong matching skills found yet.</li>";
  }

  if (missingSkills.length > 0) {
    missingSkills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      missingSkillsBox.appendChild(li);
    });
  } else {
    missingSkillsBox.innerHTML = "<li>No major missing skills found.</li>";
  }

  resumeWeakness.textContent =
    "Your resume should include more measurable achievements, stronger technical keywords, and clearer examples of Australian IT support experience. Add details such as users supported, sites supported, ticket volume, device deployment, Microsoft 365, Intune, Entra ID, Exchange Online, and Jira experience.";

  recommendedTitles.forEach(title => {
    const li = document.createElement("li");
    li.textContent = title;
    jobTitles.appendChild(li);
  });

  const steps = [
    "Add missing technical skills from the job description where you genuinely have experience.",
    "Add measurable achievements such as 2,200+ users supported, 20+ sites, 100+ tickets per week, and 500+ devices deployed.",
    "Improve your resume summary to match the target job title and include Microsoft 365, Intune, Entra ID, Exchange Online, Jira, and troubleshooting keywords."
  ];

  steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    improvementPlan.appendChild(li);
  });

  finalReport.textContent =
    `Your application score is ${score}/100, which is considered a ${statusData.text}. ` +
    `You have ${matchingSkills.length} strong matching skills and ${missingSkills.length} missing skills. ` +
    `To improve your application, focus on adding job-specific keywords, measurable achievements, and stronger Microsoft 365, Intune, Entra ID, Exchange Online, Jira, troubleshooting, and user support examples.`;
}

function copyReport() {
  const resultBox = document.getElementById("resultBox");

  if (resultBox.classList.contains("hidden")) {
    alert("Please analyse the application first.");
    return;
  }

  const report = resultBox.innerText;
  navigator.clipboard.writeText(report);
  alert("Report copied successfully!");
}

function resetForm() {
  document.getElementById("resumeText").value = "";
  document.getElementById("jobText").value = "";
  document.getElementById("resultBox").classList.add("hidden");
}