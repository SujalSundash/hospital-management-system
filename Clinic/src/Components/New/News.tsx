
const newsData = [
  {
    id: 1,
    title: "Breaking News: Technology Update",
    description: "New technology trends are changing the world rapidly.",
    category: "Technology",
  },
  {
    id: 2,
    title: "World News: Global Market",
    description: "Global markets show mixed signals this week.",
    category: "World",
  },
  {
    id: 3,
    title: "Business News: Startup Growth",
    description: "Local startups are gaining international attention.",
    category: "Business",
  },
];

export default function NewsOffice() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold text-center">News Office</h1>
      </header>

      {/* Categories */}
      <div className="flex justify-center gap-4 mt-4">
        <button className="px-4 py-2 bg-white border rounded hover:bg-blue-100">World</button>
        <button className="px-4 py-2 bg-white border rounded hover:bg-blue-100">Business</button>
        <button className="px-4 py-2 bg-white border rounded hover:bg-blue-100">Technology</button>
      </div>

      {/* News Section */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {newsData.map((news) => (
          <div key={news.id} className="bg-white rounded shadow p-4">
            <span className="text-sm text-blue-600 font-semibold">{news.category}</span>
            <h2 className="text-lg font-bold mt-2">{news.title}</h2>
            <p className="text-gray-600 mt-2 text-sm">{news.description}</p>
            <button className="mt-3 text-blue-600 text-sm font-semibold hover:underline">
              Read more
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-3">
        © 2025 News Office. All rights reserved.
      </footer>
    </div>
  );
}
