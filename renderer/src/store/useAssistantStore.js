import { create } from "zustand";

export const useAssistantStore = create((set) => ({
  messages: [],

  isListening: false,
  isThinking: false,
  isSpeaking: false,

  emotion: "idle",

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  setListening: (value) =>
    set({ isListening: value }),

  setThinking: (value) =>
    set({ isThinking: value }),

  setSpeaking: (value) =>
    set({ isSpeaking: value }),

  setEmotion: (emotion) =>
    set({ emotion }),
}));