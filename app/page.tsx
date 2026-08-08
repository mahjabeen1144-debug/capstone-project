import ChatInterface from "@/components/ChatInterface";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      <header className="w-full border-b border-gray-200 bg-white px-6 py-4">
        <h1 className="text-xl font-semibold text-gray-900">Capstone Dashboard</h1>
      </header>

      <div className="flex flex-1 items-center justify-center px-6 py-8">
        <ChatInterface />
      </div>

      <footer className="w-full border-t border-gray-200 bg-white px-6 py-4 text-center text-sm text-gray-500">
        <p>&copy; 2026 Capstone Project. All rights reserved.</p>
      </footer>
    </main>
  );
}