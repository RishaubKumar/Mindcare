import { useState, useRef, useEffect } from 'react';

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: "Hello, I am MindCare AI. How are you feeling today?",
      emotion: 'neutral'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      
      const aiMessage = {
        role: 'ai',
        text: data.response,
        emotion: data.emotion,
        isAlert: data.requiresEmergencyAlert
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev, 
        { role: 'ai', text: "Sorry, I am having trouble connecting right now. Please try again later.", emotion: "neutral" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getEmotionColor = (emotion) => {
    switch (emotion) {
      case 'positive': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'stress':
      case 'anxiety': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'high-risk': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-8 px-4 font-sans text-slate-800">
      
      {/* Disclaimer Banner */}
      <div className="w-full max-w-3xl bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 mb-6 rounded-lg shadow-sm text-sm flex items-center justify-center">
        <span className="font-semibold mr-2">Disclaimer:</span> 
        This tool is an AI prototype for a university assignment and is NOT a replacement for professional mental health care or medical diagnosis.
      </div>

      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-[75vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-800 text-white px-6 py-4 flex flex-col justify-center">
          <h1 className="text-xl font-semibold tracking-wide">MindCare AI</h1>
          <p className="text-sm text-slate-300 mt-1">Mental Health Support & Emotional Risk Detection Assistant</p>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-5 bg-slate-50/50">
          {messages.map((msg, index) => (
            <div key={index} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} w-full`}>
              
              <div className={`max-w-[85%] sm:max-w-[75%] px-5 py-3 text-base shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-2xl rounded-tl-sm'
              }`}>
                {msg.text}
              </div>
              
              {/* Emotion Indicator for AI Responses */}
              {msg.role === 'ai' && msg.emotion && (
                <div className={`mt-2 text-xs px-2.5 py-1 rounded-md border font-medium ${getEmotionColor(msg.emotion)}`}>
                  Emotion Detected: {msg.emotion.charAt(0).toUpperCase() + msg.emotion.slice(1)}
                </div>
              )}

              {/* Emergency Alert Message */}
              {msg.role === 'ai' && msg.isAlert && (
                <div className="mt-3 bg-red-50 border border-red-200 text-red-800 px-5 py-4 rounded-lg text-sm w-full shadow-sm max-w-[85%] sm:max-w-[75%]">
                  <strong className="block font-semibold text-red-900 mb-1">Please seek immediate help</strong>
                  You are not alone. Please contact a professional or call a mental health hotline immediately.
                  <div className="mt-2 pt-2 border-t border-red-200">
                    National Suicide Prevention Lifeline: <strong className="text-red-900">988</strong>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {loading && (
             <div className="flex items-start w-full">
               <div className="bg-white text-slate-500 px-5 py-3 rounded-2xl rounded-tl-sm text-sm border border-slate-200 shadow-sm">
                 MindCare AI is typing...
               </div>
             </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200 flex gap-3">
          <input
            type="text"
            className="flex-1 border border-slate-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-slate-50 transition-colors placeholder-slate-400"
            placeholder="Type your message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed shadow-sm"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
