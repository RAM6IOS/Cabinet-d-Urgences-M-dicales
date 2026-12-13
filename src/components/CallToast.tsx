import type { ToastMessage } from '../types';

interface CallToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export function CallToast({ toast, onClose }: CallToastProps) {
  if (!toast) return null;

  return (
    <div
      id="call-toast"
      role="status"
      className="fixed bottom-4 right-4 z-50 max-w-sm bg-primary text-on-primary rounded-md p-gutter-md shadow-lg border border-primary-hover flex items-center gap-gutter-md"
    >
      <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
        {toast.icon}
      </span>
      <div className="flex-1">
        <p className="font-label text-label-md">{toast.title}</p>
        <p className="font-mono text-mono-md tabular-nums">{toast.detail}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer"
        className="text-primary-container hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary rounded"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  );
}
