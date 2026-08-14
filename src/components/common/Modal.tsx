import type { ReactNode } from "react";

type ModalProps = {
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
};

export default function Modal({ onClose, children, maxWidth = "max-w-xl" }: ModalProps) {
  return (
    <div
      className="fixed inset-0 bg-atlas-navy/55 flex items-center justify-center p-5 z-50"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-2xl w-full ${maxWidth} max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full border border-atlas-border bg-white text-atlas-grey-text text-sm flex items-center justify-center hover:bg-atlas-grey-bg"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}