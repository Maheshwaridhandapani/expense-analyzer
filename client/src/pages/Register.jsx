import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Wallet } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to register");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neo-bg dark:bg-dark-bg transition-colors duration-200 p-4">
      <div className="max-w-md w-full card space-y-8 animate-in slide-in-from-bottom-4 duration-500 shadow-xl shadow-neo-border/50 dark:shadow-black/40">
        <div className="flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-neo-tint dark:bg-dark-border rounded-2xl flex items-center justify-center mb-6 shadow-sm">
             <Wallet className="w-8 h-8 text-neo-blue" />
          </div>
          <h2 className="text-center text-3xl font-bold text-neo-text dark:text-dark-text tracking-tight">
            Create Account
          </h2>
          <p className="mt-2 text-center text-sm text-neo-muted dark:text-dark-muted font-medium">
            Join Vault and master your money
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && <div className="text-red-500 text-sm p-3 border border-red-100 bg-red-50 dark:bg-red-500/10 dark:border-red-500/20 rounded-xl font-medium">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Full Name</label>
              <input
                type="text"
                required
                className="input-field"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Email address</label>
              <input
                type="email"
                required
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
            <label className="block text-sm font-semibold text-neo-text dark:text-gray-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="w-full btn-primary flex justify-center text-lg py-3">
            Register
          </button>
        </form>
        <div className="text-center text-sm text-neo-muted dark:text-dark-muted font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-neo-blue hover:text-neo-purple transition-colors font-semibold">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
