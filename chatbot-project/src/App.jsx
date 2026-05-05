import { useState } from 'react'
import './App.css'
import ChatMessages from './Components/ChatMessages';
import ChatInput from './Components/ChatInput';

function App() {
  const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className="app-container">
        {chatMessages.length === 0 && (
            <p className="welcome-message">
                Welcome to the chatbot project! Send a message using textbox below.
            </p>
        )}
        <ChatMessages
            chatMessages={chatMessages}
        />
        <ChatInput
            setChatMessages={setChatMessages}
        />
    </div>
  );
}

export default App
