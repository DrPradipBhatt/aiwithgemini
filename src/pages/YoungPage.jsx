import React , {useState,useEffect }from 'react'
import {useNavigate} from 'react-router-dom' ;
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
 apiKey: import.meta.env.VITE_GOOGLE_API_KEY
});

const YoungPage = () => {
  const navigate  = useNavigate() ; 
  const [isGenerating , setIsGenerating] = useState(false) ;
  const [imgData , setImgData] = useState(null) ;
  const [ selectedOption , setSelectedOption] = useState(0) ; 
    const commands = [ 
      "Generate photo of as of 20 year age" ,
      "Remove Moustache" , 
      "Remove Moustache and Beard" ,
      "Make Moustache and Beard black" ,
      "Remove chubbyness" ,
      "Put Chubbyness" ,
      "Remove Wrincles" ,
      "Remove Dark Circle", 
      "Remove Spectacle" ,
      "Put Spectacle"
    
     ]
  
  const dogetfile = () => {
   document.getElementById("photoinput").click();
   //document.getElementById("items").innerText = "";
   // document.getElementById("calorie").innerText = "";

  }
  const onimageselection = () => {
            // document.querySelector(".img-container").hidden = false ;
            
            var file = document.getElementById("photoinput").files[0];
            var reader = new FileReader();
            reader.onload = function (e) {
               var img = document.getElementById("photo");
                 
              img.src = e.target.result;
              setImgData(e.target.result) ;
              //console.log(e.target.result)  
             // img.hidden = false ;
              let base64Image = e.target.result ;
               const match = base64Image.match(/^data:(image\/\w+);base64,(.*)$/);
              if (!match) {
                        console.log('Invalid image data format.');
                        return ; 
                      }

                }
             reader.readAsDataURL(file);
}
const makemeyounge = () => {
             let base64Image = imgData  ;
             
               const match = base64Image.match(/^data:(image\/\w+);base64,(.*)$/);
              if (!match) {
                        console.log('Invalid image data format.');
                        return ; 
                      }

            const mimeType = match[1];
            const base64Data = match[2];
            //console.log(mimeType) ;
            //console.log(match[2])
           const prompt = [
            { text: commands[selectedOption]  },
            {
              inlineData: {
              mimeType:mimeType ,
              data: base64Data 
              },
             },
            ] ; 
            console.log(prompt) ;
        
    
   makereq(prompt) ;
  } 
  const makereq = async ( req) => {
    setIsGenerating(true) ;
    try {
      const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
     // model : "gemini-3-pro-image-preview"  ,  
   contents: req ,
  });

  console.log(response.candidates[0].content.parts); 
   let parts = response.candidates[0].content.parts ;
      let _mimetype = parts.length == 1 ? parts[0].inlineData.mimeType : parts[1].inlineData.mimeType;
      let _data  = parts.length == 1 ? parts[0].inlineData.data : parts[1].inlineData.data;
      let newimg =
        "data:" + _mimetype + ";base64," + _data ;
     
 // setImgData(response) ;
  var img = document.getElementById("photo");
  img.src = newimg ;
  setImgData(newimg) ;
  setIsGenerating(false) ;
} 
catch (e) {
  setIsGenerating(false) ;
  console.log("error", e ) ;
  alert("error Genrating Image");
}                   
           //   img.src = response;
  } 

    return (
   <>
   <div className="w-screen h-[100svh] flex flex-col">
            <div className="flex-1  overflow-auto bg-red-100 rounded-lg flex flex-col items-center">
          
        <h3 className="text-3xl p-4">Make Me Young</h3>
        <input   id="photoinput"
                    type="file"
                    capture="user" 
                    
                    onChange={onimageselection}
                    accept="image/*"
                    style={{display: "none"}} 
                    
                  />
               {isGenerating ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">Generating Image</p> : 
                  <button
                
                    className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                    style={{margin: "20px"}} 
                    onClick={dogetfile}
                  >
                    Take Selfie
                  </button>  }
                  <div className="flex flex-col">
                    <div className="mx-auto" >
                        <img id="photo" src="" style={{width:"300px"}}/>
                    </div>
                   
                  {
                    imgData == null ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]" >First Take Selfie</p> :
                    isGenerating ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]" >Generating Image</p> : 
                    <div className='button-container'> <button
                
                    className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                    style={{margin: "20px"}} 
                    onClick={makemeyounge}
                  >
                    {commands[selectedOption]}
                  </button> 
                  <select id="commands"
                   value={selectedOption}
                   onChange={e => { 
                  setSelectedOption(+e.target.value);
            
                  
          }}
                  >
                    <option key="0" value="0">Generate photo of as of 20 year age</option>
                    <option key="1" value="1">Remove Moustache</option>
                    <option key="2" value="2">Remove Moustache and Beard</option>
                    <option key="3" value="3">Make Moustache and Beard black</option>
                    <option key="4" value="4">Remove chubbyness</option>
                    <option key="5" value="5">Put Chubbyness</option>
                    <option key="6" value="6">Remove Wrincles</option>
                    <option key="7" value="7">Remove Dark Circle</option>
                    <option key="8" value="8">Remove Spectacle</option>
                    <option key="9" value="9">Put Spectacle</option>
                    
            
                  </select> 
                 
                  </div>
                   }

                  
          
                 </div>
     </div>  
        
        <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200 text-sm" >
        <button className="bg-black text-white rounded" onClick={() => navigate("/home")} >Home</button>
        
        </div>
        </div>
   
   </>
  )
}

export default YoungPage ;
