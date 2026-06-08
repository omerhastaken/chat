import React from "react";
import styled from "styled-components";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

const HomeCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  text-align: center;
  max-width: 400px;
  width: 90%;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  color: #666;
  margin-bottom: 30px;
`;

const LoginButton = styled.button`
  background-color: #4285f4;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background-color: #357ae8;
  }
`;

function Login() {
  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Giriş yapılırken hata oluştu", error);
      alert(
        "Giriş başarısız oldu!",
      );
    }
  };

  return (
    <HomeCard>
      <Title>⚡ FireChat</Title>
      <Subtitle>
        Anlık mesajlaşmanın en sade hali.
      </Subtitle>
      <LoginButton onClick={loginWithGoogle}>Google ile Giriş Yap</LoginButton>
    </HomeCard>
  );
}

export default Login;
