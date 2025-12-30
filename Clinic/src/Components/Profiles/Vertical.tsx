import { FaFacebook, FaMobileAlt, FaTwitter } from "react-icons/fa";
import blue from "../../assets/blue.png";
import doctor2 from "../../assets/doctor2.jpg";
import { CiMail } from "react-icons/ci";
import { TiSocialYoutubeCircular } from "react-icons/ti";
const Vertical = () => {
  return (
    <div>
      {" "}
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover "
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto  max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">Vertical </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Vertical
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 border border-gray-300   container mx-auto max-w-7xl m-10">
        <div className="m-5">
          <img src={doctor2} alt="" />
        </div>
        <div className="m-5 col-span-3 ">
          <div className="flex justify-between border-b-1 border-gray-300 p-5">
            <div>
              <h1 className="font-light text-xl text-blue-400">Dr.Nick Sims</h1>
              <p>Gynecologist</p>
            </div>
            <div>
              <h1 className="flex items-center gap-3">
                <FaMobileAlt className="flex items-center" />
                +1-212-555-7575
              </h1>
              <p className="flex items-center gap-3">
                <CiMail className="flex items-center" />

                <a
                  href="mailto:example@gmail.com"
                  className="flex items-center"
                >
                  example@gmail.com
                </a>
              </p>{" "}
            </div>
          </div>
          <div className="mt-3 text-gray-500">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
              quisquam illum tenetur. Rem debitis, architecto ex nostrum aut
              minima, a tempore non rerum voluptatem sapiente et tempora error,
              eligendi asperiores.
            </p>
          </div>
          <div className="flex items-end justify-end gap-5">
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <FaTwitter className="flex items-center" />
            </div>
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <FaFacebook className="flex items-center" />
            </div>
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <CiMail className="flex items-center" />
            </div>
              <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <TiSocialYoutubeCircular className="flex item items-center"  />
            </div>
          </div>
        </div>
      </div>
       <div className="grid grid-cols-4 border border-gray-300   container mx-auto max-w-7xl m-10">
        <div className="m-5">
          <img src={doctor2} alt="" />
        </div>
        <div className="m-5 col-span-3 ">
          <div className="flex justify-between border-b-1 border-gray-300 p-5">
            <div>
              <h1 className="font-light text-xl text-blue-400">Dr.Nick Sims</h1>
              <p>Gynecologist</p>
            </div>
            <div>
              <h1 className="flex items-center gap-3">
                <FaMobileAlt className="flex items-center" />
                +1-212-555-7575
              </h1>
              <p className="flex items-center gap-3">
                <CiMail className="flex items-center" />

                <a
                  href="mailto:example@gmail.com"
                  className="flex items-center"
                >
                  example@gmail.com
                </a>
              </p>{" "}
            </div>
          </div>
          <div className="mt-3 text-gray-500">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quis
              quisquam illum tenetur. Rem debitis, architecto ex nostrum aut
              minima, a tempore non rerum voluptatem sapiente et tempora error,
              eligendi asperiores.
            </p>
          </div>
          <div className="flex items-end justify-end gap-5">
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <FaTwitter className="flex items-center" />
            </div>
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <FaFacebook className="flex items-center" />
            </div>
            <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <CiMail className="flex items-center" />
            </div>
              <div className="h-10 w-10 border-1 border-gray-200 flex items-center justify-center hover:bg-blue-400 hover:text-white">
              <TiSocialYoutubeCircular className="flex item items-center"  />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vertical;
