import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Video, MoreVertical, Search, MessageSquare, X } from "lucide-react";
import axios from 'axios';
import { useAuth } from "../../context/AuthContext";
import { toast } from 'react-toastify';


const DashboardChat = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false); // Mobile state to toggle between list and chat
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    if (activeChat) {
      fetchMessages(activeChat._id);
      // Optional: Polling for new messages
      const interval = setInterval(() => fetchMessages(activeChat._id), 3000);
      return () => clearInterval(interval);
    }
  }, [activeChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await axios.get("http://localhost:5000/api/chat/contacts", config);

      console.log('User dashboard contacts:', response.data);

      if (response.data.success && response.data.contacts) {
        setContacts(response.data.contacts);
      } else {
        setContacts([]);
      }
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Failed to load contacts");
      setContacts([]);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await axios.get(`http://localhost:5000/api/chat/${userId}`, config);
      if (response.data.success) {
        setMessages(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
      toast.error("Failed to load messages");
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat) return;

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const payload = {
        receiverId: activeChat._id,
        content: newMessage
      };

      const response = await axios.post("http://localhost:5000/api/chat", payload, config);
      if (response.data.success) {
        setMessages([...messages, response.data.data]);
        setNewMessage("");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message");
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col md:flex-row gap-0 sm:gap-6 relative">
      {/* Sidebar List */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={`w-full md:w-80 flex flex-col bg-[var(--bg-primary)]/50 backdrop-blur-xl border border-[var(--text-primary)]/10 rounded-2xl overflow-hidden ${showMobileChat ? 'hidden md:flex' : 'flex'}`}
      >
        <div className="p-4 border-b border-[var(--text-primary)]/10">
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-[var(--text-secondary)]" size={18} />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)]/50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <div
              key={contact._id}
              onClick={() => {
                setActiveChat(contact);
                setShowMobileChat(true);
              }}
              className={`p-4 flex items-center gap-3 hover:bg-[var(--color-primary)]/5 cursor-pointer border-b border-[var(--text-primary)]/5 transition-colors ${activeChat?._id === contact._id ? 'bg-[var(--color-primary)]/5' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] font-bold overflow-hidden shrink-0">
                {contact.avatar ? <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" /> : contact.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-semibold text-[var(--text-primary)] text-sm truncate">{contact.name}</h4>
                  {/* <span className="text-xs text-[var(--text-secondary)]">{contact.time}</span> */}
                </div>
                <p className="text-xs text-[var(--text-secondary)] truncate">Click to chat</p>
              </div>
            </div>
          ))}
          {contacts.length === 0 && (
            <div className="p-8 text-center text-[var(--text-secondary)]">
              <MessageSquare className="mx-auto mb-2 opacity-50" />
              <p className="text-sm">No conversations yet.</p>
              <p className="text-xs mt-2">Connect with a mentor to start chatting!</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Chat Window */}
      {activeChat ? (
        <motion.div
          key={activeChat._id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex-1 flex flex-col bg-[var(--bg-primary)]/50 backdrop-blur-xl border border-[var(--text-primary)]/10 rounded-2xl overflow-hidden ${showMobileChat ? 'flex' : 'hidden md:flex'}`}
        >
          {/* Header */}
          <div className="p-3 sm:p-4 border-b border-[var(--text-primary)]/10 flex justify-between items-center bg-[var(--bg-primary)]/80">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setShowMobileChat(false)}
                className="md:hidden p-2 -ml-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X size={20} />
              </button>
              <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] font-bold overflow-hidden shrink-0">
                {activeChat.avatar ? <img src={activeChat.avatar} alt={activeChat.name} className="w-full h-full object-cover" /> : activeChat.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-[var(--text-primary)] truncate">{activeChat.name}</h3>
                <p className="text-[10px] sm:text-xs text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <button className="hidden sm:block p-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors"><Phone size={20} /></button>
              <button className="hidden sm:block p-2 text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors"><Video size={20} /></button>
              <button className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"><MoreVertical size={20} /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-[var(--bg-primary)]/30">
            {messages.map((msg, i) => {
              // Check if message sender is current user
              const senderId = msg.sender?._id || msg.sender;
              const isMe = senderId === user._id;
              return (
                <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 sm:p-3.5 rounded-2xl max-w-[85%] sm:max-w-[70%] ${isMe ? 'bg-[var(--color-primary)] text-white rounded-tr-sm' : 'bg-[var(--text-primary)]/10 text-[var(--text-primary)] rounded-tl-sm shadow-sm'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <span className={`text-[10px] block mt-1 text-right ${isMe ? ' text-white/70' : 'text-[var(--text-secondary)]'}`}>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-[var(--text-primary)]/10 bg-[var(--bg-primary)]/80">
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-[var(--bg-primary)] border border-[var(--text-primary)]/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)]/50"
              />
              <button type="submit" className="bg-[var(--color-primary)] text-white p-3 rounded-xl hover:bg-[var(--color-primary)]/90 transition-colors">
                <Send size={20} />
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-[var(--bg-primary)]/50 border border-[var(--text-primary)]/10 rounded-2xl text-[var(--text-secondary)]">
          <div className="text-center">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg">Select a contact to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardChat;
