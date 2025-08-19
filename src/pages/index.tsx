import { useEffect, useState } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import Image from "next/image";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const checkAuth = () => {
      try {
        const authToken = localStorage.getItem("authToken");

        if (!authToken) {
          throw new Error("No authentication token found");
        }

        const parsedToken = JSON.parse(authToken);
        const isTokenValid = new Date(parsedToken.expiresAt) > new Date();

        if (!isTokenValid) {
          localStorage.removeItem("authToken");
          throw new Error("Session expired");
        }

        // Navigate to /invoice if the token is valid
        router.push("/invoice");
      } catch (error) {
        Swal.fire({
          title: "Authentication Required",
          text:
            error instanceof Error
              ? error.message
              : "Please login to access this page",
          icon: "warning",
          confirmButtonColor: "#EC4899",
        }).then(() => {
          router.push("/");
        });
      }
    };

    checkAuth();
  }, [router]);

  const handleSubmit = async () => {
    setError("");
    setIsLoading(true);

    const validCredentials = {
      email: "admin@sundarcrackers.com",
      password: "sundarcrackers3141#",
    };

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (
        email !== validCredentials.email ||
        password !== validCredentials.password
      ) {
        throw new Error("Invalid email or password");
      }

      // Create auth token with expiration (7 days from now)
      const authToken = {
        token: "sample-auth-token",
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      };

      // Store in localStorage
      localStorage.setItem("authToken", JSON.stringify(authToken));

      // Show success message
      await Swal.fire({
        title: "Login Successful!",
        text: "You are being redirected to the dashboard",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });

      // Redirect to invoice page
      router.push("/invoice");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      await Swal.fire({
        title: "Login Failed",
        text: message,
        icon: "error",
        confirmButtonColor: "#EC4899",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-500 to-gray-600 rounded-2xl mb-4 shadow-lg">
              <Image
                src="/assets/logo.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
                width={1000}
                height={100}
              />
              <LogIn className="w-8 h-8 text-white hidden" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          {/* Login Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-6"
          >
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700 block"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail
                    className={`h-5 w-5 ${
                      error ? "text-red-400" : "text-gray-900"
                    }`}
                  />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border ${
                    error ? "border-red-300" : "border-gray-300"
                  } rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm`}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700 block"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock
                    className={`h-5 w-5 ${
                      error ? "text-red-400" : "text-gray-900"
                    }`}
                  />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 border ${
                    error ? "border-red-300" : "border-gray-300"
                  } rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm`}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-red-500 text-sm p-3 bg-red-50 rounded-lg flex items-center">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-gray-600 to-gray-600 text-white py-3 px-4 rounded-xl font-semibold text-base hover:from-gray-700 hover:to-gray-700 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  Signing in...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <LogIn className="w-5 h-5 mr-2" />
                  Sign In
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
