import React , {useState,useEffect }from 'react'
import {useNavigate} from 'react-router-dom' ;

const AboutPage = () => {
  const navigate  = useNavigate() ; 
  const info = `
  This is Demo to Show the lattest technology 
  How AI and GEMINI can be used
   
  ` ;
  return (
   <>
   <div className="w-screen h-[100svh] flex flex-col">
            <div className="flex-1 bg-red-100 rounded-lg flex justify-center items-center">
              <div className='text-2xl'>{info}</div>    
            </div>
        <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200 text-sm" >
        <button className="bg-black text-white rounded" onClick={() => navigate("/home")} >Home</button>
        
        </div>
   </div>
   </>
  )
}

export default AboutPage ;
