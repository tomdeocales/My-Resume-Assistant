import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Service responsible for sending emails using SMTP
 * Follows Single Responsibility Principle - only handles email operations
 */
class EmailService {
  constructor() {
    this.transporter = null;
    this.initializeTransporter();
  }

  /**
   * Initialize the nodemailer transporter with SMTP configuration
   */
  initializeTransporter() {
    try {
      // Use the correct nodemailer method for ES modules
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } catch (error) {
      console.error('Failed to initialize email transporter:', error.message);
    }
  }

  /**
   * Send an email using SMTP
   * @param {string} to - Recipient email address
   * @param {string} subject - Email subject
   * @param {string} body - Email body content
   * @returns {Promise<string>} Success or error message
   */
  async sendEmail(to, subject, body) {
    try {
      // Validate inputs
      this.validateEmailInputs(to, subject, body);

      // Check if transporter is initialized
      if (!this.transporter) {
        throw new Error('Email service not properly configured. Please check SMTP settings.');
      }

      // Create email options
      const mailOptions = {
        from: process.env.SMTP_USER || 'noreply@example.com',
        to: to,
        subject: subject,
        text: body,
        html: this.convertToHtml(body),
      };

      // Send email
      const info = await this.transporter.sendMail(mailOptions);

      return {
        success: true,
        message: 'Email sent successfully',
        messageId: info.messageId,
        response: info.response,
      };
    } catch (error) {
      return {
        success: false,
        message: `Failed to send email: ${error.message}`,
        error: error.message,
      };
    }
  }

  /**
   * Validate email input parameters
   * @param {string} to - Recipient email
   * @param {string} subject - Email subject
   * @param {string} body - Email body
   */
  validateEmailInputs(to, subject, body) {
    if (!to || typeof to !== 'string') {
      throw new Error('Recipient email is required and must be a string');
    }

    if (!this.isValidEmail(to)) {
      throw new Error('Invalid recipient email format');
    }

    if (!subject || typeof subject !== 'string') {
      throw new Error('Email subject is required and must be a string');
    }

    if (!body || typeof body !== 'string') {
      throw new Error('Email body is required and must be a string');
    }

    if (subject.length > 100) {
      throw new Error('Email subject is too long (max 100 characters)');
    }

    if (body.length > 10000) {
      throw new Error('Email body is too long (max 10,000 characters)');
    }
  }

  /**
   * Validate email format using regex
   * @param {string} email - Email address to validate
   * @returns {boolean} Whether email is valid
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Convert plain text to HTML format
   * @param {string} text - Plain text content
   * @returns {string} HTML formatted content
   */
  convertToHtml(text) {
    // Convert line breaks to HTML
    const htmlText = text
      .replace(/\n/g, '<br>')
      .replace(/\r/g, '')
      .replace(/\t/g, '&nbsp;&nbsp;&nbsp;&nbsp;');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .email-content {
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 5px;
              border-left: 4px solid #007bff;
            }
          </style>
        </head>
        <body>
          <div class="email-content">
            ${htmlText}
          </div>
        </body>
      </html>
    `;
  }

  /**
   * Test the email configuration
   * @returns {Promise<Object>} Test result
   */
  async testConnection() {
    try {
      if (!this.transporter) {
        return {
          success: false,
          message: 'Email transporter not initialized',
        };
      }

      await this.transporter.verify();
      
      return {
        success: true,
        message: 'Email configuration is valid',
      };
    } catch (error) {
      return {
        success: false,
        message: `Email configuration test failed: ${error.message}`,
        error: error.message,
      };
    }
  }

  /**
   * Get email service status
   * @returns {Object} Service status information
   */
  getStatus() {
    return {
      configured: !!this.transporter,
      smtpHost: process.env.SMTP_HOST || 'smtp.gmail.com',
      smtpPort: process.env.SMTP_PORT || 587,
      smtpUser: process.env.SMTP_USER ? 'Configured' : 'Not configured',
    };
  }
}

export default EmailService; 