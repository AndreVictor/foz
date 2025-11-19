import React from 'react'
import imgTeste from '../assets/imgs/home-base.png'
import Arrow from '../assets/svg/Arrow'
import { Link } from 'react-router-dom'

export default function CardObra(props) {
  return (
    <Link to={`/obras/${props.slug}`} className="filme__card">
      <img src={props.image} alt="" className="filme__card-img" />
      <div className="filme__card-content">
        <h3 className="filme__card-titulo">
          {props.title}
        </h3>
        <h4 className="filme__card-info">
          {props.fichaTec}
        </h4>
        <div 
          className="filme__card-text"
          dangerouslySetInnerHTML={{__html:props.excerpt}}
        >  
        </div>
        <nav className="filme__card-btn btn btn--branco btn--small">
          <p>Assitir</p>
          <Arrow />
        </nav>
      </div>
    </Link>
  )
}
