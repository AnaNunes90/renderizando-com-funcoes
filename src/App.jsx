import React from 'react'
import CelciusParaFahrenheit from './components/CelciusParaFahrenheit'
import FahrenheitParaCelsius from './components/FahrenheitParaCelsius'
import MilhasParaQuilometro from './components/MilhasParaQuilometro'
import QuilometroParaMilhas from './components/QuilometroParaMilhas'
import Livro from './components/Livro'
import RenderizandoComFuncoes from './components/RenderizandoComFuncoes'

const App = () => {

  return (
    <div>
      
      <CelciusParaFahrenheit celsius={10}/>
      <FahrenheitParaCelsius farenheit={142}/>
      <MilhasParaQuilometro milha={1}/>
      <QuilometroParaMilhas km={1}/>
      <RenderizandoComFuncoes/>

      <Livro/>
    </div>
  )
}

export default App