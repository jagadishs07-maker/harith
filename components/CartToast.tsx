'use client';
import { useEffect, useRef } from 'react';

interface CartToastProps {
  message: string;
  visible: boolean;
}

export default function CartToast({ message, visible }: CartToastProps) {
  return (
    <div className={`cart-toast ${visible ? 'visible' : ''}`} role="status" aria-live="polite">
      <span className="cart-toast-dot" />
      {message}
    </div>
  );
}
