import React from 'react'

const MilhasParaQuilometro = ({milha}) => {
    let milhaParaKm = milha * 1.609
  return (
    <div>
        <h2>{milha} equivale à {milhaParaKm} quilômetros.</h2>
    </div>
  )
}

export default MilhasParaQuilometro