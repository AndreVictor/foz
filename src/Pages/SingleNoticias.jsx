import React from 'react'
import imgTeste from '../assets/imgs/home-base.png'

export default function SingleNoticias() {
  return (
    <section className="singleNoticias">
      <div className="singleNoticias__header">
        <img src={imgTeste} alt="" className="singleNoticias__img" />
        <div className="singleNoticias__header-content">
          <h2 className="singleNoticias__title">
            Título de notícia bem grandão para ocupar bastante espaço e conseguir dimensionar como o cabeçalho se comportará nessa situação
          </h2>
          <h3 className="singleNoticias__info">
            Autoria autoria, 16 de Set 2024
          </h3>
        </div>
      </div>
      <div className="singleNoticias__text">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit at totam numquam accusantium similique aliquam facilis eos obcaecati provident quasi mollitia, animi accusamus iste ea recusandae rem optio id autem!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit at totam numquam accusantium similique aliquam facilis eos obcaecati provident quasi mollitia, animi accusamus iste ea recusandae rem optio id autem!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit at totam numquam accusantium similique aliquam facilis eos obcaecati provident quasi mollitia, animi accusamus iste ea recusandae rem optio id autem!</p>
      </div>
    </section>
  )
}
