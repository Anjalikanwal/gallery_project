import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'


function App() {
  const [userData, setUserData]=useState([]);
  const[index, setIndex]=useState(1);
  
 
  const getdata=async()=>{
    console.log("get data")
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
    setUserData(response.data)  ;
    // console.log(response.data)
  }
  useEffect(function(){
    getdata()
  },[index])
  let printUserData="no user avaliable";
  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
     return <div>
      <div className='h-40 w-44' >
      <img  className= "h-full w-full object-cover overflow-hidden rounded-2xl"src={elem.download_url}></img>
      </div>
      <h2>{elem.author}</h2>
      </div>
    })
  }

  return (
    <>
     <div className='bg-black h-screen text-white p-4 overflow-auto'>
      
      {/* <button className='bg-green-500 rounded-2xl text-white px-5 py-2 m-2' onClick={getdata}>get data</button> */}
      <div className='flex flex-wrap gap-4'>{printUserData}</div>
      <div className='flex justify-center gap-6 items-center p-4'>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
          setIndex(index-1)
        }
        }}>Prev

        </button>
        <span>Page{index}</span>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold' 
        onClick={()=>{
          setIndex(index+1)
        }}>Next

        </button>
      </div>
     </div>

    </>
  )
}

export default App
