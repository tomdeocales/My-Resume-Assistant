import OpenRouterService from '../../mcp/services/OpenRouterService.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { question, resumeData } = req.body;

    if (!question || !resumeData) {
      return res.status(400).json({ 
        success: false, 
        message: 'Question and resume data are required' 
      });
    }

    const openRouterService = new OpenRouterService();
    const response = await openRouterService.chatAboutResume(question, resumeData);

    return res.status(200).json({
      success: true,
      response: response,
      message: 'AI response generated successfully'
    });

  } catch (error) {
    console.error('Error getting AI response:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to get AI response'
    });
  }
} 