// JSON data for achievements
const achievements = [
  {
    id: 20,
    title: "GSSoC'26 Certificate of Participation",
    platform: "GirlScript",
    description:
      "Participated and open-source contribution to GirlScript Summer of Code 2026, hosted by GirlScript Foundation.",
    year: "2026",
    image: ["/certificates/cert20.jpg"],
    verifyUrl: ""
  },
  {
    id: 19,
    title: "GfG 160 - 160 Days of Problem Solving",
    platform: "GeeksforGeeks",
    description:
      "Successfully completed the 160 Days of Problem Solving challenge on GeeksforGeeks.",
    year: "2026",
    image: ["/certificates/cert19.jpg"],
    verifyUrl: "https://www.geeksforgeeks.org/certificate/4d8535105fec2d5c7faa011944b7d634?utm_source=socials&utm_medium=cc_link"
  },
  {
    id: 18,
    title: "Web Development Internship",
    platform: "Zidio Development",
    description:
      "Successfully completed the Web Development Internship at Zidio Development, and  successfully acquired valuable knowledge and practical skills relevant to the program objectives, built the production grade application with AI features and deployed the project.",
    year: "2026",
    image: ["/certificates/cert18_1.jpg", "/certificates/cert18_2.jpg", "/certificates/cert18_3.jpg"],
    verifyUrl: "https://zidio.in/verify/ZID-V-2F9966E6B82D"
  },
  {
    id: 17,
    title: "MERN Stack Developer Internship",
    platform: "Codec Technologies",
    description:
      "Successfully completed the MERN Stack Development Training Program at Codec Technologies, and  successfully acquired valuable knowledge and practical skills relevant to the program objectives.",
    year: "2026",
    image: ["/certificates/cert17_1.jpeg", "/certificates/cert17_2.jpeg", "/certificates/cert17_3.jpeg"],
    verifyUrl: "https://codectechnologies.in/verification/"
  },
  {
    id: 16,
    title: "Full Stack Development Internship",
    platform: "CodeAlpha",
    description:
      "Successfully completed the Full Stack Development Internship at CodeAlpha.",
    year: "2026",
    image: ["/certificates/cert16_1.jpeg", "/certificates/cert16_2.jpeg", "/certificates/cert16_3.jpeg"],
    verifyUrl: "https://www.codealpha.tech/#/verification?id=CA%2FDF1%2F197033"
  },
  {
    id: 15,
    title: "SEO with AI",
    platform: "sololearn",
    description: "Successfully completed the course by demonstrating theoretical and practical understanding of SEO with AI concepts on Sololearn.",
    year: "2026",
    image: ["/certificates/cert15.jpg"],
    verifyUrl: "https://www.sololearn.com/certificates/CC-KTSWB7F3"
  },
  {
    id: 14,
    title: "Craftathon 2026",
    platform: "Hackathon",
    description: "Successfully participated in Craftathon 2026, the 36-hour National Hackathon organised by Gandhinagar University.",
    year: "2026",
    image: ["/certificates/cert14.png"],
    verifyUrl: ""
  },
  {
    id: 13,
    title: "C++ Intermediate Certificate",
    platform: "sololearn",
    description: "Successfully completed the course by demonstrating theoretical and practical understanding of C++ Intermediate concepts on Sololearn.",
    year: "2026",
    image: ["/certificates/cert13.jpg"],
    verifyUrl: "https://www.sololearn.com/certificates/CC-NLRFUEVX"
  },
  {
    id: 12,
    title: "VibeCriminals Hackathon Certificate",
    platform: "Hackathon",
    description: "Recognized with a Certificate of Participation for representing Team Twin Dragons in the VibeCriminals Hackathon, where we secured a Top 7 finish and earned the Consolation Prize.",
    year: "2026",
    image: ["/certificates/cert12.jpeg"],
    verifyUrl: ""
  },
  {
    id: 11,
    title: "Node.js (Intermediate) Certificate",
    platform: "HackerRank",
    description: "Certificate of Accomplishment for passing Node.js Intermediate Certification test.",
    year: "2026",
    image: ["/certificates/cert11.jpeg"],
    verifyUrl: "https://www.hackerrank.com/certificates/c463925a63ff"
  },
  {
    id: 10,
    title: "Gen AI Launchpad Certificate",
    platform: "Innomatics Research Labs",
    description: "Successfully participated in the Two Days Workshop by Innomatics Research Labs.",
    year: "2026",
    image: ["/certificates/cert10.jpeg"],
    verifyUrl: ""
  },
  {
    id: 9,
    title: "SQL (Basic) Certificate",
    platform: "HackerRank",
    description: "Successfully passed the HackerRank skill certification test.",
    year: "2026",
    image: ["/certificates/cert9.jpeg"],
    verifyUrl: "https://www.hackerrank.com/certificates/1e10106502b0"
  },
  {
    id: 8,
    title: "DSA with C++",
    platform: "ChaiCode",
    description: "Excellence Certificate for mastering DSA with C++ course from ChaiCode platform.",
    year: "2026",
    image: ["/certificates/cert8.jpeg"],
    verifyUrl: "https://courses.chaicode.com/learn/certificate/11786731-230407"
  },
  {
    id: 7,
    title: "Figma UI/UX Certificate",
    platform: "Udemy",
    description: "Completed UI/UX Designing course using Figma at Udemy.",
    year: "2026",
    image: ["/certificates/cert7.jpeg"],
    verifyUrl: "https://www.udemy.com/certificate/UC-46cb0def-5b95-47be-9269-b8647293db09/"
  },
  {
    id: 6,
    title: "C++ CodVeda Internship",
    platform: "CodVeda",
    description: "Successfully completed the C++ internship program at CodVeda gaining practical coding hands-on experience.",
    year: "2026",
    image: ["/certificates/cert6_1.jpeg", "/certificates/cert6_2.jpeg"],
    verifyUrl: ""
  },
  {
    id: 5,
    title: "Web Developer Internship",
    platform: "EduSkills",
    description: "Successfully completed Web Development internship program at EduSkills knowing the real-world application.",
    year: "2025",
    image: ["/certificates/cert5.jpeg"],
    verifyUrl: "https://aictecert.eduskillsfoundation.org/pages/home/verify.php?cert=f225da8b7ab644a26f9f23d33495d8b0"
  },
  
  {
    id: 4,
    title: "Power BI Certificate",
    platform: "Rai University",
    description: "Successfully completed the Data Analytics using Power Bi course organized by Rai University.",
    year: "2025",
    image: ["/certificates/cert4.jpeg"],
    verifyUrl: ""
  },
  {
    id: 3,
    title: "Generative AI Certificate",
    platform: "SheKunj",
    description: "Successfully completed the Generative AI Course from SheKunj.",
    year: "2025",
    image: ["/certificates/cert3.jpeg"],
    verifyUrl: "https://www.shekunj.com/certificate-detail/14132"
  },
  {
    id: 2,
    title: "Kali Linux Basics Certificate",
    platform: "SimpliLearn",
    description: "Certificate for completing Kali Linux Basics course from SimpliLearn SkillUp.",
    year: "2025",
    image: ["/certificates/cert2.jpeg"],
    verifyUrl: "https://simpli-web.app.link/e/k3pxOFDAB2b"
  },
  {
    id: 1,
    title: "Effective Communication Certificate",
    platform: "Skill India",
    description: "Certificate of Participation in Effective Communication course offered by NSDC through Skill India Digital.",
    year: "2023",
    image: ["/certificates/cert1.jpeg"],
    verifyUrl: "https://courses.skillindiadigital.gov.in/api/custom_api/view_certificate/705deb3d412745c3b4d3ac2aacb54959"
  },
];

export default achievements;