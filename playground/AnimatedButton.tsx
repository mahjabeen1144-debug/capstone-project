'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

export type AnimatedButtonStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AnimatedButtonProps {
  onAction: () => Promise<void>;
  idleLabel?: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  className?: string;
}

const SUCCESS_RESET_MS = 2000;

const STATUS_STYLES: Record<AnimatedButtonStatus, string> = {
  idle:
    'bg-blue-600 hover:bg-blue-700 hover:scale-105 focus-visible:scale-105 focus-visible:ring-blue-400',
  loading: 'bg-blue-600 scale-95 opacity-80 cursor-wait',
  success: 'bg-emerald-600 scale-100 focus-visible:ring-emerald-400',
  error:
    'bg-red-600 hover:bg-red-700 hover:scale-105 focus-visible:scale-105 focus-visible:ring-red-400',
};

export function AnimatedButton({
  onAction,
  idleLabel = 'Submit',
  loadingLabel = 'Processing…',
  successLabel = 'Done!',
  errorLabel = 'Retry',
  className = '',
}: AnimatedButtonProps) {
  const [status, setStatus] = useState<AnimatedButtonStatus>('idle');
  const [shake, setShake] = useState(false);
  const requestIdRef = useRef(0);
  const isRunningRef = useRef(false);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResetTimeout = useCallback(() => {
    if (resetTimeoutRef.current) {
      clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearResetTimeout();
      requestIdRef.current += 1;
    };
  }, [clearResetTimeout]);

  useEffect(() => {
    if (status !== 'error') return;

    setShake(true);
    const timer = setTimeout(() => setShake(false), 450);
    return () => clearTimeout(timer);
  }, [status]);

  const runAction = useCallback(async () => {
    if (isRunningRef.current) return;

    clearResetTimeout();
    const requestId = ++requestIdRef.current;
    isRunningRef.current = true;
    setStatus('loading');

    try {
      await onAction();
      if (requestId !== requestIdRef.current) return;

      setStatus('success');
      resetTimeoutRef.current = setTimeout(() => {
        if (requestId === requestIdRef.current) {
          setStatus('idle');
        }
      }, SUCCESS_RESET_MS);
    } catch {
      if (requestId !== requestIdRef.current) return;
      setStatus('error');
    } finally {
      if (requestId === requestIdRef.current) {
        isRunningRef.current = false;
      }
    }
  }, [onAction, clearResetTimeout]);

  const isInteractive = status === 'idle' || status === 'error';
  const label =
    status === 'loading'
      ? loadingLabel
      : status === 'success'
        ? successLabel
        : status === 'error'
          ? errorLabel
          : idleLabel;

  const showIcon = status !== 'idle';

  return (
    <>
      <style>{`
        @keyframes animated-button-shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animated-button-shake {
          animation: animated-button-shake 0.45s ease-in-out;
        }
      `}</style>

      <button
        type="button"
        onClick={runAction}
        disabled={!isInteractive}
        aria-busy={status === 'loading'}
        aria-live="polite"
        className={[
          'relative inline-flex min-w-[9.5rem] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white',
          'transform transition-[transform,opacity] duration-200 ease-out will-change-transform',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed',
          STATUS_STYLES[status],
          shake && status === 'error' ? 'animated-button-shake' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span
          className={`relative flex h-4 w-4 shrink-0 items-center justify-center transition-opacity duration-200 ${
            showIcon ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          <span
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
              status === 'loading' ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          </span>

          <span
            className={`absolute inset-0 flex items-center justify-center text-base leading-none transition-[transform,opacity] duration-200 ${
              status === 'success' ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            }`}
          >
            ✓
          </span>

          <span
            className={`absolute inset-0 flex items-center justify-center text-base leading-none transition-[transform,opacity] duration-200 ${
              status === 'error' ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            }`}
          >
            !
          </span>
        </span>

        <span
          className={`transition-opacity duration-200 ${
            status === 'loading' ? 'opacity-70' : 'opacity-100'
          }`}
        >
          {label}
        </span>
      </button>
    </>
  );
}
