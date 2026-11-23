import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllListings, deleteListing, setListingSold } from "../services/listingsService";
import ListingCard from "../components/ListingCard";
import Loader from "../components/Loader";
import Hero from "../components/Hero";

export default function Home() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [hideSold, setHideSold] = useState(false);

  useEffect(() => {
    getAllListings()
      .then(setListings)
      .catch((e) => { console.error(e); setError("Could not load listings."); })
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this listing? This cannot be undone.")) return;
    await deleteListing(id);
    setListings((prev) => prev.filter((l) => l.id !== id));
  }

  async function handleToggleSold(id, sold) {
    try {
      await setListingSold(id, sold);
      setListings((prev) => prev.map((l) => (l.id === id ? { ...l, sold } : l)));
    } catch (e) {
      console.error(e);
      alert("Could not update the item. Please try again.");
    }
  }

  const shown = listings
    .filter((l) => (l.title + " " + l.description).toLowerCase().includes(search.toLowerCase()))
    .filter((l) => !(hideSold && l.sold))
    .sort((a, b) => Number(!!a.sold) - Number(!!b.sold));

  if (loading) return <Loader text="Loading listings..." />;
  if (error) return <p className="rounded bg-red-100 p-3 text-red-700">{error}</p>;

  return (
    <div>
      <Hero search={search} setSearch={setSearch} total={listings.length} />

      <div id="listings" className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold">
          {search ? `Results for "${search}"` : "Latest items"}
        </h2>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={hideSold} onChange={(e) => setHideSold(e.target.checked)} />
          Hide sold items
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="py-10 text-center text-gray-500">No items to show.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {shown.map((l) => (
            <ListingCard
              key={l.id}
              listing={l}
              isOwner={l.ownerId === user.uid}
              onDelete={handleDelete}
              onToggleSold={handleToggleSold}
            />
          ))}
        </div>
      )}
    </div>
  );
}