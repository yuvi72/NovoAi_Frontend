import { useState } from "react";
import { MessageSquarePlus, Search, Settings, PanelLeftClose, MessageSquare, Sparkles, Pencil, Trash2, Check, X } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";

import { toggleSidebarCollapse } from "../../redux/slices/uiSlice";

import { setActiveConversation, updateConversationTitle, deleteConversation } from "../../redux/slices/chatSlice";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const dispatch = useAppDispatch();

  const { sidebarCollapsed } = useAppSelector((state) => state.ui);
  const isCollapsed = sidebarCollapsed && !mobileOpen;

  const { conversations, activeConversationId } = useAppSelector((state) => state.chat);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const filteredConversations = conversations.filter((chat) => chat.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const startEditing = (chat: (typeof conversations)[number]) => {
    setEditingId(chat.id);
    setEditTitle(chat.title);
  };

  const saveTitle = (id: string) => {
    const title = editTitle.trim();

    if (title) {
      dispatch(updateConversationTitle({ id, title }));
    }

    setEditingId(null);
    setEditTitle("");
  };

  const handleDelete = (id: string) => {
    dispatch(deleteConversation(id));

    if (editingId === id) {
      setEditingId(null);
      setEditTitle("");
    }
  };

  const handleNewChat = () => {
    dispatch(setActiveConversation(null));
    setSearchQuery("");
    setSearchOpen(false);
    onClose();
  };

  return (
    <aside
      aria-label="Chat navigation"
      className={`fixed md:static inset-y-0 left-0 z-50
    h-[100dvh] shrink-0 app-sidebar
    flex flex-col transition-all duration-300
    ${isCollapsed ? "md:w-[72px]" : "md:w-[280px]"}
    w-[min(280px,calc(100vw-2rem))]
    ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <Sparkles size={23} className="text-violet-400" />
            <span className="font-semibold text-lg">Nova AI</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => dispatch(toggleSidebarCollapse())}
          className="app-hover hidden rounded-lg p-2 transition md:block"
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
        >
          <PanelLeftClose size={20} />
        </button>

        <button
          type="button"
          onClick={onClose}
          className="app-hover rounded-lg p-2 md:hidden"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      {/* New Chat */}
      <div className="px-3 mt-3">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center gap-3 p-3
            rounded-xl app-panel-soft app-hover-strong transition"
          title="New Chat"
        >
          <MessageSquarePlus size={19} />

          {!isCollapsed && <span className="text-sm font-medium">New Chat</span>}
        </button>
      </div>

      {/* Search */}
      <div className="px-3 mt-3">
        {searchOpen && !isCollapsed ? (
          <div
            className="app-panel-soft flex items-center gap-2
            rounded-lg px-3"
          >
            <Search size={17} className="app-muted shrink-0" />

            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats..."
              className="app-text w-full bg-transparent py-3 text-sm
                outline-none placeholder-gray-500"
            />

            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="app-muted app-hover rounded p-1"
              title="Close search"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              if (isCollapsed) {
                dispatch(toggleSidebarCollapse());
              } else {
                setSearchOpen(true);
              }
            }}
            className="w-full flex items-center gap-3 p-3
              rounded-xl app-hover transition"
            title="Search chats"
          >
            <Search size={19} />

            {!isCollapsed && <span className="app-muted text-sm">Search chats</span>}
          </button>
        )}
      </div>

      {/* Conversation History */}
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto px-3 mt-6">
          <p className="app-subtle text-xs px-2 mb-3">{searchQuery ? "Search results" : "Recent"}</p>

          <div className="space-y-1">
            {filteredConversations.map((chat) => (
              <div
                key={chat.id}
                className={`group flex items-center gap-2
                  rounded-lg px-2 transition
                  ${activeConversationId === chat.id ? "app-panel-soft" : "app-hover"}`}
              >
                {editingId === chat.id ? (
                  <>
                    <input
                      autoFocus
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveTitle(chat.id);
                        if (e.key === "Escape") setEditingId(null);
                      }}
                      className="app-panel min-w-0 flex-1
                        text-sm rounded px-2 py-2
                        outline-none border border-violet-500"
                    />

                    <button onClick={() => saveTitle(chat.id)} className="p-1 text-green-400 hover:text-green-300" title="Save title">
                      <Check size={16} />
                    </button>

                    <button onClick={() => setEditingId(null)} className="app-muted app-hover p-1" title="Cancel">
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        dispatch(setActiveConversation(chat.id));
                        onClose();
                      }}
                      className="flex-1 min-w-0 flex items-center
                        gap-3 py-3 text-left text-sm"
                    >
                      <MessageSquare size={17} className="app-muted shrink-0" />

                      <span className="truncate">{chat.title}</span>
                    </button>

                    <div className="flex shrink-0 items-center gap-1 transition-opacity md:pointer-events-none md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:opacity-100 md:focus-within:pointer-events-auto md:focus-within:opacity-100">
                      <button
                        onClick={() => startEditing(chat)}
                        className="app-muted app-hover rounded p-1.5"
                        title="Rename conversation"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(chat.id)}
                        className="app-muted app-hover rounded p-1.5 hover:text-red-400"
                        title="Delete conversation"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

            {filteredConversations.length === 0 && <p className="app-subtle text-xs px-2 py-4">No conversations found.</p>}
          </div>
        </div>
      )}

      {/* Bottom Section */}
      <div className="app-border border-t p-3">
        <button
          className="w-full flex items-center gap-3 p-3
            rounded-lg app-hover transition"
        >
          <Settings size={19} />

          {!isCollapsed && <span className="text-sm">Settings</span>}
        </button>

        <div className="flex items-center gap-3 p-3 mt-2">
          <div
            className="w-9 h-9 shrink-0 rounded-full
            bg-violet-600 flex items-center justify-center
            font-semibold"
          >
            Y
          </div>

          {!isCollapsed && (
            <div>
              <p className="text-sm font-medium">My Account</p>
              <p className="app-subtle text-xs">Free Plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
