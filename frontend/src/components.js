import React, { useState, useRef, useEffect } from 'react';

// WhatsApp Sidebar Component
export const WhatsAppSidebar = ({ 
  activeTab, 
  setActiveTab, 
  chats, 
  activeChat, 
  setActiveChat,
  searchQuery,
  setSearchQuery,
  isDarkMode,
  setIsDarkMode
}) => {
  return (
    <div className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-header-left">
          <div className="profile-avatar">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw1fHxwcm9maWxlJTIwcGhvdG9zfGVufDB8fHx8MTc1MzY5MzMwM3ww&ixlib=rb-4.1.0&q=85" 
              alt="My Profile" 
            />
          </div>
        </div>
        <div className="sidebar-header-right">
          <button className="header-btn" title="Communities">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 7.5c0 3.038-2.462 5.5-5.5 5.5S5.5 10.538 5.5 7.5 7.962 2 11 2s5.5 2.462 5.5 5.5z"/>
              <path d="M16 14h.5c2.485 0 4.5 2.015 4.5 4.5v.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-.5C2 16.015 4.015 14 6.5 14H7"/>
            </svg>
          </button>
          <button className="header-btn" title="Status">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </button>
          <button className="header-btn" title="New Chat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
          </button>
          <button className="header-btn" title="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button 
          className={`nav-tab ${activeTab === 'chats' ? 'active' : ''}`}
          onClick={() => setActiveTab('chats')}
        >
          All
        </button>
        <button 
          className={`nav-tab ${activeTab === 'unread' ? 'active' : ''}`}
          onClick={() => setActiveTab('unread')}
        >
          Unread
        </button>
        <button 
          className={`nav-tab ${activeTab === 'groups' ? 'active' : ''}`}
          onClick={() => setActiveTab('groups')}
        >
          Groups
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-bar">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            type="text"
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="chat-list">
        {chats.map(chat => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={activeChat?.id === chat.id}
            onClick={() => setActiveChat(chat)}
          />
        ))}
      </div>
    </div>
  );
};

// Chat List Item Component
const ChatListItem = ({ chat, isActive, onClick }) => {
  return (
    <div className={`chat-item ${isActive ? 'active' : ''}`} onClick={onClick}>
      <div className="chat-avatar">
        <img src={chat.avatar} alt={chat.name} />
        {chat.isOnline && <div className="online-indicator"></div>}
      </div>
      <div className="chat-content">
        <div className="chat-header">
          <h3 className="chat-name">{chat.name}</h3>
          <span className="chat-time">{chat.timestamp}</span>
        </div>
        <div className="chat-preview">
          <p className="last-message">{chat.lastMessage}</p>
          {chat.unreadCount > 0 && (
            <span className="unread-badge">{chat.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
};

// Chat Area Component
export const ChatArea = ({ chat, onSendMessage, isDarkMode }) => {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat.messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (messageText.trim()) {
      onSendMessage(chat.id, messageText);
      setMessageText('');
    }
  };

  return (
    <div className="chat-area">
      {/* Chat Header */}
      <div className="chat-header-bar">
        <div className="chat-header-left">
          <div className="chat-avatar-header">
            <img src={chat.avatar} alt={chat.name} />
            {chat.isOnline && <div className="online-indicator"></div>}
          </div>
          <div className="chat-info">
            <h2 className="chat-title">{chat.name}</h2>
            <p className="chat-status">
              {chat.isOnline ? 'online' : 'last seen recently'}
            </p>
          </div>
        </div>
        <div className="chat-header-right">
          <button className="header-btn" title="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </button>
          <button className="header-btn" title="Video Call">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
          </button>
          <button className="header-btn" title="Voice Call">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
          </button>
          <button className="header-btn" title="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="messages-container">
        <div className="messages-list">
          {chat.messages.map(message => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="message-input-container">
        <form onSubmit={handleSendMessage} className="message-input-form">
          <button type="button" className="input-btn" title="Attach">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z"/>
            </svg>
          </button>
          
          <div className="message-input-wrapper">
            <input
              type="text"
              placeholder="Type a message"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="message-input"
            />
            <button type="button" className="emoji-btn" title="Emoji">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM8 18H6v-2h2v2zm0-3H6v-2h2v2zm0-3H6V9h2v3zm4 6h-2v-2h2v2zm0-3h-2v-2h2v2zm0-3h-2V9h2v3zm4 6h-2v-2h2v2zm0-3h-2v-2h2v2zm0-3h-2V9h2v3z"/>
              </svg>
            </button>
          </div>

          {messageText.trim() ? (
            <button type="submit" className="send-btn" title="Send">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          ) : (
            <button type="button" className="voice-btn" title="Voice Message">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
              </svg>
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

// Message Bubble Component
const MessageBubble = ({ message }) => {
  const isMe = message.sender === 'me';
  return (
    <div className={`message-bubble ${isMe ? 'me' : 'them'}`}>
      {message.senderName && !isMe && (
        <div className="sender-name">{message.senderName}</div>
      )}
      <div className="message-text">{message.text}</div>
      <div className="message-time">{message.timestamp}</div>
      {isMe && (
        <div className="message-status">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        </div>
      )}
    </div>
  );
};

// Welcome Screen Component
export const WelcomeScreen = ({ isDarkMode }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-image">
          <svg width="320" height="200" viewBox="0 0 320 200" fill="none">
            <circle cx="160" cy="100" r="80" fill="#25D366" opacity="0.1"/>
            <circle cx="160" cy="100" r="60" fill="#25D366" opacity="0.2"/>
            <circle cx="160" cy="100" r="40" fill="#25D366" opacity="0.3"/>
            <path d="M120 80h80v40H120z" fill="#25D366" opacity="0.8"/>
            <path d="M200 100l20 10v-20l-20 10z" fill="#25D366"/>
          </svg>
        </div>
        <h1 className="welcome-title">WhatsApp Web</h1>
        <p className="welcome-description">
          Send and receive messages without keeping your phone online.<br/>
          Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
        </p>
        <div className="welcome-features">
          <div className="feature-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z"/>
            </svg>
            <span>End-to-end encrypted</span>
          </div>
          <div className="feature-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span>Keep your phone connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};