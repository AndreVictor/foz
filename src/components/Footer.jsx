import React from 'react';
import logos from '../assets/imgs/foz-logos.png';
import logosMobile from '../assets/imgs/logo-mobile.png';

export default function Footer() {
  return (
    <footer className="footer">
      {
        window.innerWidth < 900 ? (
          <img src={logosMobile} alt="" className="footer__logos" />  
        ) : (
          <img src={logos} alt="" className="footer__logos" />
        )
      }
    </footer>
  )
}
