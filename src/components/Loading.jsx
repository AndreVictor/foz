import React from 'react'

export default function Loading() {
  return (
    <section className="loading">
        <h2 className="loading__carregando degular-regular-120 t-upper">
            Carregando
        </h2>
        <h2 className="loading__dot loading__dot--1 degular-regular-120">
            .
        </h2>
        <h2 className="loading__dot loading__dot--2 degular-regular-120">
            .
        </h2>
        <h2 className="loading__dot loading__dot--3 degular-regular-120">
            .
        </h2>
    </section>
  )
}
