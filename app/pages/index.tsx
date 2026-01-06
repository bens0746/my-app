"use client";

export default function IndexPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <div className="w-full max-w-md space-y-4 px-4">
        <input
          type="text"
          placeholder="Enter text..."
          className="w-full rounded border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors focus:border-gray-500 focus:ring-1 focus:ring-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-gray-600 dark:focus:ring-gray-600"
        />
        <button className="w-full rounded bg-gray-900 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 active:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200 dark:active:bg-gray-300">
          Submit
        </button>
      </div>
    </div>
  );
}

