import styled from '@emotion/styled';

const SidebarContainer = styled.div`
  width: 280px;
  height: 100vh;
  background-color: #1f2937;
  color: white;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #374151;
`;

const SidebarHeader = styled.div`
  padding: 20px;
  border-bottom: 1px solid #374151;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Logo = styled.div`
  width: 32px;
  height: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 16px;
`;

const SidebarTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
`;

const MenuSection = styled.div`
  padding: 20px 0;
  border-bottom: 1px solid #374151;
`;

const MenuTitle = styled.h3`
  margin: 0 0 12px 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  color: #9ca3af;
  letter-spacing: 0.5px;
`;

const MenuItem = styled.div<{ active?: boolean }>`
  padding: 12px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  background-color: ${props => props.active ? '#374151' : 'transparent'};
  color: ${props => props.active ? '#ffffff' : '#d1d5db'};
  transition: all 0.2s ease;

  &:hover {
    background-color: #374151;
    color: #ffffff;
  }
`;

const MenuIcon = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
`;

const ConversationsList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
`;

const ConversationItem = styled.div<{ active?: boolean }>`
  padding: 12px 20px;
  cursor: pointer;
  background-color: ${props => props.active ? '#374151' : 'transparent'};
  color: ${props => props.active ? '#ffffff' : '#d1d5db'};
  border-left: ${props => props.active ? '3px solid #667eea' : '3px solid transparent'};
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 4px;

  &:hover {
    background-color: #374151;
    color: #ffffff;
  }
`;

const ConversationTitle = styled.div`
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ConversationTime = styled.div`
  font-size: 12px;
  color: #9ca3af;
`;

const NewChatButton = styled.button`
  margin: 16px 20px;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }
`;

export default function Sidebar() {
  const conversations = [
    { id: 1, title: "프로젝트 아이디어 논의", time: "2분 전", active: true },
    { id: 2, title: "React 컴포넌트 최적화", time: "1시간 전", active: false },
    { id: 3, title: "데이터베이스 설계 질문", time: "3시간 전", active: false },
    { id: 4, title: "API 연동 관련 문의", time: "어제", active: false },
    { id: 5, title: "코드 리뷰 요청", time: "어제", active: false },
  ];

  return (
    <SidebarContainer>
      <SidebarHeader>
        <Logo>AI</Logo>
        <SidebarTitle>AI Assistant</SidebarTitle>
      </SidebarHeader>

      <NewChatButton>
        <span>+</span>
        새로운 대화
      </NewChatButton>

      <MenuSection>
        <MenuTitle>메뉴</MenuTitle>
        <MenuItem active>
          <MenuIcon>💬</MenuIcon>
          채팅
        </MenuItem>
        <MenuItem>
          <MenuIcon>📁</MenuIcon>
          저장된 대화
        </MenuItem>
        <MenuItem>
          <MenuIcon>⚙️</MenuIcon>
          설정
        </MenuItem>
      </MenuSection>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <MenuTitle style={{ margin: '0 0 12px 20px' }}>최근 대화</MenuTitle>
        <ConversationsList>
          {conversations.map((conversation) => (
            <ConversationItem key={conversation.id} active={conversation.active}>
              <ConversationTitle>{conversation.title}</ConversationTitle>
              <ConversationTime>{conversation.time}</ConversationTime>
            </ConversationItem>
          ))}
        </ConversationsList>
      </div>
    </SidebarContainer>
  );
}