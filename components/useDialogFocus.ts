import { useEffect, useRef } from "react";

// Both dialogs share the same Escape handler in ProjectModalContext.
export function useDialogFocus(open: boolean) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = document.activeElement;
    closeButtonRef.current?.focus({ preventScroll: true });

    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      // Steps mount and unmount controls, so read the current list on each Tab.
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]'
      )).filter(el => el.tabIndex >= 0 && !el.matches(":disabled") &&
        el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!(active instanceof HTMLElement) || !focusable.includes(active) ||
          active === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    document.addEventListener("keydown", keepFocus);
    return () => {
      document.removeEventListener("keydown", keepFocus);
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  return { dialogRef, closeButtonRef };
}
