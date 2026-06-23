import React, { useState } from 'react';

function Message() {
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const doctorReplies =[
        "Hello! How can I assist you today?",
        "I understand. Can you please provide more details about your symptoms?",
        "Based on what you've described, I recommend scheduling an appointment for a thorough examination.",
        "In the meantime, make sure to stay hydrated and get plenty of rest."
    ]
    const getRandomReply =()=>{
        const randomIndex = Math.floor(Math.random() * doctorReplies.length);
        return doctorReplies[randomIndex];
    }
    const handleMessageChange = (e) => {
        setMessage(e.target.value);
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (message.trim() === '') return;
        const newMessage = { id: Date.now(), text: message, sender: 'user' };
        setMessages([...messages, newMessage]);
        setMessage('');
        
        // Add doctor's reply
        const doctorReply = { id: Date.now() + 1, text: getRandomReply(), sender: 'doctor' };
        setMessages(prev => [...prev, doctorReply]);
    };

    return (
        <div className="message-page">
            <h1>Chat with Daktari</h1>
            <div className="messages">
                {messages.map(msg => (
                    <div key={msg.id} className={`message ${msg.sender}`}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage}>
                <div className="form-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={handleMessageChange}
                        rows="5"
                        required
                    ></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </div>
    )
}

export default Message;
