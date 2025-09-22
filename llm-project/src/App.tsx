import { useState, useRef, useEffect } from "react";
import styled from "@emotion/styled";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import Sidebar from "./components/Sidebar";
import type { Message } from "./types/chat";

const AppContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  background-color: #f9fafb;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  min-width: 0;
`;

const Header = styled.div`
  background-color: white;
  padding: 20px 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 600;
  color: #111827;
`;

const ChatContainer = styled.div`
  width: 100%;
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
`;

const LoadingMessage = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-bottom: 16px;
`;

const LoadingBubble = styled.div`
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  background-color: #f1f3f5;
  color: #333;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const LoadingDots = styled.div`
  display: flex;
  gap: 4px;

  div {
    width: 6px;
    height: 6px;
    background-color: #9ca3af;
    border-radius: 50%;
    animation: loading 1.4s infinite ease-in-out;

    &:nth-of-type(1) {
      animation-delay: -0.32s;
    }
    &:nth-of-type(2) {
      animation-delay: -0.16s;
    }
  }

  @keyframes loading {
    0%,
    80%,
    100% {
      transform: scale(0);
    }
    40% {
      transform: scale(1);
    }
  }
`;

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const simulateAIResponse = (userMessage: string): string => {
    const responses = [
      `"${userMessage}"에 대한 답변입니다. 어떻게 도움을 드릴까요?`,
      `좋은 질문이네요! ${userMessage}에 대해 더 자세히 설명해드릴게요.`,
      `${userMessage}와 관련해서 몇 가지 제안을 드리겠습니다.`,
      `흥미로운 주제군요. ${userMessage}에 대해 이렇게 생각해볼 수 있습니다.`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: simulateAIResponse(content),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000 + Math.random() * 2000);
  };

  return (
    <AppContainer>
      <Sidebar />
      <MainContent>
        <Header>
          <Title>AI 상담 채팅</Title>
        </Header>

        <ChatContainer ref={chatContainerRef}>
          {messages.length === 0 && (
            <div
              style={{
                textAlign: "center",
                color: "#9CA3AF",
                marginTop: "60px",
                fontSize: "18px",
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              안녕하세요! 무엇을 도와드릴까요?
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {isLoading && (
            <LoadingMessage>
              <LoadingBubble>
                AI가 답변을 생성하고 있습니다
                <LoadingDots>
                  <div></div>
                  <div></div>
                  <div></div>
                </LoadingDots>
              </LoadingBubble>
            </LoadingMessage>
          )}
        </ChatContainer>

        <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
      </MainContent>
    </AppContainer>
  );
}

export default App;
