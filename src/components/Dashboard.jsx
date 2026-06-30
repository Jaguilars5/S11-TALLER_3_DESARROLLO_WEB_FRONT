import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!user) return null;

  return (
    <div className="w-full max-w-2xl p-8 backdrop-blur-md bg-white/75 border border-white/60 rounded-3xl shadow-xl transition-all duration-500 hover:shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 pb-6 border-b border-gray-100 gap-4">
        <div>
          <h2 className="text-3xl font-light tracking-wide text-gray-800">
            ¡Hola, <span className="font-semibold text-indigo-900/70">{user.username}</span>!
          </h2>
          <p className="text-sm text-gray-500 mt-1">Panel de control de tu cuenta</p>
        </div>
        <button
          onClick={handleLogout}
          className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-pastel-pink-medium hover:bg-pastel-pink-medium/80 text-rose-700 font-medium text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          Cerrar Sesión
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white/50 border border-white/80 shadow-inner">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Información del Perfil</h3>
          <div className="space-y-4">
            <div>
              <span className="block text-xs font-medium text-gray-400">Nombre de usuario</span>
              <span className="text-base font-medium text-gray-700">{user.username}</span>
            </div>
            <div>
              <span className="block text-xs font-medium text-gray-400">Correo Electrónico</span>
              <span className="text-base font-medium text-gray-700">{user.email}</span>
            </div>
            <div>
              <span className="block text-xs font-medium text-gray-400">ID de Usuario</span>
              <span className="text-xs font-mono text-gray-500 break-all">{user.id || user._id}</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/50 border border-white/80 shadow-inner flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Estado del Sistema</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-sm text-gray-600 font-medium">Autenticación JWT activa</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-sm text-gray-600 font-medium">Conexión a MongoDB activa</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100/50">
            <p className="text-xs text-gray-400 italic">
              Sesión iniciada correctamente. Tu token JWT se ha almacenado localmente de forma segura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
