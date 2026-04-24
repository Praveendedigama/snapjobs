import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Skills taxonomy (~100 skills)
  const skillCategories: Record<string, string[]> = {
    "Programming Languages": ["JavaScript", "TypeScript", "Python", "Java", "C#", "PHP", "Ruby", "Go", "Rust", "Swift", "Kotlin", "C++", "Dart"],
    "Frontend": ["React", "Next.js", "Angular", "Vue.js", "HTML/CSS", "Tailwind CSS", "SASS", "jQuery", "Svelte"],
    "Backend": ["Node.js", "Express.js", "NestJS", "Django", "Flask", "Spring Boot", "Laravel", "Ruby on Rails", "ASP.NET"],
    "Mobile": ["React Native", "Flutter", "iOS Development", "Android Development", "Xamarin"],
    "Database": ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Elasticsearch", "DynamoDB", "SQLite"],
    "Cloud & DevOps": ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux", "Nginx"],
    "AI & Data": ["Machine Learning", "Deep Learning", "NLP", "Data Analysis", "TensorFlow", "PyTorch", "Pandas", "SQL"],
    "Design": ["UI/UX Design", "Figma", "Adobe XD", "Photoshop", "Illustrator", "Graphic Design"],
    "Business": ["Project Management", "Agile/Scrum", "Product Management", "Business Analysis", "Marketing", "SEO", "Content Writing"],
    "Soft Skills": ["Leadership", "Communication", "Problem Solving", "Teamwork", "Time Management", "Critical Thinking"],
  };

  for (const [category, skills] of Object.entries(skillCategories)) {
    for (const name of skills) {
      await prisma.skill.upsert({
        where: { name },
        update: {},
        create: { name, category },
      });
    }
  }
  console.log("  ✅ Skills seeded");

  // Job categories
  const categories = [
    { name: "Software Engineering", slug: "software-engineering" },
    { name: "Web Development", slug: "web-development" },
    { name: "Mobile Development", slug: "mobile-development" },
    { name: "Data Science", slug: "data-science" },
    { name: "DevOps", slug: "devops" },
    { name: "UI/UX Design", slug: "ui-ux-design" },
    { name: "Product Management", slug: "product-management" },
    { name: "Marketing", slug: "marketing" },
    { name: "Sales", slug: "sales" },
    { name: "Customer Support", slug: "customer-support" },
    { name: "Finance", slug: "finance" },
    { name: "Human Resources", slug: "human-resources" },
    { name: "Operations", slug: "operations" },
    { name: "Content Writing", slug: "content-writing" },
    { name: "Quality Assurance", slug: "quality-assurance" },
  ];

  for (const cat of categories) {
    await prisma.jobCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log("  ✅ Job categories seeded");

  // Admin user
  await prisma.user.upsert({
    where: { email: "admin@snap.lk" },
    update: {},
    create: {
      firebaseUid: "admin-firebase-uid-placeholder",
      email: "admin@snap.lk",
      role: "ADMIN",
      status: "ACTIVE",
      adminProfile: { create: {} },
    },
  });
  console.log("  ✅ Admin user seeded");

  // Demo company
  const company = await prisma.company.upsert({
    where: { slug: "snap-technologies" },
    update: {},
    create: {
      name: "Snap Technologies",
      slug: "snap-technologies",
      industry: "Technology",
      companySize: "MEDIUM",
      website: "https://snap.lk",
      locationDistrict: "Colombo",
      isVerified: true,
    },
  });

  const company2 = await prisma.company.upsert({
    where: { slug: "ceylon-bank" },
    update: {},
    create: {
      name: "Ceylon National Bank",
      slug: "ceylon-bank",
      industry: "Banking & Finance",
      companySize: "ENTERPRISE",
      locationDistrict: "Colombo",
      isVerified: true,
    },
  });

  const company3 = await prisma.company.upsert({
    where: { slug: "island-startups" },
    update: {},
    create: {
      name: "Island Startups",
      slug: "island-startups",
      industry: "Technology",
      companySize: "STARTUP",
      locationDistrict: "Gampaha",
    },
  });
  console.log("  ✅ Companies seeded");

  // Demo recruiter
  const recruiterUser = await prisma.user.upsert({
    where: { email: "rohan@snap.lk" },
    update: {},
    create: {
      firebaseUid: "recruiter-firebase-uid-placeholder",
      email: "rohan@snap.lk",
      role: "RECRUITER",
      status: "ACTIVE",
      recruiter: {
        create: {
          displayName: "Rohan Fernando",
          companyId: company.id,
          role: "OWNER",
          mockCreditBalance: 20,
        },
      },
    },
  });
  console.log("  ✅ Demo recruiter seeded");

  // Demo seeker
  const seekerUser = await prisma.user.upsert({
    where: { email: "amaya@gmail.com" },
    update: {},
    create: {
      firebaseUid: "seeker-firebase-uid-placeholder",
      email: "amaya@gmail.com",
      role: "SEEKER",
      status: "ACTIVE",
      seeker: {
        create: {
          displayName: "Amaya Perera",
          locationDistrict: "Colombo",
          headline: "Fresh CS Graduate | Full-Stack Developer",
          bio: "Recent graduate from University of Moratuwa with a passion for web development and AI.",
          yearsExperience: 0.5,
          salaryMin: 80000,
          salaryMax: 150000,
          freeApplicationsResetAt: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1),
        },
      },
    },
  });
  console.log("  ✅ Demo seeker seeded");

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
