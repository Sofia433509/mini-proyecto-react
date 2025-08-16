import { useState, useEffect } from "react";

export default function Card() {
  const [darkMode, setDarkMode] = useState(() => {
    
    const savedTheme = localStorage.getItem('darkMode');

    return savedTheme === 'true' 

}
)


  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect (() => {
    localStorage.setItem('darkMode', darkMode)
  }
), [darkMode];

return (
  <div className={`max-w-sm mx-auto p-6 shadow-md rounded-lg mt-5 transition duration-300 ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}>
    <img
      src="https://i.pravatar.cc/150?img=3"
      alt="avatar"
      className="rounded-full w-32 h-32 mx-auto"
    />

    <h2 className="mt-4 text-2xl font-semibold text-center">
      JOSÉ GÓMEZ VILLA
    </h2>

    <p className="mt-2 text-center">
      Desarrollador de Software Front-End apasionado por React y el diseño UI/UX
    </p>

    <button onClick={toggleTheme} className={`mt-4 px-4 py-2 rounded shadow-md transition duration-300 ${darkMode ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>Cambiar a {darkMode ? "claro" : "oscuro"}</button>
  </div>
    )
}