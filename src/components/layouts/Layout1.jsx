import React from 'react'
import Laghu from "../../assets/laghustava.jpg" 
import {useNavigate} from 'react-router-dom' ;
const Layout1 = () => { 
    const navigate  = useNavigate() ; 
  return (
    <div className='w-screen h-[100svh] flex flex-col'>
      <div className='flex-1 bg-red-100 rounded-lg flex justify-center items-center'>
      <img src={Laghu}  />
        </div> 
      

      <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200" >
        <button className="bg-black text-white rounded">Home</button>
        <button className="bg-black text-white  rounded" >Stasang</button>
        <button className="bg-black text-white  rounded">Songs</button>
        <button className="bg-black text-white  rounded">Youtube</button>
        <button className="bg-black text-white  rounded">Audio Books</button>
        
        </div>
       
      
      </div>
     
   
  )
}

export default Layout1