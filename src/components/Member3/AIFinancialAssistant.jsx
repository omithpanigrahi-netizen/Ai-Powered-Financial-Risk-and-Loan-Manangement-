
import React, { useState } from 'react';
import './AIFinancialAssistant.css';

const suggestedQuestions = [
  'Summarize the current loan risk situation.',
  'How can we identify suspicious loan applications?',
  'Explain the importance of credit score.',
  'What should an employee check before approving a loan?'
];

const getAIResponse = (question) => {
  const text = question.toLowerCase();

  if (text.includes('risk')) {
    return 'Loan risk assessment helps employees identify applicants who may have difficulty repaying loans. Review credit scores, repayment history, existing debt, income stability, and outstanding obligations before making a decision.';
  }

  if (text.includes('fraud') || text.includes('suspicious')) {
    return 'To identify potentially suspicious applications, verify identity documents, compare submitted financial information, check for unusual transaction patterns, and review repeated applications. Always investigate alerts before reaching a conclusion.';
  }

  if (text.includes('credit score')) {
    return 'A credit score is an indicator of a borrower’s credit history and repayment behaviour. A higher score generally indicates stronger creditworthiness, but employees should also evaluate income, existing debt, and repayment capacity.';
  }

  if (text.includes('approv') || text.includes('loan')) {
    return 'Before approving a loan, verify customer identity, review income documents, calculate debt-to-income ratio, examine credit history, check repayment capacity, and follow your organisation’s lending policies.';
  }

  if (text.includes('hello') || text.includes('hi')) {
    return 'Hello! I am your AI Financial Assistant demo. You can ask me about loan risk, fraud alerts, credit scores, and financial assessment.';
  }

  return 'I can help with loan risk analysis, fraud detection, credit scores, and loan approval considerations. Try asking a more specific question about one of these topics.';
};

function AIFinancialAssistant() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! Welcome to the AI Financial Assistant. How can I help you with financial risk and loan management today?'
    }
  ]);

  const [input, setInput] = useState('');

  const sendMessage = (message) => {
    const question = message.trim();

    if (!question) return;

    const userMessage = {
      sender: 'user',
      text: question
    };

    const aiMessage = {
      sender: 'ai',
      text: getAIResponse(question)
    };

    setMessages((previous) => [...previous, userMessage, aiMessage]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ai-assistant-page">
      <div className="ai-assistant-header">
        <div>
          <h2>AI Financial Assistant</h2>
          <p>Your smart assistant for financial risk and loan management.</p>
        </div>

        <span className="ai-demo-badge">Demo Mode</span>
      </div>

      <div className="ai-assistant-layout">
        <div className="ai-chat-section">
          <div className="ai-chat-header">
            <div className="ai-avatar">AI</div>
            <div>
              <h3>Financial Assistant</h3>
              <span>Frontend demonstration</span>
            </div>
          </div>

          <div className="ai-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`ai-message-row ${message.sender}`}
              >
                <div className="ai-message">
                  <span className="ai-sender">
                    {message.sender === 'ai' ? 'Assistant' : 'You'}
                  </span>
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <form className="ai-input-area" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Ask about loans, risk, or fraud detection..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button type="submit" disabled={!input.trim()}>
              Send
            </button>
          </form>
        </div>

        <aside className="ai-suggestions">
          <h3>Suggested Questions</h3>

          <p>Choose a question to get started.</p>

          {suggestedQuestions.map((question, index) => (
            <button
              key={index}
              className="ai-suggestion-btn"
              onClick={() => sendMessage(question)}
            >
              {question}
            </button>
          ))}

          <div className="ai-assistant-note">
            <strong>Note</strong>
            <p>
              This is a frontend demo using predefined responses. It does not
              connect to an actual AI model or access real customer records.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AIFinancialAssistant;
