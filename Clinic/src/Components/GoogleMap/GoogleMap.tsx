import { RiErrorWarningFill } from "react-icons/ri";
import blue from "../../assets/blue.png";
const GoogleMap = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Google Map</h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Google Map
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 container mx-auto max-w-7xl gap-10">
        <div className=" m-10">
          <h1 className="text-xl font-light text-gray-900 ">Road map</h1>

          <div className="w-full h-80 b flex bg-gray-300 items-center justify-center text-center my-5">
            <div className="">
              <div className=" text-4xl flex items-center justify-center">
                <div>
                  <RiErrorWarningFill className="flex items-center justify-center" />
                </div>
              </div>
              <p className="font-semibold mt-2">Oops! Something went wrong.</p>
              <p className="text-xs mt-1">
                This page didn't load Google Maps correctly. See the JavaScript
                console for technical details.
              </p>
            </div>
          </div>
        </div>
        <div className=" m-10">
          <h1 className="text-xl font-light text-gray-900 ">Terrain </h1>

          <div className="w-full h-80 b flex bg-gray-300 items-center justify-center text-center my-5">
            <div className="">
              <div className=" text-4xl flex items-center justify-center">
                <div>
                  <RiErrorWarningFill className="flex items-center justify-center" />
                </div>
              </div>
              <p className="font-semibold mt-2">Oops! Something went wrong.</p>
              <p className="text-xs mt-1">
                This page didn't load Google Maps correctly. See the JavaScript
                console for technical details.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className=" border-1 border-gray-200 container mx-auto max-w-7xl m-10"></div>
      <div className="grid grid-cols-2 container mx-auto max-w-7xl gap-10">
        <div className=" m-10">
          <h1 className="text-xl font-light text-gray-900 ">Hybrid</h1>

          <div className="w-full h-80 b flex bg-gray-300 items-center justify-center text-center my-5">
            <div className="">
              <div className=" text-4xl flex items-center justify-center">
                <div>
                  <RiErrorWarningFill className="flex items-center justify-center" />
                </div>
              </div>
              <p className="font-semibold mt-2">Oops! Something went wrong.</p>
              <p className="text-xs mt-1">
                This page didn't load Google Maps correctly. See the JavaScript
                console for technical details.
              </p>
            </div>
          </div>
        </div>
        <div className=" m-10">
          <h1 className="text-xl font-light text-gray-900 ">Satellite </h1>

          <div className="w-full h-80 b flex bg-gray-300 items-center justify-center text-center my-5">
            <div className="">
              <div className=" text-4xl flex items-center justify-center">
                <div>
                  <RiErrorWarningFill className="flex items-center justify-center" />
                </div>
              </div>
              <p className="font-semibold mt-2">Oops! Something went wrong.</p>
              <p className="text-xs mt-1">
                This page didn't load Google Maps correctly. See the JavaScript
                console for technical details.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className=" border-1 border-gray-200 container mx-auto max-w-7xl m-10"></div>
      <div className="">
        <div className="w-full h-80 b flex bg-gray-300 items-center justify-center text-center my-5">
          <div className="">
            <div className=" text-4xl flex items-center justify-center">
              <div>
                <RiErrorWarningFill className="flex items-center justify-center" />
              </div>
            </div>
            <p className="font-semibold mt-2">Oops! Something went wrong.</p>
            <p className="text-xs mt-1">
              This page didn't load Google Maps correctly. See the JavaScript
              console for technical details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleMap;
