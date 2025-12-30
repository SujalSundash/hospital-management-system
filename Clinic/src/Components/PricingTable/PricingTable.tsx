import blue from "../../assets/blue.png";
const PricingTable = () => {
  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Pricing Table{" "}
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / PricingTable
            </p>
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-4 md:grid-col-2 gap-10 container mx-auto max-w-7xl p-20">
        <div className="border-1 border-gray-200">
          <div className="bg-blue-400 h-13 flex items-center justify-center ">
            <h1 className="text-white ">Basic</h1>
          </div>
          <div className="bg-white h-20 flex items-center justify-center border-b-1 border-gray-200 ">
            <h1 className="text-gray-800 text-2xl ">
              <span className="font-light text-sm">$</span>100
            </h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-5 ">
            <h1 className="text-gray-500 ">WYSIWYG Editor</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Drag'n'Drop Compoesr</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">From Builder</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">2 Sliders included</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Shortcodes pack</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-12 ">
            <button className="flex items-center justify-center border-1 border-gray-200 w-30 h-10 text-gray-500 hover:bg-blue-300 hover:text-white">Purchase</button>
          </div>
        </div>
        <div className="border-1 border-gray-200">
          <div className="bg-[#2c469d] h-13 flex items-center justify-center ">
            <h1 className="text-white ">Basic</h1>
          </div>
          <div className=" h-20 flex items-center justify-center border-b-1 border-gray-200 bg-blue-400 ">
            <h1 className="text-white  text-2xl ">
              <span className="font-light text-sm ">$</span>100
            </h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-5 ">
            <h1 className="text-gray-500 ">WYSIWYG Editor</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Drag'n'Drop Compoesr</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">From Builder</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">2 Sliders included</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Shortcodes pack</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-12 ">
            <button className="flex items-center justify-center border-1 border-gray-200 w-30 h-10 text-gray-500 hover:bg-blue-300 hover:text-white">Purchase</button>
          </div>
        </div>
        <div className="border-1 border-gray-200">
          <div className="bg-blue-400 h-13 flex items-center justify-center ">
            <h1 className="text-white ">Basic</h1>
          </div>
          <div className="bg-white h-20 flex items-center justify-center border-b-1 border-gray-200 ">
            <h1 className="text-gray-800 text-2xl ">
              <span className="font-light text-sm">$</span>100
            </h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-5 ">
            <h1 className="text-gray-500 ">WYSIWYG Editor</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Drag'n'Drop Compoesr</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">From Builder</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">2 Sliders included</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Shortcodes pack</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-12 ">
            <button className="flex items-center justify-center border-1 border-gray-200 w-30 h-10 text-gray-500 hover:bg-blue-300 hover:text-white">Purchase</button>
          </div>
        </div>
        <div className="border-1 border-gray-200">
          <div className="bg-blue-400 h-13 flex items-center justify-center ">
            <h1 className="text-white ">Basic</h1>
          </div>
          <div className="bg-white h-20 flex items-center justify-center border-b-1 border-gray-200 ">
            <h1 className="text-gray-800 text-2xl ">
              <span className="font-light text-sm">$</span>100
            </h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-5 ">
            <h1 className="text-gray-500 ">WYSIWYG Editor</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Drag'n'Drop Compoesr</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">From Builder</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">2 Sliders included</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-6 ">
            <h1 className="text-gray-500 ">Shortcodes pack</h1>
          </div>
          <div className="bg-white h-10 flex items-center justify-center border-b-1 border-gray-200 p-12 ">
            <button className="flex items-center justify-center border-1 border-gray-200 w-30 h-10 text-gray-500 hover:bg-blue-300 hover:text-white">Purchase</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;
