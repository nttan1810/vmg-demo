'use client';

import { useExampleStore } from '@/store/example';

export function Example() {
  const { count, increment, decrement } = useExampleStore();

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={decrement}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        -
      </button>
      <span className="text-xl font-semibold">{count}</span>
      <button
        onClick={increment}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        +
      </button>
    </div>
  );
}
