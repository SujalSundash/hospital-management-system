import { FaFacebookF, FaPinterestP, FaTwitter } from "react-icons/fa";
import blue from "../../assets/blue.png";
const SocialSharing = () => {
  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Social Sharing
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Social Sharing
            </p>
          </div>
        </div>
      </div>
      <div className="container mx-auto  max-w-7xl m-10">
        <h1 className="text-3xl m-10">Social Sharing Horizontal</h1>
        <div className="grid grid-cols-2 flex-col">
          <div className="grid grid-cols-3 sm:grid-cols-3 gap-10">
            <div className="border-1 h-15 border-gray-200 flex items-center justify-center gap-1.5">
              <FaTwitter className="flex items-center justify-center" />

              <button>Twitter</button>
            </div>
            <div className="border-1 h-15 border-gray-200 flex items-center justify-center gap-1.5">
              <FaPinterestP className="flex items-center justify-center" />

              <button>Pinterest</button>
            </div>
            <div className="border-1 h-15 border-gray-200 flex items-center justify-center gap-1.5">
              <FaFacebookF className="flex items-center justify-center" />

              <button>Facebook</button>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl mt-10">
        <h1 className="text-3xl m-10">Social Sharing Vertical</h1>
        <div className="border-1 h-15 w-50 mb-10 border-gray-200 flex items-center justify-center gap-1.5">
          <FaTwitter className="flex items-center justify-center" />

          <button>Twitter</button>
        </div>
        <div className="border-1 h-15 w-50 mb-10 border-gray-200 flex items-center justify-center gap-1.5">
          <FaPinterestP className="flex items-center justify-center" />

          <button>Pinterest</button>
        </div>
        <div className="border-1 h-15 w-50 mb-10 border-gray-200 flex items-center justify-center gap-1.5">
          <FaFacebookF className="flex items-center justify-center" />

          <button>Facebook</button>
        </div>
      </div> 
      
    </div>
  );
};

export default SocialSharing;
