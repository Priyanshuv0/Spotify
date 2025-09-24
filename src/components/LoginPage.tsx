import React, { useState } from 'react';
import { Music } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-spotify-black via-spotify-dark-gray to-spotify-gray flex items-center justify-center p-4">
      <div className="animate-fade-in">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Music className="h-12 w-12 text-spotify-green mr-3" />
            <h1 className="text-4xl font-bold text-white">Spotify</h1>
          </div>
          <p className="text-spotify-text-gray text-lg">
            To continue, log in to Spotify.
          </p>
        </div>

        <div className="bg-spotify-dark-gray p-8 rounded-2xl shadow-2xl w-full max-w-md border border-spotify-light-gray">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
                Email or username
              </label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-spotify-gray border border-spotify-light-gray rounded-lg text-white placeholder-spotify-text-gray focus:outline-none focus:ring-2 focus:ring-spotify-green focus:border-transparent transition-all duration-200"
                placeholder="Email or username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-white text-sm font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-spotify-gray border border-spotify-light-gray rounded-lg text-white placeholder-spotify-text-gray focus:outline-none focus:ring-2 focus:ring-spotify-green focus:border-transparent transition-all duration-200"
                placeholder="Password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-spotify-green text-black font-bold py-3 px-6 rounded-full hover:bg-spotify-green-dark transform hover:scale-105 transition-all duration-200 animate-pulse-green"
            >
              Log In
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="#" className="text-spotify-green hover:text-spotify-green-dark text-sm underline">
              Forgot your password?
            </a>
          </div>

          <hr className="my-6 border-spotify-light-gray" />

          <div className="text-center">
            <p className="text-spotify-text-gray text-sm">
              Don't have an account?{' '}
              <a href="#" className="text-spotify-green hover:text-spotify-green-dark underline">
                Sign up for Spotify
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;