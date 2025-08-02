/**
 * Service responsible for providing resume data
 * Follows Single Responsibility Principle - only handles resume data
 */
class ResumeService {
  constructor() {
    this.resumeData = this.getResumeData();
  }

  /**
   * Get resume data (pre-parsed)
   * @returns {Object} Resume data
   */
  getResumeData() {
    return {
      personalInfo: {
        name: "Tom De Luna Deocales",
        email: "deocales8@gmail.com",
        phone: "+639456623468",
        location: "Blk. 55 Lt. 10, Laguna Buenavista Executive Homes, Brgy. Barandal, Calamba City, Laguna, 4027",
        linkedin: "linkedin.com/in/tomdeocales"
      },
      experience: [
        {
          title: "Internship - Backend Development",
          company: "Dewaste Solutions: Dewaste Materials Recovery",
          duration: "February 2025 - May 2025",
          description: "Design and implement RESTful API endpoints using TypeScript, Node.js and Express. Build and optimize backend services and APIs. Utilize ORM for efficient database management. Create SQL queries to interact with PostgreSQL in alignment with the database schema. Collaborate with team leader, designers, and frontend developers to align project requirements. Implement MVC pattern, and SOLID principles in programming."
        }
      ],
      education: [
        {
          degree: "Bachelor of Science in Information Technology",
          institution: "Laguna State Polytechnic University - Los Baños Campus",
          year: "October 2021 - June 2025",
          specialization: "Web and Mobile Application Development"
        },
        {
          degree: "Senior Highschool",
          institution: "Laguna College of Business and Arts",
          year: "June 2019 - July 2021"
        },
        {
          degree: "Junior Highschool",
          institution: "Asian Computer College",
          year: "June 2015 - March 2019"
        }
      ],
      skills: [
        "JavaScript", "TypeScript", "C++", "PHP", "MySQL", "PostgreSQL", "Firebase RTDB",
        "VS Code", "Arduino IDE", "Figma", "Photoshop", "Node.js", "Express.js",
        "Postman", "Jira", "Drizzle Orm", "Docker", "Digital Ocean", "GitHub"
      ],
      projects: [
        {
          title: "Capstone Project: Monitoring of Chlorophyll Levels",
          description: "On-site Setup for Data Gathering at Tadlac Lake",
          duration: "September 2024 - December 2024",
          details: [
            "Calibrated sensors for four water quality parameters: pH, temp, turb, and DO.",
            "Programmed Arduino-based sensors to fetch real-time data.",
            "Designed and developed web application that includes data visualization, and analytics.",
            "Integrated a chlorophyll a soft sensor that performs predictive algorithms."
          ],
          tools: ["VS Code", "Firebase", "Streamlit", "Joblib", "Streamlit Cloud", "React.js", "Plotly.js", "Arduino IDE", "Microcontrollers", "Solar Panel Kit"]
        },
        {
          title: "Barangay Census Information System with Data Analytics",
          description: "Client Based - Barangay Sucol",
          duration: "March 2023 - May 2023",
          details: [
            "Developed a web system that store data records for each individual in the barangay.",
            "Implemented search and filter functionalities to quickly retrieve records.",
            "Integrated data analytics features that generate visual reports on population segments."
          ],
          tools: ["VS Code", "MySQL", "Excel", "Xampp"]
        }
      ],
      summary: "To secure a web developer position where I can apply my technical knowledge, programming skills, and creativity to develop effective solutions. I am motivated to contribute to the success of the organization by working collaboratively with the team, learning new technologies, and continuously improving my abilities in a supportive and dynamic environment.",
      softSkills: [
        "Time Management",
        "Excellent Analytical Skills", 
        "Positive Attitude Abilities",
        "Good Communication Skills"
      ]
    };
  }

  /**
   * Get resume data
   * @returns {Promise<Object>} Resume data
   */
  async getResume() {
    return {
      success: true,
      data: this.resumeData,
      message: 'Resume data retrieved successfully'
    };
  }
}

export default ResumeService; 