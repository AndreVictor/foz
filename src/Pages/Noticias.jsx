import React from 'react'
import noticiasImg1 from '../assets/imgs/noticias-1.png'
import CardNoticias from '../components/CardNoticias'

export default function Noticias() {
  return (
    <section className="noticias">
        <div className="noticias__header">
            <img src={noticiasImg1} alt="" className="noticias__img-1" />
            <img src={noticiasImg1} alt="" className="noticias__img-2" />
            <div className="noticias__header-text">
            <h2 className="noticias__headline">
              Notícias
            </h2>
            </div>
        </div>
        <div className="noticias__content-text">
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quaerat numquam nisi, expedita accusantium labore molestias dicta beatae necessitatibus. Consequatur corporis quidem sequi! Consequatur quis consequuntur iure sit reiciendis nemo vero?</p>
        </div>
        <div className="noticias__card-box">
            <CardNoticias />
            <CardNoticias />
            <CardNoticias />
            <CardNoticias />
        </div>
    </section>
  )
}
