import { useAssistantStore } from "../../store/useAssistantStore";

export default function ChatPanel() {
  const messages = useAssistantStore((s) => s.messages);

  return (
    <div className="chat-panel">
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.role}`}>
          {msg.content}
        </div>
      ))}
    </div>
  );
}