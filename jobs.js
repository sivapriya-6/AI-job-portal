// Job data
const jobs = [
  {
    title: "AI Engineer",
    location: "Hyderabad",
    experience: "2+ years",
    description: "Build intelligent systems using NLP and ML models.",
    category: "Engineering"
  },
  {
    title: "UI/UX Designer",
    location: "Remote",
    experience: "1+ years",
    description: "Design intuitive interfaces for web and mobile platforms.",
    category: "Design"
  },
  {
    title: "Digital Marketing Executive",
    location: "Chennai",
    experience: "Fresher",
    description: "Manage campaigns and optimize SEO/SEM strategies.",
    category: "Marketing"
  },
  {
    title: "Backend Developer",
    location: "Bangalore",
    experience: "1+ years",
    description: "Develop scalable APIs and manage cloud infrastructure.",
    category: "Engineering"
  },
  {
    title: "Software Developer",
    location: "Pune",
    experience: "Fresher",
    description: "Develop and maintain web applications using JavaScript and React.",
    category: "Engineering"
  },
  {
    title: "Data Analyst",
    location: "Mumbai",
    experience: "1+ years",
    description: "Analyze datasets to uncover trends and support business decisions.",
    category: "Marketing"
  },
  {
    title: "DevOps Engineer",
    location: "Remote",
    experience: "Fresher",
    description: "Automate deployment pipelines and manage CI/CD workflows.",
    category: "Engineering"
  },
  {
    title: "Content Writer",
    location: "Kolkata",
    experience: "Fresher",
    description: "Create engaging content for blogs, websites, and social media.",
    category: "Marketing"
  },
  {
  title: "Frontend Developer",
  location: "Coimbatore",
  experience: "1+ years",
  description: "Build responsive web interfaces using HTML, CSS, and JavaScript.",
  category: "Engineering"
},
{
  title: "Machine Learning Engineer",
  location: "Delhi",
  experience: "2+ years",
  description: "Develop ML models for predictive analytics and recommendation systems.",
  category: "Engineering"
},
{
  title: "Graphic Designer",
  location: "Remote",
  experience: "1+ years",
  description: "Create visual assets for branding, social media, and marketing campaigns.",
  category: "Design"
},
{
  title: "Product Designer",
  location: "Bangalore",
  experience: "Fresher",
  description: "Design user flows, wireframes, and prototypes for digital products.",
  category: "Design"
},
{
  title: "Social Media Manager",
  location: "Chennai",
  experience: "1+ years",
  description: "Plan and execute social media strategies to grow brand presence.",
  category: "Marketing"
},
{
  title: "Performance Marketing Analyst",
  location: "Mumbai",
  experience: "Fresher",
  description: "Optimize paid campaigns across Google Ads and Meta platforms.",
  category: "Marketing"
},
{
  title: "Full Stack Developer",
  location: "Hyderabad",
  experience: "3+ years",
  description: "Work on both frontend and backend systems using MERN stack.",
  category: "Engineering"
},
{
  title: "UX Researcher",
  location: "Remote",
  experience: "1+ years",
  description: "Conduct user interviews and usability tests to inform design decisions.",
  category: "Design"
},
{
  title: "Email Marketing Specialist",
  location: "Pune",
  experience: "Fresher",
  description: "Create and manage email campaigns using Mailchimp and HubSpot.",
  category: "Marketing"
},
{
  title: "Cloud Architect",
  location: "Bangalore",
  experience: "Fresher",
  description: "Design scalable cloud infrastructure using AWS and Azure.",
  category: "Engineering"
}

];

// DOM elements
const jobContainer = document.querySelector(".jobs");
const searchInput = document.querySelector(".search-input");
const categoryLinks = document.querySelectorAll(".job-categories a");

// Render job cards
function renderJobs(filteredJobs) {
  jobContainer.innerHTML = `<h3>Available Positions</h3>`;
  if (filteredJobs.length === 0) {
    jobContainer.innerHTML += `<p>No jobs found matching your search.</p>`;
    return;
  }

  filteredJobs.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.className = "job-card";
    jobCard.innerHTML = `
      <h4>${job.title}</h4>
      <p>📍 ${job.location} | 🧠 ${job.experience} experience</p>
      <p>${job.description}</p>
      <a href="apply.html" class="apply-button">Apply Now</a>
    `;
    jobContainer.appendChild(jobCard);
  });
}

