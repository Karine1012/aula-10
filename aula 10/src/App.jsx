import './App.module.css'
import BotaoVerde from './components/BotaoVerde'
import CabecalhoLoja from './components/CabecalhoLoja'
import BotaoUniversal from './components/BotaoUniversal'
import AvisoSistema from './components/AvisoSistema'
import CrachaVisitante from './components/CrachaVisitante'
import Disjuntor from './components/Disjuntor'
import SenhaSecreta from './components/SenhaSecreta'
import CampoDigitacao from './components/CampoDigitacao'
import AcessoBancario from './components/AcessoBancario'
import ContadorDeLike from './components/ContadorDeLike'


export function App() {
  return (
    <div>
      <BotaoVerde />
      <CabecalhoLoja />
      <BotaoUniversal textoBotao="Clique aqui" />
      <AvisoSistema mensagem="Sistema em manutenção" corAlerta="red" />
      <CrachaVisitante nome="Pedro Henrique" acesso="Visitante" />
      <AcessoBancario />
      <ContadorDeLike />
      <Disjuntor />
      <SenhaSecreta/>
      <CampoDigitacao />


    </div>
  )
}

export default App