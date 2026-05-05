import { useState, useRef } from 'react';
import './ChatInput.css';
import { Chatbot } from 'supersimpledev';

function ChatInput({ setChatMessages }) {
    const [inputText, setInputText] = useState('');
    const [isSending, setIsSending] = useState(false);
    /** Synchronous guard so rapid Enter / double-click cannot start two sends before re-render. */
    const sendingLockRef = useRef(false);

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    async function sendMessage() {
        const text = inputText.trim();
        if (!text || sendingLockRef.current) {
            return;
        }

        const userMessageId = crypto.randomUUID();
        const loadingMessageId = crypto.randomUUID();

        sendingLockRef.current = true;
        setIsSending(true);

        try {
            setInputText('');

            setChatMessages((prevMessages) => [
                ...prevMessages,
                {
                    message: text,
                    sender: 'user',
                    id: userMessageId,
                },
                {
                    message: '...Loading',
                    sender: 'robot',
                    id: loadingMessageId,
                },
            ]);

            const response = await Chatbot.getResponseAsync(text);
            setChatMessages((prevMessages) =>
                prevMessages.map((message) =>
                    message.id === loadingMessageId
                        ? { ...message, message: response }
                        : message
                )
            );
        } catch {
            setChatMessages((prevMessages) =>
                prevMessages.map((message) =>
                    message.id === loadingMessageId
                        ? {
                              ...message,
                              message: 'Something went wrong. Please try again.',
                          }
                        : message
                )
            );
        } finally {
            sendingLockRef.current = false;
            setIsSending(false);
        }
    }

    function sendMessageOnEnter(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        } else if (e.key === 'Escape') {
            setInputText('');
        }
    }

    return (
        <div className="chat-input-container">
            <input
                placeholder="Send a message to chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={sendMessageOnEnter}
                className="chat-input"
                disabled={isSending}
            />
            <button
                onClick={sendMessage}
                className="send-button"
                disabled={isSending}
            >Send</button>
        </div>
    );
}

export default ChatInput;