// Initial render
renderJobs(jobs);

// Search filter
searchInput.addEventListener("input", function () {
   console.log("Search input detected:", this.value); 
  const query = this.value.toLowerCase();
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(query) ||
    job.location.toLowerCase().includes(query)
  );
  renderJobs(filtered);
});

// Category filter
categoryLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Remove 'active' from all links
    categoryLinks.forEach(el => el.classList.remove("active"));

    // Add 'active' to the clicked link
    this.classList.add("active");

    const category = this.dataset.category;

    let filtered;
    if (category === "Remote") {
      filtered = jobs.filter(job => job.location.toLowerCase() === "remote");
    } else {
      filtered = jobs.filter(job => job.category === category);
    }

    renderJobs(filtered);
  });
});

// AI Recommendation
const net = new brain.NeuralNetwork();

net.train([
  { input: { react: 1 }, output: { Engineering: 1 } },
  { input: { javascript: 1 }, output: { Engineering: 1 } },
  { input: { seo: 1 }, output: { Marketing: 1 } },
  { input: { design: 1 }, output: { Design: 1 } },
  { input: { python: 1 }, output: { Engineering: 1 } },
  { input: { writing: 1 }, output: { Marketing: 1 } },
  { input: { figma: 1 }, output: { Design: 1 } },
  { input: { analytics: 1 }, output: { Marketing: 1 } },
  { input: { devops: 1 }, output: { Engineering: 1 } },
  { input: { branding: 1 }, output: { Marketing: 1 } },
  { input: { wireframes: 1 }, output: { Design: 1 } },
  { input: { cloud: 1 }, output: { Engineering: 1 } },
  { input: { content: 1 }, output: { Marketing: 1 } },
  { input: { css: 1 }, output: { Design: 1 } },
  { input: { nodejs: 1 }, output: { Engineering: 1 } },
  { input: { campaign: 1 }, output: { Marketing: 1 } },
  { input: { tensorflow: 1 }, output: { Engineering: 1 } },
  { input: { tensorflow: 1 }, output: { Engineering: 1 } },
  { input: { graphql: 1 }, output: { Engineering: 1 } },
  { input: { mysql: 1 }, output: { Engineering: 1 } },
  { input: { docker: 1 }, output: { Engineering: 1 } },
  { input: { kubernetes: 1 }, output: { Engineering: 1 } },
  { input: { ci_cd: 1 }, output: { Engineering: 1 } },
  { input: { copywriting: 1 }, output: { Marketing: 1 } },
  { input: { email_marketing: 1 }, output: { Marketing: 1 } },
  { input: { lead_generation: 1 }, output: { Marketing: 1 } },
  { input: { storytelling: 1 }, output: { Marketing: 1 } },
  { input: { influencer: 1 }, output: { Marketing: 1 } },
  { input: { figma: 1 }, output: { Design: 1 } },
  { input: { illustrator: 1 }, output: { Design: 1 } },
  { input: { prototyping: 1 }, output: { Design: 1 } },
  { input: { typography: 1 }, output: { Design: 1 } },
  { input: { ux_research: 1 }, output: { Design: 1 } },
  { input: { accessibility: 1 }, output: { Design: 1 } }


]);

function getRecommendation() {
  console.log("Suggest Jobs button clicked");

  const input = document.getElementById("userInput").value.toLowerCase().trim();
  if (!input) {
    document.getElementById("aiResult").textContent = "⚠️ Please enter a skill or interest.";
    return;
  }

  const result = net.run({ [input]: 1 });
  if (!result || Object.keys(result).length === 0) {
    document.getElementById("aiResult").textContent = "⚠️ No matching category found.";
    return;
  }

  const category = Object.keys(result)[0];
  document.getElementById("aiResult").textContent = `🔍 Recommended Category: ${category}`;

  const filtered = jobs.filter(job => job.category === category);
  renderJobs(filtered);
}

