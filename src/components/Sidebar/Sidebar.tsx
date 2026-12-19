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
  };

  return (
    <aside
      className={`fixed md:static inset-y-0 left-0 z-50
    h-screen shrink-0 bg-[#171717] text-white
    flex flex-col transition-all duration-300
    ${sidebarCollapsed ? "md:w-[72px]" : "md:w-[280px]"}
    w-[280px]
    ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <Sparkles size={23} className="text-violet-400" />
            <span className="font-semibold text-lg">Nova AI</span>
          </div>
        )}

        <button onClick={() => dispatch(toggleSidebarCollapse())} className="p-2 rounded-lg hover:bg-white/10 transition" title="Collapse sidebar">
          <PanelLeftClose size={20} />
        </button>

        <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 md:hidden">
          <X size={20} />
        </button>
      </div>

      {/* New Chat */}
      <div className="px-3 mt-3">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center gap-3 p-3
            rounded-xl bg-white/10 hover:bg-white/15 transition"
          title="New Chat"
        >
          <MessageSquarePlus size={19} />

          {!sidebarCollapsed && <span className="text-sm font-medium">New Chat</span>}
        </button>
      </div>

      {/* Search */}
      <div className="px-3 mt-3">
        {searchOpen && !sidebarCollapsed ? (
          <div
            className="flex items-center gap-2 bg-white/10
            rounded-lg px-3"
          >
            <Search size={17} className="text-gray-400 shrink-0" />

            <input
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chats..."
              className="w-full py-3 bg-transparent text-sm
                outline-none placeholder-gray-500"
            />

            <button
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="text-gray-400 hover:text-white"
              title="Close search"
            >
              <X size={17} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              if (sidebarCollapsed) {
                dispatch(toggleSidebarCollapse());
              } else {
                setSearchOpen(true);
              }
            }}
            className="w-full flex items-center gap-3 p-3
              rounded-xl hover:bg-white/10 transition"
            title="Search chats"
          >
            <Search size={19} />

            {!sidebarCollapsed && <span className="text-sm text-gray-400">Search chats</span>}
          </button>
        )}
      </div>

      {/* Conversation History */}
      {!sidebarCollapsed && (
        <div className="flex-1 overflow-y-auto px-3 mt-6">
          <p className="text-xs text-gray-500 px-2 mb-3">{searchQuery ? "Search results" : "Recent"}</p>

          <div className="space-y-1">
            {filteredConversations.map((chat) => (
              <div
                key={chat.id}
                className={`group flex items-center gap-2
                  rounded-lg px-2 transition
                  ${activeConversationId === chat.id ? "bg-white/10" : "hover:bg-white/10"}`}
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
                      className="min-w-0 flex-1 bg-[#303030]
                        text-white text-sm rounded px-2 py-2
                        outline-none border border-violet-500"
                    />

                    <button onClick={() => saveTitle(chat.id)} className="p-1 text-green-400 hover:text-green-300" title="Save title">
                      <Check size={16} />
                    </button>

                    <button onClick={() => setEditingId(null)} className="p-1 text-gray-400 hover:text-white" title="Cancel">
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => dispatch(setActiveConversation(chat.id))}
                      className="flex-1 min-w-0 flex items-center
                        gap-3 py-3 text-left text-sm"
                    >
                      <MessageSquare size={17} className="shrink-0 text-gray-400" />

                      <span className="truncate">{chat.title}</span>
                    </button>

                    <div
                      className="hidden group-hover:flex
                      items-center gap-1 shrink-0"
                    >
                      <button
                        onClick={() => startEditing(chat)}
                        className="p-1.5 rounded hover:bg-white/10
                          text-gray-400 hover:text-white"
                        title="Rename conversation"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        onClick={() => handleDelete(chat.id)}
                        className="p-1.5 rounded hover:bg-white/10
                          text-gray-400 hover:text-red-400"
                        title="Delete conversation"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

            {filteredConversations.length === 0 && <p className="text-xs text-gray-500 px-2 py-4">No conversations found.</p>}
          </div>
        </div>
      )}

      {/* Bottom Section */}
      <div className="p-3 border-t border-white/10">
        <button
          className="w-full flex items-center gap-3 p-3
            rounded-lg hover:bg-white/10 transition"
        >
          <Settings size={19} />

          {!sidebarCollapsed && <span className="text-sm">Settings</span>}
        </button>

        <div className="flex items-center gap-3 p-3 mt-2">
          <div
            className="w-9 h-9 shrink-0 rounded-full
            bg-violet-600 flex items-center justify-center
            font-semibold"
          >
            Y
          </div>

          {!sidebarCollapsed && (
            <div>
              <p className="text-sm font-medium">My Account</p>
              <p className="text-xs text-gray-500">Free Plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
