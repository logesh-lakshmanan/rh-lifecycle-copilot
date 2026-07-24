import { PageHeader } from "@/components/common/PageHeader";
import { ChatInterface } from "@/components/chat/ChatInterface";

export default function AIAssistantPage() {
  return (
    <>
      <PageHeader
        title="AI Assistant"
        description="Conversational guidance for EOL planning — sample responses only"
      />
      <ChatInterface />
    </>
  );
}
