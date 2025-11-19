import React from 'react'
import homeImg from '../assets/imgs/home-base.png'
import Arrow from '../assets/svg/Arrow';
import { Link } from 'react-router-dom';
import Error from '../components/Error'
import Loading from '../components/Loading'
import { gql, useQuery } from '@apollo/client';
import Logo from '../components/Logo'

export default function Home() {
      const GET_TEXTO = gql`
      {
        pages(where: {title: "Home"}) {
        nodes {
          content
        }
      }
    }
    `;

    const { loading, error, data } = useQuery(GET_TEXTO);

    if (error) {
        return <Error />;
    }

    if (!data && loading) {
        return <Loading />;
    }

    if (data) {
        return (
          <section className="home">
            <img src={homeImg} alt="" className="home__img" />
            <div className="home__content">
              <div className="home__col1">
                <h1 className="home__logo">
                  <Logo />
                </h1>
                <h2 className="home__headline">
                  Circulação <br/>
                  audiovisual <br/>
                  pan-amazônica
                </h2>
                {
                  window.innerWidth > 900 ? (
                    <Link to="/sobre" className="home__btn btn btn--branco">
                      <p>saiba mais</p>
                      <Arrow />
                    </Link>
                  ) : ''
                }
              </div>
              <div 
                className="home__col2"
                dangerouslySetInnerHTML={{__html:data.pages.nodes[0].content}}
              >
              </div>
              {
                window.innerWidth < 900 ? (
                  <Link to="/sobre" className="home__btn btn btn--branco">
                    <p>saiba mais</p>
                    <Arrow />
                  </Link>
                ) : ''
              }
            </div>
          </section>
        )
}
}
