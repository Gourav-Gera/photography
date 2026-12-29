import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Full-screen dark overlay. Render it only while it is open. The native dialog
// handles Escape, keeps the focus inside and gives it back on closing.
export default function Modal({ label, onClose, className = "", children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      className={`on-dark m-auto bg-transparent p-0 text-[var(--gf-text)] backdrop:bg-black/95 ${className}`}
      {...props}
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => ref.current.close()}
          className="p-3 m-1 text-white hover:text-[var(--gf-accent)] transition-colors"
          aria-label="Close"
        >
          <X size={28} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
