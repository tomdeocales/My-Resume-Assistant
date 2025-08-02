import EmailService from '../../mcp/services/EmailService.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { to, subject, body } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({ 
        success: false, 
        message: 'Recipient, subject, and body are required' 
      });
    }

    const emailService = new EmailService();
    const result = await emailService.sendEmail(to, subject, body);

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
        messageId: result.messageId
      });
    } else {
      return res.status(500).json({
        success: false,
        message: result.message
      });
    }

  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to send email'
    });
  }
} 