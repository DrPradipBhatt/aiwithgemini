import React , {useState,useEffect }from 'react'
import {useNavigate} from 'react-router-dom' ;
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
    apiKey : import.meta.env.VITE_GOOGLE_API_KEY  
  
});

const CaloriePage = () => {
  const navigate  = useNavigate() ; 
  const [isGenerating , setIsGenerating] = useState(false) ;
  const [imgData , setImgData] = useState(null) ;
  const [ selectedOption , setSelectedOption] = useState(0) ; 
  const [result , setResult] = useState("") ;
    const commands = [ 
      
     ] ;
     const command = `
     Analyze the food shown in the image.
Identify each food item and estimate the serving size based on visual cues.
Provide the nutritional breakdown for each item, including:
Calories (kcal)
Macronutrients: carbohydrates, protein, and fats (grams)
Key micronutrients (such as fiber, sodium, calcium, iron when relevant)
If the image contains multiple foods, list each item separately and then calculate the total nutritional values for the entire meal.
Use standard portion sizes when exact quantities are unknown and clearly state that the values are estimates.
     `
  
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
const calccal = () => {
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
            { text: command  },
            {
              inlineData: {
              mimeType:mimeType ,
              data: base64Data 
              },
             },
            ] ; 
          //  console.log(prompt) ;
        
    
   makereq(prompt) ;
  } 
  const makereq = async ( req) => {
    setIsGenerating(true) ;
    setResult("");
    try {
      const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
     // model : "gemini-3-pro-image-preview"  ,  
   contents: req ,
  });

  console.log(response.candidates[0].content.parts); 
 //alert(JSON.stringify(response.candidates[0].content.parts[0].text ))
 setResult(response.candidates[0].content.parts[0].text)
  setIsGenerating(false) ;
} 
catch (e) {
  setIsGenerating(false) ;
  console.log("error", e ) ;
  alert("error Calculating Calories ");
}                   
           //   img.src = response;
  } 

    return (
   <>
   <div className="w-screen h-[100svh] flex flex-col">
            <div className="flex-1  overflow-auto bg-red-100 rounded-lg flex flex-col items-center">
          
        <h3 className="text-3xl p-4">Calorie Count</h3>
        <input   id="photoinput"
                    type="file"
                    capture="environment" 
                    
                    onChange={onimageselection}
                    accept="image/*"
                    style={{display: "none"}} 
                    
                  />
               {isGenerating ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">Analysing</p> : 
                  <button
                
                    className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                    style={{margin: "20px"}} 
                    onClick={dogetfile}
                  >
                    Take Photo
                  </button>  }
                  <div className="flex flex-col">
                    <div className="mx-auto" >
                        <img id="photo" src="" style={{width:"300px"}}/>
                    </div>
                   
                  {
                    imgData == null ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]" >First Take Photo</p> :
                    isGenerating ? <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]" >Analysing</p> : 
                    <div className='button-container'> <button
                
                    className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                    style={{margin: "20px"}} 
                    onClick={calccal}
                  >
                    Calculate Calories  
                  </button> 
                  <textarea className='w-full' rows={30}>{result}</textarea>
                 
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

export default CaloriePage ;
