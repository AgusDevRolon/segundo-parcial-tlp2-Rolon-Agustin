import { useEffect, useState } from "react";
import Link, { useNavigate } from "react-router";


export const Navbar = () => {
  const navigate = useNavigate();
  const [userName, setUser] = useState(null);
  const logoutClick = async () => {
    try {
      await fetch("http://localhost:3000/api/logout", {
        method: "POST",
        credentials: "include"
      });

      navigate("/login");
    } catch (error) {
      console.error("error al hacer logout", error);
    }
  };

  const fetchUser = async () => {
    try{
      const res = await fetch("http://localhost:3000/api/profile", {
        credentials: "include"
      });
      if (res.ok){
        const data = await res.json();
        setUser(data.user || "Usuario");
      } else {
        console.log("error al hacer peticion", res.status);
        setUser(null)
      }
    } catch (error) {
      console.error("error para obtener el usuario", error);
      setUser(null);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
 
  // TODO: Obtener datos del usuario desde /api/profile
  // TODO: Implementar función handleLogout con POST a /api/logout usando credentials: 'include'
  // TODO: Después del logout exitoso, redireccionar a /login
  // TODO: Manejar errores apropiadamente


  return (
    <nav className="bg-gray-900 text-white h-16 left-0 right-0 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <div className="text-2xl font-bold">Superhéroes App</div>

        <div className="hidden md:flex items-center space-x-6">
          <span className="text-gray-300">
            Bienvenido,{" "}
            <span className="font-semibold text-white">{userName}</span>
          </span>

          <button
            onClick={() => {
              logoutClick();
            }}
              // TODO: Implementar handleLogout aquí
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors font-medium"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};
