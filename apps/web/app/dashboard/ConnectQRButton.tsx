"use client";
export default function ConnectQRButton() {
  return (
    <button className="px-3 py-1 border rounded" onClick={() => window.dispatchEvent(new CustomEvent('open-qr'))}>
      Conectar via QR
    </button>
  );
}
