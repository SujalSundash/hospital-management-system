import { CiZoomIn } from "react-icons/ci";
import blue from "../../assets/blue.png";
const services = [
  "Laboratory Analysis",
  "Pediatric Clinic",
  "Laryngological Clinic",
  "Outpatient Rehabilitation",
  "Gynaecological Clinic",
  "Ophthalmology Clinic",
  "Cardiac Clinic",
  "Outpatient Surgery",
];

const SearchSidebar = () => (
  <div className="space-y-6 mb-10">
    <h2 className="text-2xl font-semibold text-gray-700">Search</h2>
    <div className="relative">
      <input
        type="search"
        placeholder="Search..."
        className="pl-4 pr-10 py-2 border border-gray-300 w-full rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
        <CiZoomIn size={20} />
      </div>
    </div>

    <div className="space-y-3 text-gray-900 text-sm">
      {services.map((item, idx) => (
        <div key={idx} className="border-b border-gray-200 pb-2">
          {item}
        </div>
      ))}
    </div>
  </div>
);

const Sidebars = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Sidebars</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Sidebars
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <SearchSidebar />
          </div>

          <div></div>

          <div>
            <SearchSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebars;
