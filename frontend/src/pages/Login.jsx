import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../utils/api";
import { setAuthToken, setAuthUser } from "../utils/auth";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdminLogin = async () => {
    setLoading(true);
    setFormData({
      email: "admin@primetrade.com",
      password: "admin123",
    });

    try {
      const response = await api.post("/auth/login", {
        email: "admin@primetrade.com",
        password: "admin123",
      });

      if (response.data.status === "success") {
        setAuthToken(response.data.data.token);
        setAuthUser(response.data.data.user);
        toast.success("Admin login successful!");
        navigate("/dashboard");
      }
    } catch (error) {
      const errorCode = error.response?.data?.code;
      const errorMessage =
        error.response?.data?.message || "Admin login failed.";

      if (errorCode === "USER_NOT_FOUND") {
        toast.error(
          "Admin account not found. Please create an admin account first.",
          {
            duration: 4000,
          }
        );
      } else if (errorCode === "INVALID_CREDENTIALS") {
        toast.error(
          "Invalid admin credentials. Please use: admin@primetrade.com / admin123"
        );
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post("/auth/login", formData);

      if (response.data.status === "success") {
        setAuthToken(response.data.data.token);
        setAuthUser(response.data.data.user);
        toast.success("Login successful!");
        navigate("/dashboard");
      }
    } catch (error) {
      const errorCode = error.response?.data?.code;
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";

      if (errorCode === "USER_NOT_FOUND") {
        toast.error("User not found. Please register first.", {
          duration: 4000,
        });
        setTimeout(() => {
          if (window.confirm("Would you like to register a new account?")) {
            navigate("/register");
          }
        }, 2000);
      } else if (errorCode === "INVALID_CREDENTIALS") {
        toast.error(
          "Invalid credentials. Please check your email and password."
        );
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdminLogin}
            disabled={loading}
            className="w-full bg-gray-600 text-white py-3 rounded-lg font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Login with Admin Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
