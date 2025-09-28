import { useState,useCallback,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberallowed, setnumberallowed] = useState(false)
  const [charallowed,setcharallowed] = useState(false)
  const [password,setpassword] = useState("")

  const passwordgenerator = useCallback(function(){
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberallowed) str+="0123456789"
    if(charallowed) str+="$%^#@$%&*"

    for(let i=1;i<=length;i++){
      let char = Math.floor(Math.random()*str.length+1);
      pass+=str.charAt(char)
    }
    setpassword(pass)
    
  },[length,numberallowed,charallowed]);

  useEffect(function(){
    passwordgenerator()
  },[length,numberallowed,charallowed])





  



  return (
    <>
      <h1 className='text-4xl test-centre my-3 '>Password Generator Using React.Js</h1>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 ' >
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text"
          value={password} 
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          />

          <button className='outline-none bg-blue-700 px-3 py-0.5 shrink-0'>

            copy
          </button>
          </div>

          <div className='flex test-sm gap-x-2'>
            <div className='flex items-center gap-x-1'>
              <input type="range" 
              min={7}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e)=>{setlength(e.target.value)}}
              />
              <label 
              >length: {length} </label>

            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox" defaultChecked={numberallowed}
              id='numberinput'
              onChange={()=>{setnumberallowed((prev)=>!prev)}} />
              <label htmlFor="numberinput">Numbers</label>

            </div>
            <div>
               <input type="checkbox" defaultChecked={charallowed}
              id='charinput'
              onChange={()=>{setcharallowed((prev)=>!prev)}} />
              <label htmlFor="charinput">character</label>
            </div>

          </div>

        </div>

      
    </>
  )
}

export default App
