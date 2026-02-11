import React from 'react'

const App = () => {
  function getData (){
console.log("data is running")
  }
  
  return (
    <div>
      <button onclick = {getData}>Get Data</button>
    </div>
  )
}

export default App











