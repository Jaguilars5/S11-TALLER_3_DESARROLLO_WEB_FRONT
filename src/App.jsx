import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from './store/authSlice';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [isRegisterView, setIsRegisterView] = useState(false);
  const dispatch = useDispatch();
  const { token, user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchUserProfile());
    }
  }, [dispatch, token, user]);

  return (
    <div className="flex-1 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-pastel-blue-medium/30 blur-3xl -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-pastel-pink-medium/30 blur-3xl -z-10"></div>
      <div className="absolute top-[40%] right-[15%] w-[300px] h-[300px] rounded-full bg-pastel-purple-medium/20 blur-3xl -z-10"></div>

      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extralight tracking-widest text-gray-800 uppercase">
          Taller <span className="font-semibold text-indigo-950/60">JWT</span>
        </h1>
        <p className="text-xs font-medium text-gray-400 tracking-wider mt-2">MongoDB • Express • React • Redux • Tailwind</p>
      </header>

      <main className="w-full flex justify-center items-center">
        {loading && !user ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="w-10 h-10 border-4 border-pastel-blue-medium border-t-pastel-purple-medium rounded-full animate-spin"></div>
            <p className="text-gray-400 text-sm font-light">Cargando sesión segura...</p>
          </div>
        ) : user ? (
          <Dashboard />
        ) : isRegisterView ? (
          <Register onToggleView={() => setIsRegisterView(false)} />
        ) : (
          <Login onToggleView={() => setIsRegisterView(true)} />
        )}
      </main>

      <footer className="mt-16 text-center text-xs text-gray-400 font-light tracking-widest">
        &copy; {new Date().getFullYear()} - Sistema de Autenticación de Usuarios.
      </footer>
    </div>
  );
}

export default App;
