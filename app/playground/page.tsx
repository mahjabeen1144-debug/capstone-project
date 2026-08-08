'use client';

import { AnimatedButton } from '@/playground/AnimatedButton';

async function fakeAsyncAction(): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error('Request failed — please try again.'));
      } else {
        resolve();
      }
    }, 1500);
  });
}

export default function PlaygroundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 py-12">
      <div className="w-full max-w-md space-y-6 rounded-xl border border-gray-200 bg-white p-8 shadow-sm text-center">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">AnimatedButton Playground</h1>
          <p className="text-sm text-gray-500">
            Simulated async action with a 20% failure rate. Click repeatedly to test
            spam-click protection, success, and retry flows.
          </p>
        </div>

        <AnimatedButton onAction={fakeAsyncAction} />

        <dl className="grid grid-cols-2 gap-3 text-left text-xs text-gray-600">
          <div className="rounded-lg bg-gray-50 p-3">
            <dt className="font-medium text-gray-900">Idle / Hover / Focus</dt>
            <dd className="mt-1">Blue button with scale-up on hover and focus ring.</dd>
          </div>
          <div className="rounded-lg bg-gray-50 p-3">
            <dt className="font-medium text-gray-900">Loading</dt>
            <dd className="mt-1">Spinner, reduced opacity, clicks ignored.</dd>
          </div>
          <div className="rounded-lg bg-gray-50 p-3">
            <dt className="font-medium text-gray-900">Success</dt>
            <dd className="mt-1">Green checkmark, auto-resets after 2s.</dd>
          </div>
          <div className="rounded-lg bg-gray-50 p-3">
            <dt className="font-medium text-gray-900">Error / Retry</dt>
            <dd className="mt-1">Red shake animation with retry label.</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
