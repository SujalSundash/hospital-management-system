import background from "../../assets/background.jpg";
import { testimonials } from "../Navlinks";




const Testimonials = () => {
  return (
    <div className="relative bg-fixed">
      <img
        src={background}
        alt="Background"
        className="absolute w-full h-full object-cover"
      />
      <div className="relative bg-black/40 z-10 py-16 px-4">
        <div className="text-center mb-12">
          <p className="text-lg text-white/80">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-white">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded shadow-lg overflow-hidden">
              <div className="flex items-center p-4" style={{ backgroundColor: t.bg }}>
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-16 h-16  object-cover border-2 border-white mr-4"
                />
                <div className="text-white">
                  <h3 className="font-semibold text-lg">{t.name}</h3>
                  <p className="text-sm opacity-90">{t.title}</p>
                </div>
              </div>

              <div className="p-6 text-gray-700 text-sm leading-relaxed relative">
                <span className="text-3xl text-blue-500 mr-2">“</span>
                {t.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
