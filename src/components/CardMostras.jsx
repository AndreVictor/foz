import React from 'react'
import { Link } from 'react-router-dom'
import Arrow from '../assets/svg/Arrow'

export default function CardMostras(props) {
  return (
    <Link to={`/mostras/${props.slug}`} className="mostras__card">
        <div className="mostras__card-header">
            <div className="mostras__card-data">
                <div className="mostras__card-estreia">
                    ESTREIA
                </div>
                <div className="mostras__card-info">
                    <h3 className="mostras__card-dia">
                        {props.data}
                    </h3>
                    <div className="mostras__card-semana">
                        {props.dia}
                    </div>
                    <h3 className="mostras__card-hora">
                        {props.horario}
                    </h3>
                </div>
            </div>
        </div>
        <h1 className="mostras__card-title">
            {props.title}
        </h1>
        <div className="mostras__card-autoria">
            <div className="mostras__card-filme">
                Filmes por
            </div>
            <div className="mostras__card-autoras">
                {
                    props.diretores.map(({title}, index) => {
                        return (
                            <span key={index}>
                                {title}
                                {index < props.diretores.length - 1 && ', '}
                            </span>
                        );
                    })
                }
            </div>
        </div>
    </Link>
  )
}
