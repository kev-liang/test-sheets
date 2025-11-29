import { RefObject } from "react";
import { create } from "zustand";

interface TeleprompterStore {
  isRecording: boolean;
  scrollIntervalRef: NodeJS.Timeout | null;
  scrollPosition: number;
  setIsRecording: (isRecording: boolean) => void;
  startScrolling: (
    scrollViewRef: React.RefObject<any>,
    contentHeight: number,
    initialPosition?: number
  ) => void;
  stopScrolling: () => void;
}

export const useTeleprompterStore = create<TeleprompterStore>((set, get) => ({
  isRecording: false,
  scrollIntervalRef: null,
  scrollPosition: 0,
  setIsRecording: (_isRecording: boolean) => set({ isRecording: _isRecording }),
  startScrolling: (scrollViewRef, contentHeight, initialPosition = 0) => {
    let scrollPosition = initialPosition; // Start from current position
    const speed = 0.5;

    const scroll = () => {
      scrollPosition += speed;

      scrollViewRef.current?.scrollTo({
        y: scrollPosition,
        animated: false,
      });

      if (get().isRecording && scrollPosition < contentHeight) {
        requestAnimationFrame(scroll);
      }
    };

    set({ isRecording: true });
    requestAnimationFrame(scroll);
  },
  stopScrolling: () => {
    const { scrollIntervalRef } = get();
    if (scrollIntervalRef) {
      clearInterval(scrollIntervalRef);
    }
    set({
      scrollIntervalRef: null,
      isRecording: false,
    });
  },
}));
