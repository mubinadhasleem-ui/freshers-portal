import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, MessageSquare, Sparkles } from 'lucide-react';
import { sendChatMessage } from '../../services/geminiService';
<h1 style={{color: "red"}}>THIS IS MY PROJECT</h1>
const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi there! I am your FreshLink Gemini Assistant. Ask me anything about registration, events, sports clubs, scholarships, or internship programs! How can I help you today?" }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const quickReplies = [
    "Campus registration steps",
    "Sports clubs info",
    "Upcoming events",
    "How to submit a complaint",
    "Scholarships available"
  ];
  useEffect(() => {
    if (chatEndRef.current) {
        chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    }, [messages, isOpen]);
    const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;
    if (!textToSend) setInputText('');
    
    // Add user message
    const newMessages = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setLoading(true);

      // Map history format for API
      const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));
      
      const response = await sendChatMessage(text, history);
      const assistantReply =  "TEST MESSAGE FROM MUBINA";
      setMessages([...newMessages, { role: 'assistant', text: assistantReply }]);
    /**  catch (err) {
      console.error(err);
      setMessages([...newMessages, { 
        role: 'assistant', 
        text: `I’m still here to help. You can check registration steps in the portal, browse clubs and events, or open your dashboard to submit a complaint. If you want, tell me what you need and I’ll guide you.` 
      }]);
    } finally {*/
      setLoading(false);
    
  };
  return (
    <div className="chatbot-bubble">
      {/* Toggle button */}
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={() => setIsOpen(true)} aria-label="Open Chatbot">
          <Bot size={28} />
        </button>
      )}
      {/* Chat panel */}
      {isOpen && (
        <div className="card glass-panel chatbot-panel border-secondary border-opacity-50">
          {/* Header */}
          <div className="card-header bg-dark d-flex align-items-center justify-content-between p-3 border-bottom border-secondary">
            <div className="d-flex align-items-center gap-2">
              <Bot className="text-info animate-pulse-glow" size={22} />
              <div>
                <div className="fw-bold text-white fs-6">Gemini Campus Bot</div>
                <div className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '10px' }}>
                  <Sparkles size={10} className="text-info" /> Active Support
                </div>
              </div>
            </div>
            <button className="btn btn-link text-white p-0" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
          {/* Messages list */}
          <div className="card-body p-3 flex-grow-1 overflow-y-auto bg-dark bg-opacity-20 d-flex flex-column gap-3">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`d-flex ${msg.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div 
                  className={`p-3 rounded-4 max-w-75 ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white border border-primary border-opacity-20' 
                      : 'bg-secondary bg-opacity-40 text-white-50 border border-secondary'
                  }`}
                  style={{ 
                    fontSize: '13.5px',
                    lineHeight: '1.5',
                    maxWidth: '85%'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="d-flex justify-content-start">
                <div className="p-3 rounded-4 bg-secondary bg-opacity-40 text-white-50 border border-secondary d-flex align-items-center gap-2">
                  <div className="spinner-grow spinner-grow-sm text-info" role="status"></div>
                  <span className="small">Gemini is thinking...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
            {/* Quick replies */}
            <div className="px-3 py-2 border-top border-secondary bg-dark bg-opacity-40 overflow-x-auto d-flex gap-2 text-nowrap" style={{ scrollbarWidth: 'none' }}>
            {quickReplies.map((reply, idx) => (
              <button 
                key={idx} 
                className="btn btn-outline-secondary btn-sm rounded-pill text-white border-secondary bg-transparent py-1 px-2.5" 
                style={{ fontSize: '11px' }}
                onClick={() => handleSendMessage(reply)}
                disabled={loading}
              >
                {reply}
              </button>
            ))}
          </div>
          {/* Footer input */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
            className="p-3 border-top border-secondary bg-dark d-flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything..."
              className="form-control glass-input flex-grow-1"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={loading}
            />
            <button type="submit" className="btn glow-btn px-3 d-flex align-items-center justify-content-center" disabled={loading}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
export default AIChatbot;