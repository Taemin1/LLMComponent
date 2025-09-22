import styled from '@emotion/styled';
import type { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
}

const MessageContainer = styled.div<{ isUser: boolean }>`
  display: flex;
  justify-content: ${props => props.isUser ? 'flex-end' : 'flex-start'};
  margin-bottom: 16px;
`;

const MessageBubble = styled.div<{ isUser: boolean }>`
  max-width: 80%;
  padding: 14px 18px;
  border-radius: 20px;
  background-color: ${props => props.isUser ? '#007AFF' : '#F1F3F5'};
  color: ${props => props.isUser ? 'white' : '#333'};
  font-size: 15px;
  line-height: 1.5;
  word-wrap: break-word;
  white-space: pre-wrap;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const Avatar = styled.div<{ isUser: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: ${props => props.isUser ? '#007AFF' : '#9CA3AF'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: 600;
  margin: ${props => props.isUser ? '0 0 0 8px' : '0 8px 0 0'};
  flex-shrink: 0;
`;

const MessageContent = styled.div<{ isUser: boolean }>`
  display: flex;
  align-items: flex-end;
  flex-direction: ${props => props.isUser ? 'row-reverse' : 'row'};
`;

const Timestamp = styled.div<{ isUser: boolean }>`
  font-size: 11px;
  color: #9CA3AF;
  margin: ${props => props.isUser ? '0 8px 0 0' : '0 0 0 8px'};
  align-self: flex-end;
`;

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <MessageContainer isUser={isUser}>
      <MessageContent isUser={isUser}>
        <Avatar isUser={isUser}>
          {isUser ? 'U' : 'AI'}
        </Avatar>
        <div>
          <MessageBubble isUser={isUser}>
            {message.content}
          </MessageBubble>
          <Timestamp isUser={isUser}>
            {formatTime(message.timestamp)}
          </Timestamp>
        </div>
      </MessageContent>
    </MessageContainer>
  );
}