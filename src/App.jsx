import { useEffect } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

function App() {
  useEffect(() => {
    createChat({
      webhookUrl: 'https://n8n.srv888880.hstgr.cloud/webhook/ec88897d-2879-4492-b504-ac4c12a47cfd/chat',   // paste your n8n URL here
      webhookConfig: {
        method: 'POST',
        headers: {}
      },
      target: '#n8n-chat',
      mode: 'fullscreen',                // 'window' = floating bubble | 'fullscreen' = full page
      chatInputKey: 'chatInput',
      chatSessionKey: 'sessionId',
      loadPreviousSession: true,
      showWelcomeScreen: true,
      defaultLanguage: 'en',
      initialMessages: [
        'Hi there! 👋',
        'Ask me anything about your contacts database.'
      ],
      i18n: {
        en: {
          title: 'MongoDB AI Agent',
          subtitle: 'Powered by Bigcity',
          inputPlaceholder: 'Ask about your contacts...',
          getStarted: 'Start Chat',
          closeButtonTooltip: 'Close'
        }
      }
    });
  }, []);

  return <div id="n8n-chat"></div>;
}

export default App;