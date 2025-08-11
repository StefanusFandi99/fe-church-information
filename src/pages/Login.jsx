import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import loginImage from '../assets/login.png';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      switch (user.role) {
        case 'ADMIN':
          navigate('/admin/dashboard');
          break;
        case 'SEKRETARIS':
          navigate('/sekretaris/dashboard');
          break;
        case 'BENDAHARA':
          navigate('/bendahara/dashboard');
          break;
        default:
          navigate('/');
          break;
      }
    } catch (error) {
      console.error('Login Error:', error);
      setErrorMessage(
        error.response?.data?.error || 'Login gagal. Periksa email dan password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
    <div className="bg-[#0e1b25] grid grid-cols-1 md:grid-cols-2 max-w-4xl w-full rounded-xl overflow-hidden shadow-lg">
      
      {/* Form */}
      <div className="p-8 md:p-10 text-white  flex flex-col justify-center">
        <div className="mb-8 text-center">
          <h1 className="text-xl font-bold text-yellow-400">
            GSPDI FILADELFIA SURO
          </h1>
          <h2 className="text-2xl font-bold mt-2">Login Admin</h2>
        </div>
    
        <form
  onSubmit={handleLogin}
  className="flex flex-col items-center gap-5 p-6"
>
  {errorMessage && (
    <div className="text-red-400 text-sm mb-2">{errorMessage}</div>
  )}

  <div className="w-100 max-w-md">
    <label className="block text-sm mb-1 ">Email</label>
    <input
      type="email"
      placeholder="Masukan email anda"
      className="w-100 px-4 py-2 rounded-2xl border border-gray-600 bg-[#162632] text-white"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />
  </div>

  <div className="w-100 max-w-md">
    <label className="block text-sm  mb-1">Password</label>
    <input
      type="password"
      placeholder="Masukan password anda"
      className="w-100 px-4 py-2 rounded-2xl border border-gray-600 bg-[#162632] text-white"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />
  </div>

  <button
    type="submit"
    disabled={loading}
    className="w-100 max-w-md bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-2xl font-semibold transition duration-200"
  >
    {loading ? 'Memproses...' : 'Masuk'}
  </button>
</form>

      </div>
  
      {/* Gambar */}
      <div className="hidden md:block">
        <img
          src={loginImage}
          alt="Login"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
  
  );
}
