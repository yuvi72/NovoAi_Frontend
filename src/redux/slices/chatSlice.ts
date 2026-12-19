
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}

interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

interface ChatState {
  conversations: Conversation[]
  activeConversationId: string | null
}

const initialState: ChatState = {
  conversations: [],
  activeConversationId: null
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,

  reducers: {

    createConversation: (state, action: PayloadAction<Conversation>) => {
      state.conversations.unshift(action.payload)
      state.activeConversationId = action.payload.id
    },

    setActiveConversation: (state, action: PayloadAction<string | null>) => {
      state.activeConversationId = action.payload
    },

    addMessage: (
      state,
      action: PayloadAction<{ conversationId: string; message: ChatMessage }>,
    ) => {
      const { conversationId, message } = action.payload

      const conversation = state.conversations.find(
        (chat) => chat.id === conversationId
      )

      if (conversation) {
        conversation.messages.push(message)
        conversation.updatedAt = message.createdAt
      }
    },

    updateMessageContent: (
      state,
      action: PayloadAction<{
        conversationId: string
        messageId: string
        content: string
      }>,
    ) => {
      const { conversationId, messageId, content } = action.payload

      const conversation = state.conversations.find(
        (chat) => chat.id === conversationId
      )
      const message = conversation?.messages.find(
        (item) => item.id === messageId
      )

      if (message) {
        message.content = content
      }
    },

    updateConversationTitle: (
      state,
      action: PayloadAction<{ id: string; title: string }>,
    ) => {
      const { id, title } = action.payload

      const conversation = state.conversations.find(
        (chat) => chat.id === id
      )

      if (conversation) {
        conversation.title = title
      }
    },

    deleteConversation: (state, action: PayloadAction<string>) => {
      state.conversations = state.conversations.filter(
        (chat) => chat.id !== action.payload
      )

      if (state.activeConversationId === action.payload) {
        state.activeConversationId = null
      }
    }

  }
})

export const {
  createConversation,
  setActiveConversation,
  addMessage,
  updateMessageContent,
  updateConversationTitle,
  deleteConversation
} = chatSlice.actions

export default chatSlice.reducer
