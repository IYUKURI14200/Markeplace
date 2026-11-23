export default function Hero({ search, setSearch, total }) {
  const chips = ["Phone", "Laptop", "Furniture", "Shoes", "TV"];

  function handleSubmit(e) {
    e.preventDefault();
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  }

  const features = [
    { icon: "✅", title: "Real sellers", text: "Every seller has a registered account." },
    { icon: "💬", title: "Contact directly", text: "Email or call the seller, no middleman." },
    { icon: "🆓", title: "Free to post", text: "List your items in less than a minute." },
  ];

  return (
    <section className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 via-white to-orange-50 shadow">
      <div className="px-4 py-8 text-center sm:px-8">
        <h1 className="text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Buy and sell anything, <span className="text-blue-600">near you</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600 sm:text-base">
          Browse {total} {total === 1 ? "item" : "items"} from people in your community, or post your own in seconds.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-2xl items-center gap-2 rounded-full border-2 border-blue-500 bg-white p-1.5 shadow-md"
        >
          <span className="pl-3 text-lg">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="What are you looking for?"
            className="min-w-0 flex-1 bg-transparent px-2 py-2 outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="px-2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          <button className="rounded-full bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700">
            Search
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
          <span className="text-gray-500">Popular:</span>
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => setSearch(c)}
              className="rounded-full border border-gray-300 bg-white px-3 py-1 text-gray-700 hover:border-blue-500 hover:text-blue-600"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-px border-t bg-gray-200 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="flex items-start gap-3 bg-white/80 p-4 text-left">
            <span className="text-2xl">{f.icon}</span>
            <div>
              <p className="font-semibold text-gray-900">{f.title}</p>
              <p className="text-sm text-gray-600">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}