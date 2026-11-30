import { useEffect } from "react";

/**
 * Site-wide content protection:
 * - Disables right-click context menu
 * - Prevents image dragging
 * - Prevents drag-select of images
 *
 * Note: This is a soft deterrent only. Determined users can still access
 * content via DevTools or by disabling JavaScript.
 */
export default function ProtectContent() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "IMG" || target.closest("img"))) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
