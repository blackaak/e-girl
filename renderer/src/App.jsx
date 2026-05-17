import ChatPanel from "./components/Chat/ChatPanel";
import AvatarContainer from "./components/Avatar/AvatarContainer";
import Controls from "./components/Controls/Controls";

export default function App() {
  return (
    <div className="app">
      <div
      style={{
        color: "Black",
        padding: "20px",
      }}
    >
      <h1>AI Assistant</h1>
      <p>
        Electron + React + Ollama working.
      </p>
      <AvatarContainer />
      <ChatPanel />
      <Controls />
    </div>
    </div>
  );
}
