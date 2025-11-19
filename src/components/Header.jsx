import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo';

export default function Header() {
  const location = useLocation();

  const [showMenuButton, setShowMenuButton] = useState(window.innerWidth < 900);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleResize() {
      setShowMenuButton(window.innerWidth < 900);
    }

    window.addEventListener('resize', handleResize);

    // Limpa o event listener quando o componente é desmontado
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (
    <header className="header">
      <Link to='/' className={`header__logo ${location.pathname === '/' ? 'header__logo--act' : ''}`}>
        <Logo />
      </Link>
      {showMenuButton && (
          <button 
            className={`header__mobile-btn ${menuOpen ? 'header__mobile-btn--act' : ''}`} 
            onClick={toggleMenu}
          >
            <span className="header__mobile-btn-icon"></span>
          </button>
        )}
      <nav className={`header__nav ${menuOpen ? 'header__nav--act' : ''}`}>
        <ul className="header__menu-list">
          <li className="header__menu-item">
            <Link to='/sobre' className="header__menu-link" onClick={closeMenu}>
              Sobre nós
            </Link>
          </li>
          <li className="header__menu-item">
            <Link to='/diretors' className="header__menu-link" onClick={closeMenu}>
              Diretor_s
            </Link>
          </li>
          <li className="header__menu-item">
            <Link to='/mostras' className="header__menu-link" onClick={closeMenu}>
              Mostras
            </Link>
          </li>
          <li className="header__menu-item">
            <Link to='/textos' className="header__menu-link" onClick={closeMenu}>
              Textos
            </Link>
          </li>
          <li className="header__menu-item">
            <Link to='/acoes' className="header__menu-link" onClick={closeMenu}>
              Ações
            </Link>
          </li>
          <li className="header__menu-item">
            <Link to='/podcast' className="header__menu-link" onClick={closeMenu}>
              Podcast
            </Link>
          </li>
          {/* <li className="header__menu-item">
            <Link to='/noticias' className="header__menu-link" onClick={closeMenu}>
              Notícias
            </Link>
          </li> */}
        </ul>
      </nav>
    </header>
  )
}
