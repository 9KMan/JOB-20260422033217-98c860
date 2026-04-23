export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-5xl font-bold mb-4">Production SaaS</h1>
        <p className="text-xl text-gray-300 mb-8">Built with Next.js, NestJS & Golang</p>
        <div className="flex gap-4 justify-center">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition">
            Get Started
          </button>
          <button className="px-6 py-3 bg-transparent border border-gray-500 hover:border-gray-400 rounded-lg font-medium transition">
            Learn More
          </button>
        </div>
      </div>
    </main>
  );
}
