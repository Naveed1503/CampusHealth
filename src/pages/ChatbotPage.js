import React, { useState } from 'react';
import { MessageCircle, Send, Bot, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

function ChatbotPage() {
  const [isChatActive, setIsChatActive] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const { t } = useLanguage();

  const startChat = () => {
    setIsChatActive(true);
    setMessages([
      {
        id: 1,
        type: 'bot',
        message: 'Hello! I\'m your AI mental health assistant. How are you feeling today? I\'m here to listen and provide support.',
        timestamp: new Date()
      }
    ]);
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      message: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        message: 'Thank you for sharing that with me. I understand you might be going through a difficult time. Remember, it\'s okay to feel this way, and seeking help is a sign of strength. Would you like to talk more about what\'s on your mind?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const endChat = () => {
    setIsChatActive(false);
    setMessages([]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <div className="p-4 bg-primary-100 rounded-xl">
          <MessageCircle className="h-8 w-8 text-primary-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">{t('chatbot')}</h1>
          <p className="text-neutral-600 text-lg">Get instant mental health support and guidance</p>
        </div>
      </div>

      {!isChatActive ? (
        <div className="card">
          <div className="text-center py-16">
            <div className="p-6 bg-primary-100 rounded-full w-20 h-20 mx-auto mb-6">
              <Bot className="h-10 w-10 text-primary-600" />
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 mb-4">
              Start a Conversation
            </h2>
            <p className="text-neutral-600 mb-8 text-lg max-w-2xl mx-auto">
              Our AI chatbot is here to provide 24/7 mental health support. 
              Start chatting to get personalized assistance.
            </p>
            <button 
              onClick={startChat}
              className="btn-primary inline-flex items-center px-8 py-4 text-lg hover:scale-105 transition-transform"
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              {t('startChat')}
            </button>
          </div>
        </div>
      ) : (
        <div className="card h-[700px] flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-neutral-200">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-success-500 rounded-full"></div>
              <span className="text-lg font-medium text-neutral-700">AI Assistant</span>
            </div>
            <button
              onClick={endChat}
              className="p-2 text-neutral-400 hover:text-neutral-600 transition-colors rounded-lg hover:bg-neutral-100"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-sm lg:max-w-lg px-6 py-4 rounded-xl ${
                    msg.type === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-neutral-100 text-neutral-800'
                  }`}
                >
                  <p className="text-base leading-relaxed">{msg.message}</p>
                  <p className="text-xs mt-2 opacity-70">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 border-t border-neutral-200">
            <div className="flex space-x-3">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={t('typeMessage')}
                className="flex-1 form-input text-base py-3"
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim()}
                className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatbotPage;
