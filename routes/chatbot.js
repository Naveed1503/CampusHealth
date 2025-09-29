const express = require('express');
const { body, validationResult } = require('express-validator');
const ChatSession = require('../models/ChatSession');
const Screening = require('../models/Screening');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Initialize chat session
router.post('/start-session', auth, async (req, res) => {
  try {
    const { context } = req.body;
    
    const sessionId = uuidv4();
    const session = new ChatSession({
      userId: req.user._id,
      sessionId,
      context: {
        currentMood: context?.currentMood || 'neutral',
        lastScreening: context?.lastScreening || null,
        activeConcerns: context?.activeConcerns || [],
        preferredLanguage: req.user.preferredLanguage || 'en',
        sessionGoals: context?.sessionGoals || []
      },
      isAnonymous: req.body.isAnonymous || false
    });

    await session.save();

    // Send initial greeting
    const greeting = getGreetingMessage(req.user.preferredLanguage, context?.currentMood);
    await session.addMessage({
      role: 'assistant',
      content: greeting,
      metadata: {
        messageType: 'text'
      }
    });

    res.json({
      sessionId,
      message: greeting,
      session: session
    });
  } catch (error) {
    console.error('Start session error:', error);
    res.status(500).json({ message: 'Failed to start chat session' });
  }
});

