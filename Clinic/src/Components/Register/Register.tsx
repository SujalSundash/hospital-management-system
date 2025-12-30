import axios from "axios";
import { useState, type FormEvent } from "react";
// import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleRegister = async (e: FormEvent) => {
  //   e.preventDefault();
  //   setMessage("");
  //   setLoading(true);

  //   try {
  //     setLoading(true);
  //     await axios.post("http://localhost:3000/api/register", formData);
  //     navigate("/verify/:token");
  //   } catch (error: any) {
  //     if (error.response?.status === 409) {
  //       alert("Email already exists ");
  //     } else {
  //       alert("Something went wrong");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleRegister = async (e: FormEvent) => {
  e.preventDefault();
  setMessage("");
  setLoading(true);

  try {
    await axios.post("http://localhost:3000/api/register", formData);
    
    // Open Gmail in a new tab
    window.open("https://mail.google.com", "/");

    // Optionally, show a message to the user
    alert("Registration successful! Please check your Gmail to verify your account.");
  } catch (error: any) {
    if (error.response?.status === 409) {
      alert("Email already exists");
    } else {
      alert("Something went wrong");
    }
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Create Account
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-white transition
              ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
          >
            {loading && (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {message && <p className="text-center text-red-500 mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default Register;
