const config = {
  title: "Your Name | Software Engineer",
  description: {
    long: "Explore the portfolio of a passionate Software Engineer with hands-on experience in designing, building, and shipping scalable web applications. Skilled in full-stack development, cloud infrastructure, and automating workflows with a strong analytical mindset, effective communication, and a team-oriented approach to delivering results.",
    short:
      "Discover the portfolio of a Software Engineer solving real life problems with clean, scalable, and maintainable code.",
  },
  keywords: [
    "Software Engineer",
    "Developer",
    "Full Stack",
    "portfolio",
    "web development",
    "interactive websites",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "DevOps",
    "Cloud",
    "AWS",
    "Docker",
  ],
  author: "Your Name",
  email: "your.email@example.com",
  site: "https://your-site.com",

  get ogImg() {
    return this.site + "/look/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/",
    linkedin: "https://www.linkedin.com/in/your-profile/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    github: "https://github.com/your-username/",
  },
};
export { config };