import React from 'react'
import { Link } from 'react-router-dom'

export default function Error() {
  return (
    <section className="loading loading--error">
        <p>!<br/>Erro, por favor recarregue a página,
        ou retorne a <Link to="/">página inicial</Link></p>
    </section>
  )
}
