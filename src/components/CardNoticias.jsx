import React from 'react'
import imgTeste from '../assets/imgs/home-base.png'
import Arrow from '../assets/svg/Arrow'
import { Link } from 'react-router-dom'

export default function CardNoticias() {
  return (
    <Link to='/single-noticias' className="noticias__card">
      <img src={imgTeste} alt="" className="noticias__card-img" />
      <div className="noticias__card-content">
        <h3 className="noticias__card-titulo">
          Título grande de uma notícia de exemplo para ocupar espaço
        </h3>
        <h4 className="noticias__card-info">
          Autoria, 16 de Set 2023
        </h4>
        <div className="noticias__card-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua…
        </div>
        <Link to='/' className="noticias__card-btn btn btn--branco btn--small">
          <p>Veja mais</p>
          <Arrow />
        </Link>
      </div>
    </Link>
  )
}
