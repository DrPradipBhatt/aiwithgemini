import React , {useState,useEffect }from 'react'
import {useNavigate} from 'react-router-dom' ;

const AimodulesPage = () => {
  const navigate  = useNavigate() ; 
  return (
   <>
   <div className="w-screen h-[100svh] flex flex-col">
            <div className="m-4 flex-1 flex-col  bg-red-100 rounded-lg flex  items-center">
              <div className='text-2xl'>AI Modules</div> 
              <button className="bg-black text-white rounded w-full p-2 m-2" onClick={() => navigate("/young")} >Make Me Young</button>
              <button className="bg-black text-white rounded w-full p-2 m-2" onClick={() => navigate("/dressing")} >Change Dressing </button>
              <button className="bg-black text-white rounded w-full p-2 m-2" onClick={() => navigate("/calcount")} >Calories Tracker </button>
              <button className="bg-black text-white rounded w-full p-2 m-2" onClick={() => navigate("/prescription")} >Prescription Analysis</button>
              <button className="bg-black text-white rounded w-full p-2 m-2" onClick={() => navigate("/patho")} >Pathology Report Analysis </button>
              

            </div>
        <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200 text-sm" >
        <button className="bg-black text-white rounded" onClick={() => navigate("/home")} >Home</button>
        
        </div>
   </div>
   </>
  )
}

export default AimodulesPage ;
