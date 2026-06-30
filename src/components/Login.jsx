import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../store/authSlice';

const Login = ({ onToggleView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      dispatch(loginUser({ email, password }));
    }
  };

  return (
    <div className="w-full max-w-md p-8 backdrop-blur-md bg-white/75 border border-white/60 rounded-3xl shadow-xl transition-all duration-500 hover:shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-light tracking-wide text-gray-800">Bienvenido</h2>
        <p className="text-sm text-gray-500 mt-2">Inicia sesión en tu cuenta</p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-pastel-pink-medium/30 border border-pastel-pink-medium/50 text-rose-700 text-sm text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pastel-blue-medium focus:ring-2 focus:ring-pastel-blue-medium/30 transition-all"
            placeholder="ejemplo@correo.com"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Contraseña
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pastel-blue-medium focus:ring-2 focus:ring-pastel-blue-medium/30 transition-all"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-pastel-blue-medium to-pastel-purple-medium hover:from-pastel-blue-medium/80 hover:to-pastel-purple-medium/80 text-gray-800 font-medium tracking-wide shadow-sm hover:shadow transition-all duration-300 disabled:opacity-50 cursor-pointer"
        >
          {loading ? 'Iniciando sesión...' : 'Ingresar'}
        </button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          ¿No tienes una cuenta?{' '}
          <button
            onClick={onToggleView}
            className="text-gray-800 font-semibold hover:underline bg-transparent border-none cursor-pointer"
          >
            Regístrate aquí
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
