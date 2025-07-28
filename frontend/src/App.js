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

  // Mock chat data with diverse profiles
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'Marcus Johnson',
      lastMessage: 'Hey! How are you doing?',
      timestamp: '12:30 PM',
      unreadCount: 2,
      avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxoZWFkc2hvdHN8ZW58MHx8fHwxNzUzNjQ4NjY2fDA&ixlib=rb-4.1.0&q=85',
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
      avatar: 'https://images.unsplash.com/photo-1627161683077-e34782c24d81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxoZWFkc2hvdHN8ZW58MHx8fHwxNzUzNjQ4NjY2fDA&ixlib=rb-4.1.0&q=85',
      isOnline: false,
      messages: [
        { id: 1, text: 'Thanks for the help yesterday!', sender: 'them', timestamp: '11:45 AM' },
        { id: 2, text: 'You\'re welcome! Anytime 😊', sender: 'me', timestamp: '11:47 AM' },
      ]
    },
    {
      id: 3,
      name: 'Development Team',
      lastMessage: 'Meeting at 3 PM today',
      timestamp: '10:20 AM',
      unreadCount: 5,
      avatar: 'https://images.unsplash.com/photo-1611432579699-484f7990b127?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxoZWFkc2hvdHN8ZW58MHx8fHwxNzUzNjQ4NjY2fDA&ixlib=rb-4.1.0&q=85',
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
      name: 'David Rodriguez',
      lastMessage: 'Don\'t forget our lunch meeting',
      timestamp: 'Yesterday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxoZWFkc2hvdHN8ZW58MHx8fHwxNzUzNjQ4NjY2fDA&ixlib=rb-4.1.0&q=85',
      isOnline: false,
      messages: [
        { id: 1, text: 'Don\'t forget our lunch meeting', sender: 'them', timestamp: 'Yesterday' },
        { id: 2, text: 'I\'ll be there at 12:30!', sender: 'me', timestamp: 'Yesterday' },
      ]
    },
    {
      id: 5,
      name: 'Emma Chen',
      lastMessage: 'Let\'s catch up soon!',
      timestamp: 'Monday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxwcm9maWxlJTIwcGhvdG9zfGVufDB8fHx8MTc1MzY5MzMwM3ww&ixlib=rb-4.1.0&q=85',
      isOnline: true,
      messages: [
        { id: 1, text: 'Let\'s catch up soon!', sender: 'them', timestamp: 'Monday' },
        { id: 2, text: 'Absolutely! How about this weekend?', sender: 'me', timestamp: 'Monday' },
      ]
    },
    {
      id: 6,
      name: 'James Miller',
      lastMessage: 'Great job on the presentation!',
      timestamp: 'Sunday',
      unreadCount: 1,
      avatar: 'https://images.unsplash.com/photo-1695927621677-ec96e048dce2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxwcm9maWxlJTIwcGhvdG9zfGVufDB8fHx8MTc1MzY5MzMwM3ww&ixlib=rb-4.1.0&q=85',
      isOnline: false,
      messages: [
        { id: 1, text: 'Great job on the presentation!', sender: 'them', timestamp: 'Sunday' },
      ]
    },
    {
      id: 7,
      name: 'Ryan Thompson',
      lastMessage: 'See you at the gym tomorrow',
      timestamp: 'Saturday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1584999734482-0361aecad844?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwcm9maWxlJTIwcGhvdG9zfGVufDB8fHx8MTc1MzY5MzMwM3ww&ixlib=rb-4.1.0&q=85',
      isOnline: true,
      messages: [
        { id: 1, text: 'See you at the gym tomorrow', sender: 'them', timestamp: 'Saturday' },
        { id: 2, text: 'Sure! What time works for you?', sender: 'me', timestamp: 'Saturday' },
      ]
    },
    {
      id: 8,
      name: 'Jessica Parker',
      lastMessage: 'Thanks for the book recommendation',
      timestamp: 'Friday',
      unreadCount: 0,
      avatar: 'https://images.unsplash.com/photo-1540174401473-df5f1c06c716?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxwcm9maWxlJTIwcGhvdG9zfGVufDB8fHx8MTc1MzY5MzMwM3ww&ixlib=rb-4.1.0&q=85',
      isOnline: false,
      messages: [
        { id: 1, text: 'Thanks for the book recommendation', sender: 'them', timestamp: 'Friday' },
        { id: 2, text: 'You\'re going to love it! 📚', sender: 'me', timestamp: 'Friday' },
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