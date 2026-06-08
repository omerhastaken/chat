import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { database, auth } from "../firebase";
import { signOut } from "firebase/auth";
import { ref, push, set, onValue, limitToLast, query } from "firebase/database";

const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 800px;
  height: 85vh;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  overflow: hidden;
`;

const ChatHeader = styled.div`
  background-color: #2f3136;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  img {
    width: 35px;
    height: 35px;
    border-radius: 50%;
  }
`;

const LogoutButton = styled.button`
  background: transparent;
  color: #ff4d4d;
  border: 1px solid #ff4d4d;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: #ff4d4d;
    color: white;
  }
`;

const MessagesBox = styled.div`
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f4f6f9;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const MessageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-self: ${(props) => (props.isMe ? "flex-end" : "flex-start")};
  max-width: 70%;
`;

const SenderName = styled.span`
  font-size: 11px;
  color: #777;
  margin-bottom: 2px;
  margin-left: ${(props) => (props.isMe ? "0" : "8px")};
  margin-right: ${(props) => (props.isMe ? "8px" : "0")};
  text-align: ${(props) => (props.isMe ? "right" : "left")};
`;

const MessageBubble = styled.div`
  padding: 10px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.4;
  word-break: break-word;
  background-color: ${(props) => (props.isMe ? "#007aff" : "#ffffff")};
  color: ${(props) => (props.isMe ? "#ffffff" : "#333333")};
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  border-bottom-right-radius: ${(props) => (props.isMe ? "2px" : "18px")};
  border-bottom-left-radius: ${(props) => (props.isMe ? "18px" : "2px")};
`;

const InputArea = styled.form`
  display: flex;
  padding: 15px;
  background-color: #fff;
  border-top: 1px solid #eee;
`;

const ChatInput = styled.input`
  flex: 1;
  padding: 12px 18px;
  border: 1px solid #ddd;
  border-radius: 24px;
  outline: none;
  font-size: 14px;

  &:focus {
    border-color: #007aff;
  }
`;

const SendButton = styled.button`
  background-color: #007aff;
  color: white;
  border: none;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  margin-left: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;

  &:hover {
    background-color: #0056b3;
  }
`;

function Chats({ user }) {
  const [messages, setMessages] = useState([]);
  const [formValue, setFormValue] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const messagesRef = query(ref(database, "messages"), limitToLast(50));

    const unsubscribe = onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      const messagesData = [];
      if (data) {
        Object.keys(data).forEach((key) => {
          messagesData.push({ id: key, ...data[key] });
        });
      }
      setMessages(messagesData);

      setTimeout(
        () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }),
        100,
      );
    });

    return () => unsubscribe();
  }, []);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!formValue.trim()) return;

    try {
      const messagesRef = ref(database, "messages");
      const newMessageRef = push(messagesRef); 

      await set(newMessageRef, {
        text: formValue,
        createdAt: Date.now(),
        uid: user.uid,
        displayName: user.displayName || "Anonim",
      });

      setFormValue("");
    } catch (error) {
      console.error("Mesaj gönderilirken hata oluştu:", error);
    }
  };

  return (
    <ChatContainer>
      <ChatHeader>
        <UserInfo>
          <img
            src={user.photoURL || "https://via.placeholder.com/35"}
            alt="avatar"
          />
          <span>{user.displayName}</span>
        </UserInfo>
        <LogoutButton onClick={() => signOut(auth)}>Çıkış Yap</LogoutButton>
      </ChatHeader>

      <MessagesBox>
        {messages.map((msg) => {
          const isMe = msg.uid === user.uid;
          return (
            <MessageWrapper key={msg.id} isMe={isMe}>
              <SenderName isMe={isMe}>{msg.displayName}</SenderName>
              <MessageBubble isMe={isMe}>{msg.text}</MessageBubble>
            </MessageWrapper>
          );
        })}
        <div ref={messagesEndRef} />
      </MessagesBox>

      <InputArea onSubmit={sendMessage}>
        <ChatInput
          value={formValue}
          onChange={(e) => setFormValue(e.target.value)}
          placeholder="Mesajını yaz"
        />
        <SendButton type="submit">Gönder</SendButton>
      </InputArea>
    </ChatContainer>
  );
}

export default Chats;
