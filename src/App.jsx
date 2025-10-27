
// import { useState } from 'react'
// import './App.css'

// function App() {
 
// const [son, setSon] = useState(0)

//   return (
//     <>
//     <h1>{son}</h1>
//   <button onClick={()=> setSon(son + 1)}>+</button>
//   {/* <button onClick={()=>setSon(0)} >reset</button> */}
//   <button onClick={()=>son > 0 ? setSon(son - 1) : son = 0}>-</button>
//     </>
//   )
// }

// export default App   



import { useState } from 'react'
import './App.css'

function App() {

  
 
const [inpVal, setInpVal] = useState("Hello")

  const [ism, setIsm] = useState(["Dildora", "Dinora" ]);
 
  const newIsm = [...ism, inpVal];

function deleteItem(index){
  const filterIsm = ism.filter((itm, ind)=>{

    return index !== ind
  })
  setIsm(filterIsm)
}

 
  return (
    <>
    <div className='ddd'> 
  <input
   type="text" 
   placeholder='ism' 
   onChange={(e)=>setInpVal(e.target.value)} />
  <button onClick={() => setIsm( newIsm)}>ADD</button>

    </div>
    
    {ism.map((item, index) => {

      return(
        <div className='card'>
          <h1 key={index}>{item}</h1>
          <i className="fa-solid fa-trash" onClick={()=> deleteItem(index)}></i>

        </div>

      )
    })}

 
  </>
  )
}

export default App   