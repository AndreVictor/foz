import React from 'react'
import imgTeste from '../assets/imgs/home-base.png'
import Arrow from '../assets/svg/Arrow'
import { Link } from 'react-router-dom'

export default function CardDiretores(props) {
  return (
    <Link to={`/diretors/${props.slug}`} className="diretores__card">
      <img src={props.image} alt="" className="diretores__card-img" />
      <div className="diretores__card-content">
        <h3 className="diretores__card-titulo">
          {props.title}
        </h3>
        <h4 className="diretores__card-info">
          {props.cidade}
        </h4>
        <nav className="diretores__card-btn btn btn--amarelo btn--small">
          <p>Veja mais</p>
          <Arrow />
        </nav>
      </div>
    </Link>
  )
}
