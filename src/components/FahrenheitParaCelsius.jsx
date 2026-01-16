import React from 'react'

const FahrenheitParaCelsius = ({farenheit}) => {
    let valorEmCelsius = (farenheit - 32) * 5/9
    
  return (
    <div>
        <h2>{farenheit}º F equivale a {valorEmCelsius}</h2>
    </div>
  )
}

export default FahrenheitParaCelsius