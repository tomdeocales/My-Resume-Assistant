import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Service responsible for AI interactions using OpenRouter API
 * Follows Single Responsibility Principle - only handles AI/LLM operations
 */
class OpenRouterService {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY;
    this.baseURL = 'https://openrouter.ai/api/v1';
    this.defaultModel = 'openai/gpt-3.5-turbo';
    
    if (!this.apiKey) {
      console.warn('OpenRouter API key not found. AI features will be limited.');
    }
  }

  /**
   * Chat about resume using AI
   * @param {string} question - User's question about the resume
   * @param {Object} resumeData - Parsed resume data
   * @returns {Promise<string>} AI response
   */
  async chatAboutResume(question, resumeData) {
    try {
      if (!this.apiKey) {
        return 'AI service not configured. Please set OPENROUTER_API_KEY environment variable.';
      }

      const prompt = this.buildResumePrompt(question, resumeData);
      const response = await this.callOpenRouter(prompt);
      
      return response;
    } catch (error) {
      console.error('Error in chatAboutResume:', error);
      return `Sorry, I encountered an error while processing your question: ${error.message}`;
    }
  }

  /**
   * Build a comprehensive prompt for resume questions
   * @param {string} question - User's question
   * @param {Object} resumeData - Parsed resume data
   * @returns {string} Formatted prompt
   */
  buildResumePrompt(question, resumeData) {
    const resumeText = this.formatResumeData(resumeData);
    
    return `You are a helpful assistant that can answer questions about a person's resume. 
    
Here is the resume information in a structured format:

${resumeText}

User Question: ${question}

Please provide a helpful and accurate answer based on the resume information above. If the information is not available in the resume, please say so. Keep your response concise and professional.`;
  }

  /**
   * Format resume data for AI consumption
   * @param {Object} resumeData - Parsed resume data
   * @returns {string} Formatted resume text
   */
  formatResumeData(resumeData) {
    let formattedText = '';

    // Personal Information
    if (resumeData.personalInfo) {
      formattedText += 'PERSONAL INFORMATION:\n';
      const info = resumeData.personalInfo;
      if (info.name) formattedText += `Name: ${info.name}\n`;
      if (info.email) formattedText += `Email: ${info.email}\n`;
      if (info.phone) formattedText += `Phone: ${info.phone}\n`;
      if (info.location) formattedText += `Location: ${info.location}\n`;
      if (info.linkedin) formattedText += `LinkedIn: ${info.linkedin}\n`;
      formattedText += '\n';
    }

    // Summary
    if (resumeData.summary) {
      formattedText += `CAREER OBJECTIVE:\n${resumeData.summary}\n\n`;
    }

    // Work Experience
    if (resumeData.experience && resumeData.experience.length > 0) {
      formattedText += 'EXPERIENCE:\n';
      resumeData.experience.forEach((exp, index) => {
        formattedText += `${index + 1}. `;
        if (exp.title) formattedText += `${exp.title}`;
        if (exp.company) formattedText += ` at ${exp.company}`;
        if (exp.duration) formattedText += ` (${exp.duration})`;
        formattedText += '\n';
        if (exp.description) formattedText += `   ${exp.description}\n`;
        formattedText += '\n';
      });
    }

    // Projects
    if (resumeData.projects && resumeData.projects.length > 0) {
      formattedText += 'PROJECTS:\n';
      resumeData.projects.forEach((project, index) => {
        formattedText += `${index + 1}. ${project.title}\n`;
        if (project.description) formattedText += `   ${project.description}\n`;
        if (project.duration) formattedText += `   Duration: ${project.duration}\n`;
        if (project.details && project.details.length > 0) {
          formattedText += '   Details:\n';
          project.details.forEach(detail => {
            formattedText += `   - ${detail}\n`;
          });
        }
        if (project.tools && project.tools.length > 0) {
          formattedText += `   Tools: ${project.tools.join(', ')}\n`;
        }
        formattedText += '\n';
      });
    }

    // Education
    if (resumeData.education && resumeData.education.length > 0) {
      formattedText += 'EDUCATIONAL BACKGROUND:\n';
      resumeData.education.forEach((edu, index) => {
        formattedText += `${index + 1}. `;
        if (edu.degree) formattedText += `${edu.degree}`;
        if (edu.institution) formattedText += ` from ${edu.institution}`;
        if (edu.year) formattedText += ` (${edu.year})`;
        if (edu.specialization) formattedText += ` - ${edu.specialization}`;
        formattedText += '\n';
      });
      formattedText += '\n';
    }

    // Skills
    if (resumeData.skills && resumeData.skills.length > 0) {
      formattedText += `KNOWLEDGE AND SKILLS:\nTechnical Skills: ${resumeData.skills.join(', ')}\n\n`;
    }

    // Soft Skills
    if (resumeData.softSkills && resumeData.softSkills.length > 0) {
      formattedText += `Soft Skills: ${resumeData.softSkills.join(', ')}\n\n`;
    }

    return formattedText;
  }

  /**
   * Call OpenRouter API
   * @param {string} prompt - The prompt to send to the AI
   * @returns {Promise<string>} AI response
   */
  async callOpenRouter(prompt) {
    try {
      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.defaultModel,
          messages: [
            {
              role: 'system',
              content: 'You are a helpful assistant that provides accurate and professional responses about resume information.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 1000,
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://mcp-cv-email-server',
            'X-Title': 'MCP CV Email Server',
          },
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API error:', error.response?.data || error.message);
      throw new Error(`Failed to get AI response: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  /**
   * Get common resume questions for suggestions
   * @returns {Array} List of common questions
   */
  getCommonQuestions() {
    return [
      "What role did I have at my last position?",
      "What are my key skills and technologies?",
      "What is my educational background?",
      "How many years of experience do I have?",
      "What companies have I worked for?",
      "What is my current location?",
      "What is my contact information?",
      "What is my professional summary?",
      "What are my most recent job titles?",
    ];
  }

  /**
   * Check if the service is properly configured
   * @returns {boolean} Whether the service is configured
   */
  isConfigured() {
    return !!this.apiKey;
  }

  /**
   * Get service status
   * @returns {Object} Service status information
   */
  getStatus() {
    return {
      configured: this.isConfigured(),
      model: this.defaultModel,
      baseURL: this.baseURL,
    };
  }
}

export default OpenRouterService; 