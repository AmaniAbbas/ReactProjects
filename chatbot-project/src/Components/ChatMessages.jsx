import useAutoScroll from "./useAutoScroll";
import RobotProfile from '../assets/robot.png';
import HeroProfile from '../assets/userImage.png';
import './ChatMessages.css';

function ChatMessage({ message, sender }) {

    return (
        <div className={sender === 'robot' ? 'chat-message-robot' : 'chat-message-user'}>
            {sender === 'robot' && <img src={RobotProfile} className="chat-message-profile" alt="Robot" />}
            <div className="chat-message-text">
                {message}
            </div>
            {sender === 'user' && <img src={HeroProfile} className="chat-message-profile" alt="You" />}
        </div>
    );
}

function ChatMessages({ chatMessages }) {
    const chatMessagesRef = useAutoScroll(chatMessages);

    return (
        <div className="chat-messages-container" ref={chatMessagesRef}>
            {chatMessages.map((msg) => (
                <ChatMessage key={msg.id} message={msg.message} sender={msg.sender} />
            ))}
        </div>
    );
}

export default ChatMessages;