import { useEffect, useState } from "react";
import ChatWindow from "./components/Chat/ChatWindow";
import Sidebar from "./components/Sidebar/Sidebar";
import { useAppSelector } from "./redux/hooks";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useAppSelector((state) => state.ui.theme);

  useEffect(() => {
    window.localStorage.setItem("nova-ai-theme", theme);
  }, [theme]);

  return (
    <div data-theme={theme} className="app-root flex h-[100dvh] min-h-0 overflow-hidden">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main className="min-w-0 min-h-0 h-full flex-1">
        <ChatWindow onMenuClick={() => setMobileOpen(true)} />
      </main>
    </div>
  );
}

export default App;
