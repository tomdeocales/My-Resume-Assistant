import { useState } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [question, setQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailForm, setEmailForm] = useState({
    to: '',
    subject: '',
    body: ''
  });
  const [emailStatus, setEmailStatus] = useState('');

  // Pre-parsed resume data
  const resumeData = {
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

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      setAiResponse('Please enter a question about the resume.');
      return;
    }

    setChatLoading(true);
    try {
      const response = await fetch('/api/chat-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question,
          resumeData
        }),
      });

      const result = await response.json();
      setAiResponse(result.response || result.message);
    } catch (error) {
      setAiResponse('Error getting AI response: ' + error.message);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setEmailLoading(true);
    setEmailStatus('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailForm),
      });

      const result = await response.json();
      setEmailStatus(result.message);
      
      if (result.success) {
        setEmailForm({ to: '', subject: '', body: '' });
      }
    } catch (error) {
      setEmailStatus('Error sending email: ' + error.message);
    } finally {
      setEmailLoading(false);
    }
  };

  const commonQuestions = [
    "What role did I have at my last position?",
    "What are my key skills and technologies?",
    "What is my educational background?",
    "What projects have I worked on?",
    "What is my career objective?",
    "What companies have I worked for?",
    "What is my current location?",
    "What is my contact information?",
    "What are my soft skills?"
  ];

  return (
    <div className={styles.container}>
      <Head>
        <title>Tom De Luna Deocales - Resume AI Assistant</title>
        <meta name="description" content="AI-powered resume assistant for Tom De Luna Deocales" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Tom De Luna Deocales
        </h1>
        
        <p className={styles.description}>
          AI-Powered Resume Assistant & Email System
        </p>

        <div className={styles.grid}>
          {/* Resume Info Section */}
          <div className={styles.card}>
            <h2>👤 Resume Information</h2>
            <div className={styles.resumeInfo}>
              <div className={styles.resumeDetails}>
                <p><strong>Name:</strong> {resumeData.personalInfo.name}</p>
                <p><strong>Email:</strong> {resumeData.personalInfo.email}</p>
                <p><strong>Phone:</strong> {resumeData.personalInfo.phone}</p>
                <p><strong>Experience:</strong> {resumeData.experience.length} position(s)</p>
                <p><strong>Projects:</strong> {resumeData.projects.length} project(s)</p>
                <p><strong>Skills:</strong> {resumeData.skills.length} technical skills</p>
                <p><strong>Education:</strong> {resumeData.education.length} degree(s)</p>
              </div>
            </div>
          </div>

          {/* Chat Section */}
          <div className={styles.card}>
            <h2>🤖 Ask About My Resume</h2>
            <div className={styles.chatSection}>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask a question about my resume..."
                className={styles.questionInput}
                rows={3}
              />
              <button
                onClick={handleAskQuestion}
                className={styles.askButton}
                disabled={chatLoading}
              >
                {chatLoading ? 'Thinking...' : 'Ask Question'}
              </button>
              
              <div className={styles.commonQuestions}>
                <h4>Common Questions:</h4>
                <div className={styles.questionChips}>
                  {commonQuestions.map((q, index) => (
                    <button
                      key={index}
                      onClick={() => setQuestion(q)}
                      className={styles.questionChip}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {aiResponse && (
              <div className={styles.response}>
                <h4>AI Response:</h4>
                <div className={styles.responseText}>
                  {aiResponse}
                </div>
              </div>
            )}
          </div>

          {/* Email Section */}
          <div className={styles.card}>
            <h2>📧 Send Email</h2>
            <form onSubmit={handleSendEmail} className={styles.emailForm}>
              <div className={styles.formGroup}>
                <label htmlFor="to">To:</label>
                <input
                  type="email"
                  id="to"
                  value={emailForm.to}
                  onChange={(e) => setEmailForm({...emailForm, to: e.target.value})}
                  placeholder="recipient@example.com"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject:</label>
                <input
                  type="text"
                  id="subject"
                  value={emailForm.subject}
                  onChange={(e) => setEmailForm({...emailForm, subject: e.target.value})}
                  placeholder="Email subject"
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label htmlFor="body">Message:</label>
                <textarea
                  id="body"
                  value={emailForm.body}
                  onChange={(e) => setEmailForm({...emailForm, body: e.target.value})}
                  placeholder="Email body..."
                  rows={4}
                  required
                />
              </div>
              
              <button
                type="submit"
                className={styles.sendButton}
                disabled={emailLoading}
              >
                {emailLoading ? 'Sending...' : 'Send Email'}
              </button>
            </form>
            
            {emailStatus && (
              <div className={`${styles.status} ${emailStatus.includes('Error') ? styles.error : styles.success}`}>
                {emailStatus}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Tom De Luna Deocales - Resume AI Assistant</p>
      </footer>
    </div>
  );
}
