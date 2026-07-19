import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Languages, Check, ArrowRight } from 'lucide-react';
import { sendChatMessage } from '../../services/geminiService';
const AIChatbotPage = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I am your FreshLink Gemini AI Counselor. Ask me about class timetables, campus maps, hostel allotments, tuition fee processes, sports clubs, or competitive exams. You can also type in your native language (Hindi, Tamil, Spanish, etc.) and I will respond!" }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const categories = [
    { label: "Hostel & Food", query: "What are the hostel block options and mess details?" },
    { label: "Academic Credits", query: "Can you explain the GPA and credits system?" },
    { label: "Sports Facilities", query: "Where are the badminton courts and cricket nets?" },
    { label: "Internships", query: "What internships are open to first-year students?" }
  ];
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);
  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;
    if (!textToSend) setInputText('');
    const newMessages = [...messages, { role: 'user', text }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const history = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));
      const response = await sendChatMessage(text, history);
      setMessages([...newMessages, { role: 'assistant', text: response.reply }]);
    } catch (err) {
      console.error(err);
      // local offline simulation
      setMessages([...newMessages, { 
          role: 'assistant', 
        text: "I am running in local backup mode. For sports clubs (Cricket, Football, Basketball) check 'Clubs', and check registration times in 'Registration Info'." 
      }]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container-fluid py-4 h-100 d-flex flex-column animate-fade-in-up" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="row g-4 flex-grow-1">
        {/* Help Suggestions Left Panel */}
        <div className="col-lg-3 d-none d-lg-block">
          <div className="card glass-panel border-secondary border-opacity-25 h-100 p-4">
            <h5 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
              <Sparkles className="text-info" size={18} /> Smart Suggestions
            </h5>
            <p className="text-muted small mb-4">
              Tap any category below to immediately query the Gemini Assistant about campus rules and facilities.
            </p>
            <div className="d-flex flex-column gap-2">
              {categories.map((cat, idx) => (
                <button
                    key={idx}
                    className="btn btn-outline-secondary border-secondary border-opacity-30 text-start text-white-50 btn-sm p-3 rounded-3 hover-bg-dark transition-all d-flex align-items-center justify-content-between"
                  onClick={() => handleSendMessage(cat.query)}
                  disabled={loading}
                >
                  <span className="small fw-semibold">{cat.label}</span>
                  <ArrowRight size={14} className="text-info" />
                </button>
              ))}
            </div>
            <div className="mt-auto border-top border-secondary border-opacity-30 pt-3">
              <div className="d-flex align-items-center gap-2 text-muted small">
                <Languages size={16} className="text-info" />
                <span>Multilingual Support Active</span>
              </div>
            </div>
          </div>
        </div>
        {/* Immersive chat window */}
        <div className="col-lg-9 d-flex flex-column">
          <div className="card glass-panel border-secondary border-opacity-25 flex-grow-1 d-flex flex-column overflow-hidden" style={{ height: '550px' }}>
             <div className="card-header bg-dark border-bottom border-secondary p-3 d-flex align-items-center gap-2">
              <Bot className="text-info animate-pulse-glow" size={24} />
              <div>
                <h5 className="mb-0 text-white fw-bold">Gemini Campus Interactive Assistant</h5>
                <small className="text-muted">Direct interface with Google Gemini API</small>
              </div>
            </div>
            {/* Scrollable messages */}
            <div className="card-body p-4 flex-grow-1 overflow-y-auto bg-dark bg-opacity-20 d-flex flex-column gap-3">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`d-flex ${msg.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                >
                  <div 
                    className={`p-3 rounded-4 max-w-75 border ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white border-primary border-opacity-20' 
                        : 'bg-secondary bg-opacity-30 text-white-50 border-secondary'
                    }`}
                    style={{ 
                         fontSize: '14.5px',
                      lineHeight: '1.6',
                      maxWidth: '80%'
                    }}
                  >
                   <div className="d-flex align-items-center gap-1.5 mb-1 text-uppercase text-muted" style={{ fontSize: '10px', letterSpacing: '0.5px' }}>
                      {msg.role === 'user' ? <User size={10} /> : <Bot size={10} />}
                      <span>{msg.role}</span>
                    </div>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="d-flex justify-content-start">
                  <div className="p-3 rounded-4 bg-secondary bg-opacity-30 text-white-50 border border-secondary d-flex align-items-center gap-2">
                    <div className="spinner-grow spinner-grow-sm text-info" role="status"></div>
                    <span className="small">Gemini is processing...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            
            {/* Input Form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} 
              className="p-3 border-top border-secondary bg-dark d-flex gap-3"
            >
              <input
                type="text"
                placeholder="Ask about classes, registration, sports trials, scholarships..."
                className="form-control glass-input flex-grow-1"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={loading}
              />
              <button type="submit" className="btn glow-btn px-4 d-flex align-items-center justify-content-center" disabled={loading}>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AIChatbotPage;

          