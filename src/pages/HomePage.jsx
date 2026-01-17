import React ,{useState,useEffect} from 'react'
import Gemini from "../assets/gemini.png" 
import {useNavigate} from 'react-router-dom' ;
import { BASEURLLOGIN } from "../data/data" ;
import axios from "axios" ;
const HomePage = () => { 
    const navigate  = useNavigate() ; 
   
   
    return (
    <div className='w-screen h-[100svh] flex flex-col'>
      <div className='flex-1 bg-red-100 rounded-lg flex justify-center items-center'>
      <img className="w-[80vw] max-w-[500px] h-max-[700px]" src={Gemini}  />
        </div> 
        
       

      <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200 text-sm" >
        <button className="bg-black text-white rounded" >Home</button>
       { id < 2 ? <button className="bg-black text-white  rounded" onClick={() => navigate("/users")}>Admin</button> : null } 
       <button className="bg-black text-white  rounded" onClick={() => navigate("/about")}>About</button> 
         
        <button className="bg-black text-white  rounded" onClick={() => navigate("/aimodules")}>AI Modules</button>
       
        </div>
       
      
      </div>
     
   
  )
}

export default HomePage 