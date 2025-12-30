import React, { useState } from "react";
import blue from "../../assets/blue.png";

interface ProductType {
  title: string;
  image: string;
  categories: string[];
  price: number;
  oldPrice?: number;
  rating?: number;
  outOfStock?: boolean;
  sale?: boolean;
}

const allProducts: ProductType[] = [
  { title: "AS-42", image: "https://via.placeholder.com/150x180", categories: ["Drugs"], price: 12, rating: 5 },
  { title: "FG-21", image: "https://via.placeholder.com/150x180", categories: ["Health"], price: 60, rating: 4 },
  { title: "JQ-28", image: "https://via.placeholder.com/150x180", categories: ["Pharmacy"], price: 55 },
  { title: "LS-8D", image: "https://via.placeholder.com/150x180", categories: ["Drugs"], price: 35 },
  { title: "PW-15", image: "https://via.placeholder.com/150x180", categories: ["Drugs"], price: 155, outOfStock: true },
  { title: "SH-01", image: "https://via.placeholder.com/150x180", categories: ["Health"], price: 65, rating: 5 },
  { title: "UA-14", image: "https://via.placeholder.com/150x180", categories: ["Health"], price: 16, oldPrice: 20, sale: true },
  { title: "YR-28", image: "https://via.placeholder.com/150x180", categories: ["Pharmacy"], price: 25, rating: 4 },
];

const categoriesList = ["Drugs", "Health", "Pharmacy"];

const Shop: React.FC = () => {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 200]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategories.length === 0 ||
      product.categories.some((cat) => selectedCategories.includes(cat));
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="text-gray-800">
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Shop</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / <span>Shop</span>
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Search Product</h3>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            <div>
              <h3 className="font-semibold mb-2">Filter by price</h3>
              <input
                type="range"
                min={0}
                max={200}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex justify-between text-sm mt-1">
                <span>£0</span>
                <span>£{priceRange[1]}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Categories</h3>
              {categoriesList.map((cat) => (
                <div key={cat} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <label className="text-sm">{cat}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Products Section */}
          <div className="md:col-span-3 space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <select className="border px-4 py-2 rounded">
                <option>Default sorting</option>
                <option>Price: low to high</option>
              </select>
              <p className="text-sm text-gray-600">
                Showing {filteredProducts.length} of {allProducts.length} results
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((p, i) => (
                <div
                  key={i}
                  className="border p-4 relative group rounded-md shadow hover:shadow-lg transition bg-white"
                >
                  <img src={p.image} alt={p.title} className="h-36 w-full object-contain mx-auto" />
                  {p.outOfStock && (
                    <span className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-0.5 text-xs rounded">
                      Out of stock
                    </span>
                  )}
                  {p.sale && (
                    <span className="absolute top-2 left-2 bg-green-600 text-white px-2 py-0.5 text-xs rounded">
                      Sale!
                    </span>
                  )}
                  <div className="text-center mt-3 space-y-1">
                    <p className="text-gray-700 font-medium">{p.title}</p>
                    <p className="text-xs text-blue-500">{p.categories.join(", ")}</p>
                    <div className="flex justify-center gap-1 text-yellow-400 text-sm">
                      {Array(5)
                        .fill(0)
                        .map((_, star) => (
                          <span key={star}>{star < (p.rating || 0) ? "★" : "☆"}</span>
                        ))}
                    </div>
                    <p className="text-lg font-semibold">
                      £{p.price.toFixed(2)}{" "}
                      {p.oldPrice && (
                        <span className="text-sm line-through text-gray-400 ml-1">
                          £{p.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <p className="col-span-full text-center text-gray-400 py-12">No products found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
