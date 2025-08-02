import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { 
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import ResumeService from './services/ResumeService.js';
import EmailService from './services/EmailService.js';
import OpenRouterService from './services/OpenRouterService.js';

class MCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'tom-deocales-resume-assistant',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.resumeService = new ResumeService();
    this.emailService = new EmailService();
    this.openRouterService = new OpenRouterService();

    this.setupToolHandlers();
  }

  setupToolHandlers() {
    // List tools handler
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'get_resume_data',
            description: 'Get Tom De Luna Deocales resume data',
            inputSchema: {
              type: 'object',
              properties: {},
              required: [],
            },
          },
          {
            name: 'chat_about_resume',
            description: 'Ask questions about Tom De Luna Deocales resume using AI',
            inputSchema: {
              type: 'object',
              properties: {
                question: {
                  type: 'string',
                  description: 'Question about the resume',
                },
              },
              required: ['question'],
            },
          },
          {
            name: 'send_email',
            description: 'Send an email using SMTP',
            inputSchema: {
              type: 'object',
              properties: {
                to: {
                  type: 'string',
                  description: 'Recipient email address',
                },
                subject: {
                  type: 'string',
                  description: 'Email subject',
                },
                body: {
                  type: 'string',
                  description: 'Email body content',
                },
              },
              required: ['to', 'subject', 'body'],
            },
          },
        ],
      };
    });

    // Call tool handler
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'get_resume_data':
            return await this.handleGetResumeData();
          case 'chat_about_resume':
            return await this.handleChatAboutResume(args);
          case 'send_email':
            return await this.handleSendEmail(args);
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error.message}`,
            },
          ],
        };
      }
    });
  }

  async handleGetResumeData() {
    const resumeData = await this.resumeService.getResume();
    
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(resumeData.data, null, 2),
        },
      ],
    };
  }

  async handleChatAboutResume(args) {
    const { question } = args;
    const resumeData = await this.resumeService.getResume();
    const response = await this.openRouterService.chatAboutResume(question, resumeData.data);
    
    return {
      content: [
        {
          type: 'text',
          text: response,
        },
      ],
    };
  }

  async handleSendEmail(args) {
    const { to, subject, body } = args;
    const result = await this.emailService.sendEmail(to, subject, body);
    
    return {
      content: [
        {
          type: 'text',
          text: result.message,
        },
      ],
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Tom De Luna Deocales Resume Assistant MCP Server started');
  }
}

// Start the server
const server = new MCPServer();
server.run().catch(console.error); 