// Send message to chatbot
router.post('/message', auth, [
  body('sessionId').notEmpty().withMessage('Session ID is required'),
  body('message').notEmpty().withMessage('Message is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { sessionId, message } = req.body;
    
    const session = await ChatSession.findOne({
      sessionId,
      userId: req.user._id,
      status: 'active'
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found or inactive' });
    }

    // Add user message
    await session.addMessage({
      role: 'user',
      content: message,
      metadata: {
        messageType: 'text'
      }
    });

    // Generate AI response
    const response = await generateAIResponse(message, session, req.user);
    
    // Add AI response
    await session.addMessage({
      role: 'assistant',
      content: response.content,
      metadata: response.metadata
    });

    // Check for escalation needs
    const escalationLevel = checkEscalationNeeds(message, session);
    if (escalationLevel !== 'none') {
      session.escalationLevel = escalationLevel;
      await session.save();
    }

    res.json({
      message: response.content,
      metadata: response.metadata,
      escalationLevel: session.escalationLevel,
      suggestions: response.suggestions || []
    });
  } catch (error) {
    console.error('Chat message error:', error);
    res.status(500).json({ message: 'Failed to process message' });
  }
});

// Get chat history
router.get('/session/:sessionId', auth, async (req, res) => {
  try {
    const { sessionId } = req.params;
    
    const session = await ChatSession.findOne({
      sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.json({ session });
  } catch (error) {
    console.error('Get session error:', error);
    res.status(500).json({ message: 'Failed to get session' });
  }
});

// End chat session
router.post('/end-session', auth, [
  body('sessionId').notEmpty().withMessage('Session ID is required')
], async (req, res) => {
  try {
    const { sessionId, feedback } = req.body;
    
    const session = await ChatSession.findOne({
      sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.status = 'completed';
    session.endedAt = new Date();
    
    if (feedback) {
      session.counselorNotes = feedback;
    }

    await session.save();

    res.json({ message: 'Session ended successfully' });
  } catch (error) {
    console.error('End session error:', error);
    res.status(500).json({ message: 'Failed to end session' });
  }
});

// Trigger screening
router.post('/trigger-screening', auth, [
  body('sessionId').notEmpty().withMessage('Session ID is required'),
  body('screeningType').isIn(['PHQ-9', 'GAD-7', 'PSS-10']).withMessage('Invalid screening type')
], async (req, res) => {
  try {
    const { sessionId, screeningType } = req.body;
    
    const session = await ChatSession.findOne({
      sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    const screeningQuestions = getScreeningQuestions(screeningType, req.user.preferredLanguage);
    
    await session.addMessage({
      role: 'assistant',
      content: `I'd like to help you better by understanding how you're feeling. Let's do a quick ${screeningType} assessment.`,
      metadata: {
        messageType: 'screening_prompt',
        screeningType
      }
    });

    res.json({
      screeningType,
      questions: screeningQuestions,
      message: 'Screening questions prepared'
    });
  } catch (error) {
    console.error('Trigger screening error:', error);
    res.status(500).json({ message: 'Failed to trigger screening' });
  }
});

// Helper functions
function getGreetingMessage(language, mood) {
  const greetings = {
    en: {
      neutral: "Hello! I'm here to support you. How are you feeling today?",
      sad: "I can sense you might be going through a difficult time. I'm here to listen and help. What's on your mind?",
      anxious: "I understand you might be feeling anxious. Take a deep breath. I'm here to help you work through this.",
      stressed: "It sounds like you're dealing with a lot right now. Let's talk about what's causing you stress."
    },
    hi: {
      neutral: "नमस्ते! मैं आपकी सहायता के लिए यहाँ हूँ। आज आप कैसा महसूस कर रहे हैं?",
      sad: "मुझे लगता है कि आप एक कठिन समय से गुज़र रहे हैं। मैं यहाँ सुनने और मदद करने के लिए हूँ।",
      anxious: "मैं समझता हूँ कि आप चिंतित महसूस कर रहे हैं। गहरी सांस लें। मैं आपकी मदद करूंगा।",
      stressed: "लगता है आप बहुत तनाव में हैं। आइए बात करते हैं कि क्या आपको परेशान कर रहा है।"
    }
  };

  return greetings[language]?.[mood] || greetings.en.neutral;
}

async function generateAIResponse(message, session, user) {
  // This is a simplified response generation
  // In a real implementation, you would integrate with OpenAI or similar AI service
  
  const responses = {
    en: {
      greeting: "Hello! I'm here to help you with your mental health concerns. What would you like to talk about?",
      anxiety: "I understand you're feeling anxious. Let's try some breathing exercises together. Would you like me to guide you through a 4-7-8 breathing technique?",
      depression: "I hear that you're feeling down. It's important to remember that these feelings are valid and temporary. Have you been able to maintain your daily routines?",
      stress: "Stress can be overwhelming. Let's break down what's causing you stress and work on some coping strategies. What's the main source of your stress right now?",
      default: "I'm here to listen and support you. Can you tell me more about what you're experiencing right now?"
    },
    hi: {
      greeting: "नमस्ते! मैं आपकी मानसिक स्वास्थ्य संबंधी चिंताओं में आपकी मदद करने के लिए यहाँ हूँ।",
      anxiety: "मैं समझता हूँ कि आप चिंतित महसूस कर रहे हैं। आइए कुछ सांस लेने के व्यायाम करते हैं।",
      depression: "मैं सुन रहा हूँ कि आप उदास महसूस कर रहे हैं। यह याद रखना महत्वपूर्ण है कि ये भावनाएं वैध हैं।",
      stress: "तनाव अभिभूत करने वाला हो सकता है। आइए देखते हैं कि क्या आपको तनाव दे रहा है।",
      default: "मैं यहाँ आपकी बात सुनने और आपका समर्थन करने के लिए हूँ।"
    }
  };

  const language = user.preferredLanguage || 'en';
  const langResponses = responses[language] || responses.en;

  // Simple keyword matching for response selection
  const messageLower = message.toLowerCase();
  let response = langResponses.default;

  if (messageLower.includes('hello') || messageLower.includes('hi') || messageLower.includes('नमस्ते')) {
    response = langResponses.greeting;
  } else if (messageLower.includes('anxious') || messageLower.includes('worry') || messageLower.includes('चिंता')) {
    response = langResponses.anxiety;
  } else if (messageLower.includes('sad') || messageLower.includes('depressed') || messageLower.includes('उदास')) {
    response = langResponses.depression;
  } else if (messageLower.includes('stress') || messageLower.includes('pressure') || messageLower.includes('तनाव')) {
    response = langResponses.stress;
  }

  return {
    content: response,
    metadata: {
      messageType: 'text',
      suggestions: getSuggestions(language)
    }
  };
}

function getSuggestions(language) {
  const suggestions = {
    en: [
      "I'd like to talk about my feelings",
      "Can you help me with stress management?",
      "I need help with anxiety",
      "I want to learn coping strategies"
    ],
    hi: [
      "मैं अपनी भावनाओं के बारे में बात करना चाहता हूँ",
      "क्या आप तनाव प्रबंधन में मेरी मदद कर सकते हैं?",
      "मुझे चिंता के साथ मदद चाहिए",
      "मैं सामना करने की रणनीतियाँ सीखना चाहता हूँ"
    ]
  };

  return suggestions[language] || suggestions.en;
}

function checkEscalationNeeds(message, session) {
  const urgentKeywords = ['suicide', 'kill myself', 'end it all', 'not worth living', 'self harm', 'hurt myself'];
  const highKeywords = ['can\'t cope', 'overwhelmed', 'hopeless', 'desperate', 'emergency'];
  
  const messageLower = message.toLowerCase();
  
  if (urgentKeywords.some(keyword => messageLower.includes(keyword))) {
    return 'emergency';
  } else if (highKeywords.some(keyword => messageLower.includes(keyword))) {
    return 'urgent';
  }
  
  return 'none';
}

function getScreeningQuestions(type, language) {
  const questions = {
    'PHQ-9': {
      en: [
        "Little interest or pleasure in doing things",
        "Feeling down, depressed, or hopeless",
        "Trouble falling or staying asleep, or sleeping too much",
        "Feeling tired or having little energy",
        "Poor appetite or overeating",
        "Feeling bad about yourself or that you are a failure",
        "Trouble concentrating on things",
        "Moving or speaking so slowly that other people could have noticed, or the opposite",
        "Thoughts that you would be better off dead or of hurting yourself"
      ],
      hi: [
        "चीजें करने में रुचि या खुशी नहीं",
        "उदास, निराश या निराशाजनक महसूस करना",
        "सोने में परेशानी या बहुत ज्यादा सोना",
        "थकान या कम ऊर्जा महसूस करना",
        "भूख न लगना या ज्यादा खाना",
        "अपने बारे में बुरा महसूस करना",
        "चीजों पर ध्यान केंद्रित करने में परेशानी",
        "धीरे-धीरे चलना या बोलना",
        "मरने या खुद को नुकसान पहुंचाने के विचार"
      ]
    },
    'GAD-7': {
      en: [
        "Feeling nervous, anxious, or on edge",
        "Not being able to stop or control worrying",
        "Worrying too much about different things",
        "Trouble relaxing",
        "Being so restless that it's hard to sit still",
        "Becoming easily annoyed or irritable",
        "Feeling afraid as if something awful might happen"
      ],
      hi: [
        "नर्वस, चिंतित या तनाव में महसूस करना",
        "चिंता को रोकने या नियंत्रित करने में असमर्थ होना",
        "विभिन्न चीजों के बारे में बहुत चिंता करना",
        "आराम करने में परेशानी",
        "बेचैन होना",
        "आसानी से चिढ़ जाना",
        "डर लगना कि कुछ भयानक हो सकता है"
      ]
    }
  };

  return questions[type]?.[language] || questions[type]?.en || [];
}

module.exports = router;
