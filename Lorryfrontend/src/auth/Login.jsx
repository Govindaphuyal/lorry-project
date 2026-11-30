import { useState } from "react";
import axios from "axios";
import  {useNavigate }from "react-router-dom"; // 1. Imported Link and useNavigate

export default function Login() {
  const navigate = useNavigate(); // 2. Hook for programmatic redirect

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    localStorage.setItem("token", data.token);

    alert("Login Successful!");

    navigate("/admin");
  } catch (err) {
    alert(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md space-y-4 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        {/* 4. Flex container with space-x-2 to keep buttons cleanly separated */}
        <div className="flex space-x-2 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-1/2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-blue-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          
          {/* 5. Replaced the broken <a> tag with a proper react-router-dom <Link> */}
          <Link
            to="/admin/register"
            className="w-1/2 bg-gray-600 text-white p-2 rounded hover:bg-gray-700 text-center block"
          >
            Register
          </Link>
        </div>
      </form>
    </div>
  );
}