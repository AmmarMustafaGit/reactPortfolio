import "./header.css";
import { useState, useEffect } from "react";

export default function Header() {
  const [showModal, setShowModal] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem("currentMode");
      return savedTheme === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("light", theme === "light");

    try {
      localStorage.setItem("currentMode", theme);
    } catch {''}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="flex">
      <button className="icon-menu menu flex" onClick={() => setShowModal(true)} />
      <div />
      <nav>
        <ul className="flex">
          <li><a href="">About</a></li>
          <li><a href="">Articles</a></li>
          <li><a href="">Projects</a></li>
          <li><a href="">Speaking</a></li>
          <li><a href="">Uses</a></li>
        </ul>
      </nav>
      <button onClick={toggleTheme} className="mode flex">
        {theme === "dark" ? <span className="icon-moon-o" /> : <span className="icon-sun" />}
      </button>
      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <p>Navigation</p>
              <button className="icon-close" onClick={() => setShowModal(false)} />
            </li>
            <li><a href="">About</a></li>
            <li><a href="">Articles</a></li>
            <li><a href="">Projects</a></li>
            <li><a href="">Speaking</a></li>
            <li><a href="">Uses</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
