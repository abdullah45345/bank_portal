"use client";

export default function MessageModal({ open, message, buttonLabel = "OK", onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-[14px] border border-[var(--line)] bg-[var(--card-bg)] p-6 shadow-2xl">
        <h3 className="text-2xl font-semibold text-[var(--text)]">Notice</h3>
        <p className="mt-3 text-base text-[#4d5669]">{message}</p>
        <div className="mt-6 flex justify-end">
          <button type="button" className="signon-btn !min-w-0 !rounded-md !px-6 !py-3 !text-base" onClick={onClose}>
            {buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
