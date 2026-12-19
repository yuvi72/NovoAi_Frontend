import { useState } from "react";
import ChatWindow from "./components/Chat/ChatWindow";
import Sidebar from "./components/Sidebar/Sidebar";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#212121]">
      {mobileOpen && <div onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/60 z-40 md:hidden" />}

      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main className="flex-1 min-w-0 h-full">
        <ChatWindow onMenuClick={() => setMobileOpen(true)} />
      </main>
    </div>
  );
}

export default App;
