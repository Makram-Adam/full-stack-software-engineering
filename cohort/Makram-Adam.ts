interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
  }
  
  const member: CohortMember = {
    name: "Makram Adam",
    location: "Kakuma, Kenya",
    goals: [
      "Become a Full Stack Software Engineer",
      "Master the MERN stack",
      "Build useful software applications",
    ],
    githubUrl: "https://github.com/Makram-Adam",
  };
  
  function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
  }
  
  console.log(introduce(member));