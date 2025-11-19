import { ApolloProvider } from '@apollo/client';
import { client } from '../src/data/urlGraphql';
import { Route, Routes } from 'react-router-dom';
import '../src/assets/styles/main.scss';
import ScrollToTop from '../src/data/ScrollToTop'
import Footer from '../src/components/Footer'

import Home from '../src/Pages/Home'
import Header from './components/Header';
import Sobre from './Pages/Sobre';
import Diretores from './Pages/Diretores';
import Noticias from './Pages/Noticias';
import SingleDiretor from './Pages/SingleDiretor';
import SingleNoticias from './Pages/SingleNoticias';
import Mostras from './Pages/Mostras';
import SingleMostra from './Pages/SingleMostra';
import SingleFilmes from './Pages/SingleFilmes';
import Textos from './Pages/Textos';
import SingleTextos from './Pages/SingleTextos';
import Acoes from './Pages/Acoes';
import SingleAcoes from './Pages/SingleAcoes';
import Podcast from './Pages/Podcast';
import SinglePodcast from './Pages/SinglePodcast';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <ApolloProvider client={client}>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home /> } />
          <Route path="/sobre" element={<Sobre /> } />
          <Route path="/diretors" element={<Diretores /> } />
          <Route path="/diretors/:diretors" element={<SingleDiretor /> } />
          <Route path="/noticias" element={<Noticias /> } />
          <Route path="/single-noticias" element={<SingleNoticias /> } />
          <Route path="/Mostras" element={<Mostras /> } />
          <Route path="/mostras/:mostra" element={<SingleMostra /> } />
          <Route path="/obras/:obra" element={<SingleFilmes /> } />
          <Route path="/Textos" element={<Textos /> } />
          <Route path="/textos/:texto" element={<SingleTextos /> } />
          <Route path="/Acoes" element={<Acoes /> } />
          <Route path="/acoes/:acoes" element={<SingleAcoes /> } />
          <Route path="/podcast" element={<Podcast /> } />
          <Route path="/podcast/:podcast" element={<SinglePodcast /> } />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </ApolloProvider>
  )
}

export default App
