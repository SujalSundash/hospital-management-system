import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Appointment2 from "../../assets/Appointment2.jpg";
import { IoPerson } from "react-icons/io5";
import { FaComments, FaRegHeart } from "react-icons/fa";
import { doctors, FOQ } from "../Navlinks";
import toast, { Toaster } from "react-hot-toast";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

interface FormData {
  department: string;
  doctor: string;
  name: string;
  email: string;
  phone: string;
  date: string;
}

const AppointmentForm = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    department: "",
    doctor: "",
    name: "",
    email: "",
    phone: "",
    date: "",
  });

  // Handle input & select change
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: { message?: string } = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Appointment booked successfully!");
      setFormData({
        department: "",
        doctor: "",
        name: "",
        email: "",
        phone: "",
        date: "",
      });
    } catch {
      toast.error("Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" />

      {/* Appointment Section */}
      <div className="relative min-h-screen">
        <img
          src={Appointment2}
          alt="Appointment Background"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />

        <div className="container mx-auto flex justify-end items-center min-h-screen px-4">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#2c64bc] p-6 md:p-10 text-white w-full max-w-xl shadow-lg"
          >
            <h2 className="text-2xl font-semibold mb-6">Book an Appointment</h2>

            <form onSubmit={handleSubmit}>
              {/* Department & Doctor */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="p-3 bg-white/10 border border-white/30 rounded"
                >
                  <option value="">Select Department</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedics">Orthopedics</option>
                </select>

                <select
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  required
                  className="p-3 bg-white/10 border border-white/30 rounded"
                >
                  <option value="">Select Doctor</option>
                  {doctors.map((doc, idx) => (
                    <option key={idx} value={doc.name}>
                      {doc.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Phone */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="p-3 bg-white/20 border rounded"
                />

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                  className="p-3 bg-white/20 border rounded"
                />
              </div>

              {/* Email & Date */}
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="p-3 bg-white/20 border rounded"
                />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="p-3 bg-white/20 border rounded"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#3EB7D6] p-3 font-semibold mt-4 disabled:opacity-60"
              >
                {loading ? "Booking..." : "Make an Appointment"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: <IoPerson />,
            title: "The Best Doctors",
            text: "Get the best care from top-rated professionals.",
          },
          {
            icon: <FaRegHeart />,
            title: "Care About Clients",
            text: "We treat every patient with compassion.",
          },
          {
            icon: <FaComments />,
            title: "Communication",
            text: "Transparent and clear communication.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            className="bg-white p-6 rounded-2xl shadow"
          >
            <div className="w-16 h-16 bg-[#3EB7D6] text-white flex items-center justify-center rounded-full text-2xl mb-4">
              {f.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600 text-sm">{f.text}</p>
          </motion.div>
        ))}
      </div>

      {/* FAQ */}
      <div className="container mx-auto px-4 pb-20 grid md:grid-cols-2 gap-10">
        {FOQ.map((faq, idx) => (
          <motion.div key={idx} layout className="border rounded">
            <button
              type="button"
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
              className="w-full p-4 flex justify-between"
            >
              <span>{faq.question}</span>
              <span>{activeIndex === idx ? "−" : "+"}</span>
            </button>

            <AnimatePresence>
              {activeIndex === idx && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="p-4 text-gray-600"
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default AppointmentForm;
