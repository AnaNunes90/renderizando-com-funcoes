import React from 'react'

const CelciusParaFahrenheit = (props) => {
  return (
    <div>
        <h2>{props.celsius}ºC é equivalente a {(props.celsius * 9/5) + 32}º</h2>
        
    </div>
  )
}

export default CelciusParaFahrenheit