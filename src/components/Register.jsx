import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../store/authSlice';

const Register = ({ onToggleView }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (password !== confirmPassword) {
      setValidationError('Las contraseñas no coinciden');
      return;
    }

    if (password.length < 6) {
      setValidationError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    dispatch(registerUser({ username, email, password }));
  };

  return (
    <div className="w-full max-w-md p-8 backdrop-blur-md bg-white/75 border border-white/60 rounded-3xl shadow-xl transition-all duration-500 hover:shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-light tracking-wide text-gray-800">Crea tu Cuenta</h2>
        <p className="text-sm text-gray-500 mt-2">Regístrate para comenzar</p>
      </div>

      {(error || validationError) && (
        <div className="mb-6 p-4 rounded-xl bg-pastel-pink-medium/30 border border-pastel-pink-medium/50 text-rose-700 text-sm text-center">
          {validationError || error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Nombre de Usuario
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pastel-blue-medium focus:ring-2 focus:ring-pastel-blue-medium/30 transition-all"
            placeholder="usuario123"
          />
        </div>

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
            placeholder="Min. 6 caracteres"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Confirmar Contraseña
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-pastel-blue-medium focus:ring-2 focus:ring-pastel-blue-medium/30 transition-all"
            placeholder="Repite tu contraseña"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-pastel-purple-medium to-pastel-pink-medium hover:from-pastel-purple-medium/80 hover:to-pastel-pink-medium/80 text-gray-800 font-medium tracking-wide shadow-sm hover:shadow transition-all duration-300 disabled:opacity-50 cursor-pointer"
        >
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          ¿Ya tienes una cuenta?{' '}
          <button
            onClick={onToggleView}
            className="text-gray-800 font-semibold hover:underline bg-transparent border-none cursor-pointer"
          >
            Inicia sesión
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
