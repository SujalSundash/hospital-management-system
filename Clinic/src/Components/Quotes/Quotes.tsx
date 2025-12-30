import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import blue from "../../assets/blue.png";
import doctor1 from "../../assets/doctor1.jpg";
import doctor2 from "../../assets/doctor2.jpg";
import doctor3 from "../../assets/doctor3.jpg";

const Quotes = () => {
  const sliderRef = useRef<Slider | null>(null);

  const next = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const previous = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
  };

  const testimonials = [
    {
      image: doctor1,
      name: "Connor Walker",
      title: "Manager",
      text: `Sed nec blandit nibh. Pellentesque commodo suscipit gravida. Sed sit amet ex sed mi dignissim elementum in ut quam. Vivamus laoreet non mauris eget mattis. Nam turpis orci, consectetur vel accumsan sed, condimentum at sapien. Nunc ut egestas neque, eu hendrerit lacus. Suspendisse fermentum congue dui nec fringilla.`,
    },
    {
      image: doctor2,
      name: "Sarah Johnson",
      title: "Developer",
      text: `Donec feugiat, risus vel suscipit finibus, libero erat suscipit massa, nec pharetra augue arcu id metus. Curabitur sed tincidunt elit.`,
    },
    {
      image: doctor3,
      name: "James Lee",
      title: "Designer",
      text: `Curabitur lacinia urna sed dui porttitor, at suscipit nisi vestibulum. Sed ac magna nec nunc pulvinar fermentum.`,
    },
  ];

  return (
    <div>
      <div
        className="relative w-full h-60 md:h-72 lg:h-80 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${blue})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center text-white px-4">
          <div className="container mx-auto max-w-7xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Testimonials
            </h1>
            <p className="text-sm md:text-base">
              <span className="text-gray-300">Home</span> / Testimonials
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto py-16 px-4 text-center">
        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((item, index) => (
            <div key={index}>
              <div className="flex flex-col items-center space-y-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-gray-500">{item.title}</p>
                <p className="text-gray-700 mt-4">{item.text}</p>
              </div>
            </div>
          ))}
        </Slider>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={previous}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            ←
          </button>
          <button
            onClick={next}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            →
          </button>
        </div>
      </div>
      <div className="container mx-auto max-w-7xl border-b-1 border-gray-200 m-10"></div>
     <div className="container mx-auto max-w-7xl px-4 py-8">
  <div className="grid grid-cols-1 md:grid-cols-2 ">
    {/* Card 1 */}
    <div className="border border-gray-200  shadow-sm p-4">
      <div className="flex items-start space-x-4">
        <img
          src={blue}
          alt="Profile"
          className="h-20 w-20 object-cover rounded-full"
        />
        <div>
          <h1 className="text-gray-700 text-base leading-relaxed">
            <span className="text-blue-300 text-3xl font-bold mr-2">"</span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            tempore deleniti porro sequi molestiae eos reprehenderit quos
            consectetur error excepturi culpa illo neque repellat similique
            velit dicta facilis, ipsum ab.
          </h1>
        </div>
      </div>
    </div>

    {/* Card 2 */}
   <div className="border border-gray-200 shadow-sm p-4">
      <div className="flex items-start space-x-4">
        <img
          src={blue}
          alt="Profile"
          className="h-20 w-20 object-cover rounded-full"
        />
        <div>
          <h1 className="text-gray-700 text-base leading-relaxed">
            <span className="text-blue-300 text-3xl font-bold mr-2">"</span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            tempore deleniti porro sequi molestiae eos reprehenderit quos
            consectetur error excepturi culpa illo neque repellat similique
            velit dicta facilis, ipsum ab.
          </h1>
        </div>
      </div>
    </div>

    {/* Card 3 */}
     <div className="border border-gray-200 shadow-sm p-4">
      <div className="flex items-start space-x-4">
        <img
          src={blue}
          alt="Profile"
          className="h-20 w-20 object-cover rounded-full"
        />
        <div>
          <h1 className="text-gray-700 text-base leading-relaxed">
            <span className="text-blue-300 text-3xl font-bold mr-2">"</span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            tempore deleniti porro sequi molestiae eos reprehenderit quos
            consectetur error excepturi culpa illo neque repellat similique
            velit dicta facilis, ipsum ab.
          </h1>
        </div>
      </div>
    </div>

    {/* Card 4 */}
     <div className="border border-gray-200 shadow-sm p-4">
      <div className="flex items-start space-x-4">
        <img
          src={blue}
          alt="Profile"
          className="h-20 w-20 object-cover rounded-full"
        />
        <div>
          <h1 className="text-gray-700 text-base leading-relaxed">
            <span className="text-blue-300 text-3xl font-bold mr-2">"</span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            tempore deleniti porro sequi molestiae eos reprehenderit quos
            consectetur error excepturi culpa illo neque repellat similique
            velit dicta facilis, ipsum ab.
          </h1>
        </div>
      </div>
    </div>
  </div>
</div>

    </div>
  );
};

export default Quotes;
