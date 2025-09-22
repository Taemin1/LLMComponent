import { useState, type KeyboardEvent } from "react";
import styled from "@emotion/styled";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

const InputContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 20px 24px;
  background-color: white;
  border-top: 1px solid #e5e7eb;
  gap: 16px;
  flex-shrink: 0;
`;

const TextArea = styled.textarea`
  flex: 1;
  min-height: 20px;
  max-height: 120px;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  background-color: #f9fafb;

  &:focus {
    border-color: #007aff;
    background-color: white;
  }

  &::placeholder {
    color: #9ca3af;
  }

  &:disabled {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }
`;

const SendButton = styled.button<{ disabled: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: ${(props) => (props.disabled ? "#E5E7EB" : "#007AFF")};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  transition: background-color 0.2s;

  &:hover:not(:disabled) {
    background-color: #0056d6;
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export default function ChatInput({
  onSendMessage,
  disabled = false,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <InputContainer>
      <TextArea
        value={message}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        placeholder="메시지를 입력하세요..."
        disabled={disabled}
        rows={1}
      />
      <SendButton onClick={handleSend} disabled={disabled || !message.trim()}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </SendButton>
    </InputContainer>
  );
}
