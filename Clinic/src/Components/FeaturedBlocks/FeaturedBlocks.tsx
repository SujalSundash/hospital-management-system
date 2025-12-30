import blue from "../../assets/blue.png";
import background from "../../assets/background.jpg";

const FeaturedBlocks = () => {
  return (
    <div className="text-gray-800">
      {/* Hero Section */}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Client</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Client
            </p>
          </div>
        </div>
      </div>

      <div className="relative w-full h-60 md:h-[500px] lg:h-[500px] mt-10 container mx-auto rounded-sm m-10">
        <img
          src={background}
          alt="featured"
          className="object-cover w-full h-full rounded-sm"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center h-full">
          <div className="container mx-auto h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 text-white h-full rounded-l-sm">
              <div className="bg-blue-500/50 p-6  shadow-lg h-full">
                <h1 className="text-3xl font-semibold mb-2">
                  Creative Elements
                </h1>
                <p className=" leading-relaxed mt-10">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quisquam voluptas inventore aspernatur, aliquam omnis quo
                  libero ducimus esse! Officiis eaque nihil reiciendis dolore
                  laudantium tempore quidem sint illo, porro iure. Lorem ipsum
                  dolor, sit amet consectetur adipisicing elit. Quae eum tempore
                  corporis distinctio sequi aperiam tempora, impedit veniam,
                  odit inventore culpa cupiditate eveniet quis autem laborum ad
                  esse atque ea!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b-1 border-gray-200 container mx-auto m-15"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto p-10">
        {[
          {
            title: "Fully Responsive",
            description:
              "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
          },
          {
            title: "Free Plugins Included",
            description:
              "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
          },
          {
            title: "Extensive Documentation",
            description:
              "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-gray-100 p-8 rounded shadow-md flex flex-col justify-between"
          >
            <h2 className="text-2xl font-semibold mb-4">{item.title}</h2>
            <p className="text-gray-600 mb-6 text-xl">{item.description}</p>
            <button className="border border-gray-300 w-40 px-6 py-2 bg-white hover:bg-gray-200 transition">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedBlocks;
