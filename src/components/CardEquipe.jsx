import React from 'react'
import sobreImg1 from '../assets/imgs/sobre-1.png'

export default function CardEquipe(props) {
  return (
    <div className="sobre__card">
        <img src={props.image} alt="" className="sobre__card-img" />
        <div className="sobre__card-content">
            <h3 className="sobre__card-nome kautiva-38">
                {props.title}
            </h3>
            <h4 className="sobre__card-funcao kautiva-38 mb-40">
                {props.funcao}
            </h4>
            <div 
                className="sobre__bio"
                dangerouslySetInnerHTML={{__html: props.content}}
            >
            </div>
        </div>
    </div>
  )
}
