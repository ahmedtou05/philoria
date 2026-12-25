"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent, WheelEvent } from "react";

export function useGallery(total: number) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const lastWheelTime = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function navigate(step: number) {
    const nextIndex = index + step;

    if (nextIndex < 0 || nextIndex >= total) return;

    setDirection(step);
    setIndex(nextIndex);
  }

  function next() {
    navigate(1);
  }

  function previous() {
    navigate(-1);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      next();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      previous();
    }
  }

  function handleWheel(event: WheelEvent<HTMLElement>) {
    if (event.ctrlKey || event.metaKey) return;

    if (document.documentElement.scrollHeight > window.innerHeight + 2) {
      return;
    }

    const now = performance.now();

    if (now - lastWheelTime.current < 700) return;

    const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;

    if (Math.abs(delta) < 25) return;

    lastWheelTime.current = now;

    if (delta > 0) next();
    else previous();
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;

    touchStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    if (!touchStart.current || !event.isPrimary) return;

    const deltaX = event.clientX - touchStart.current.x;
    const deltaY = event.clientY - touchStart.current.y;

    touchStart.current = null;

    if (Math.abs(deltaX) < 50) return;
    if (Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX > 0) next();
    else previous();
  }

  function handlePointerCancel() {
    touchStart.current = null;
  }

  return {
    index,
    direction,
    next,
    previous,
    handleKeyDown,
    handleWheel,
    handlePointerDown,
    handlePointerUp,
    handlePointerCancel,
  };
}
