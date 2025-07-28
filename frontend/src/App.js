import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import { 
  WhatsAppSidebar, 
  ChatArea, 
  WelcomeScreen 
} from './components';

function App() {
  const [activeChat, setActiveChat] = useState(null);
  const [activeTab, setActiveTab] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Mock chat data
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'John Doe',
      lastMessage: 'Hey! How are you doing?',
      timestamp: '12:30 PM',
      unreadCount: 2,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      isOnline: true,
      messages: [
        { id: 1, text: 'Hey there! 👋', sender: 'them', timestamp: '12:28 PM' },
        { id: 2, text: 'How are you doing today?', sender: 'them', timestamp: '12:30 PM' },
      ]
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      lastMessage: 'Thanks for the help yesterday!',
      timestamp: '11:45 AM',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b95b8ab2?w=150&h=150&fit=crop&crop=face',
      isOnline: false,
      messages: [
        { id: 1, text: 'Thanks for the help yesterday!', sender: 'them', timestamp: '11:45 AM' },
        { id: 2, text: 'You\'re welcome! Anytime 😊', sender: 'me', timestamp: '11:47 AM' },
      ]
    },
    {
      id: 3,
      name: 'Team Project',
      lastMessage: 'Meeting at 3 PM today',
      timestamp: '10:20 AM',
      unreadCount: 5,
      avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&h=150&fit=crop&crop=face',
      isOnline: false,
      isGroup: true,
      messages: [
        { id: 1, text: 'Meeting at 3 PM today', sender: 'them', timestamp: '10:20 AM', senderName: 'Mike Johnson' },
        { id: 2, text: 'Got it, I\'ll be there', sender: 'me', timestamp: '10:22 AM' },
        { id: 3, text: 'Same here!', sender: 'them', timestamp: '10:25 AM', senderName: 'Lisa Chen' },
      ]
    },
    {
      id: 4,
      name: 'Mom',
      lastMessage: 'Don\'t forget dinner tonight',
      timestamp: 'Yesterday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      isOnline: false,
      messages: [
        { id: 1, text: 'Don\'t forget dinner tonight', sender: 'them', timestamp: 'Yesterday' },
        { id: 2, text: 'I\'ll be there at 7!', sender: 'me', timestamp: 'Yesterday' },
      ]
    },
    {
      id: 5,
      name: 'Alex Thompson',
      lastMessage: 'Let\'s catch up soon!',
      timestamp: 'Monday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      isOnline: true,
      messages: [
        { id: 1, text: 'Let\'s catch up soon!', sender: 'them', timestamp: 'Monday' },
        { id: 2, text: 'Absolutely! How about this weekend?', sender: 'me', timestamp: 'Monday' },
      ]
    }
  ]);

  const addMessage = (chatId, messageText) => {
    const newMessage = {
      id: Date.now(),
      text: messageText,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(prevChats => 
      prevChats.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: messageText,
            timestamp: newMessage.timestamp
          };
        }
        return chat;
      })
    );
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`app ${isDarkMode ? 'dark' : ''}`}>
      <div className="app-container">
        <WhatsAppSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          chats={filteredChats}
          activeChat={activeChat}
          setActiveChat={setActiveChat}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />
        
        {activeChat ? (
          <ChatArea
            chat={activeChat}
            onSendMessage={addMessage}
            isDarkMode={isDarkMode}
          />
        ) : (
          <WelcomeScreen isDarkMode={isDarkMode} />
        )}
      </div>
    </div>
  );
}

export default App;