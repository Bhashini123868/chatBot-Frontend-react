import ChatWidget from "./components/ChatLog";

function App() {
  return (
    <div className="App flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-700">
      <h1 className="text-4xl font-bold text-cyan-400 text-center mb-6 drop-shadow-[0_2px_8px_rgba(34,211,238,0.4)]">
        My Chatbot Application
      </h1>
      <ChatWidget />
    </div>
  );
}

export default App;