import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleGenAI } from "@google/genai";
import {OPTIONS } from "../data/dressingoptions"
import Modal from "../lib/Modal";
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY
});

const DressingPage = () => {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [imgData, setImgData] = useState(null);
  const [selectedOption, setSelectedOption] = useState(0);
  const [selectedOption2, setSelectedOption2] = useState(0);
  const [maleFemale, setMaleFemale] = useState(0);
  const [prompt, setPrompt] = useState("");


  const [gender,setGender ] = useState("female") ;
  const [colors , setColors] = useState(["aaa"]) ;
  const [border_styles, setBorder_styles] = useState(["aaa"]) 
  const [border_colors, setBorder_colors] = useState(["aaa"]) 
  
  const [zari_intensity , setZari_inensity ] = useState(["aaa"]) ;
  const [blouse_designs,setBlouse_designs] = useState(["aaa"]) ;
  const [occasions , setOccasions] = useState(["aaa"]) ;
  const [backgrounds,setBackgrounds] = useState(["aaa"]) ;
  const [pattern_styles ,setPattern_styles] = useState(["aaa"]) ;
  const [emroidaries,setEmroidaries] = useState(["aaa"]) ;
  const [choli_designs,setCholi_designs] = useState(["aaa"]) ;
  const [dupattas ,setDupattas ] = useState(["aaa"]);
  const [femaleoutfits , setFemaleoutfits] = useState(["aaa"]);
  const [maleoutfits , setMaleoutfits] = useState(["aaa"]);
  const [fabrics,setFabrics] = useState(["aaa"]);
  const [designstyles,setDesignstyles] = useState(["aaa"]) ;
  const [partytypes,setPartytypes] = useState(["aaa"]) ;
  const [bridaloutfits,setBridaloutfits] = useState(["aaa"]) ;
  const [groomoutfits,setGroomoutfits] = useState(["aaa"]) ;
  const [emblishments,setEmblishments] = useState(["aaa"]);
  const [cultures , setCultures ] = useState(["aaa"]);
  const [accessories,setAccessories ] = useState(["aaa"]) ;
  const [kameezstyles,setKameezstyles]= useState(["aaa"]);
  const [kameezcolor,setKameezcolor] = useState(["aaa"]) ;
  const [salwarstyles , setSalwarstyles] = useState(["aaa"]) ;
  const [salwarcolors,setSalwarcolors] = useState(["aaa"]) ;
  const [dupattastyles,setDupattastyles] = useState(["aaa"]);
  const [dupattacolors,setDupattacolors] = useState(["aaa"]) ;
  const [blousecolors,setBlousecolors] = useState(["aaa"]);
  const [casualoutfits,setCasualoutfits] = useState(["aaa"]) ;
  const [outerwears,setOuterwears] = useState(["aaa"]) ;
  const [vibes,setVibes] = useState(["aaa"]) ;
  const [fitpreferences,setFitpreferences]=useState(["aaa"]) ;
  const [footwears,setFootwears] = useState(["aaa"]);
  

  const [_color, set_Color] = useState(0); 
  const [_border_style, set_Border_style] = useState(0) ;
  const [_border_color, set_Border_color] = useState(0) ;
  const [_zari_intensity , set_Zari_inensity ] = useState(0) ;
  const [_blouse_design,set_Blouse_design] = useState(0) ;
  const [_occasion , set_Occasion] = useState(0) ;
  const [_background,set_Backgroud] = useState(0) ;
  const [_pattern_style ,set_Pattern_style] = useState(0) ;
  const [_emroidary,set_Emroidary] = useState(0) ;
  const [_choli_design,set_Choli_design] = useState(0) ;
  const [_dupatta ,set_Dupatta ] = useState(0);
  const [_femaleoutfit , set_Femaleoutfit] = useState(0);
  const [_maleoutfit , set_Maleoutfit] = useState(0);
  const [_fabric,set_Fabric] = useState(0);
  const [_designstyle,set_Designstyle] = useState(0) ;
  const [_partytype,set_Partytype] = useState(0) ;
  const [_bridaloutfit,set_Bridaloutfit] = useState(0) ;
  const [_groomoutfit,set_Groomoutfit] = useState(0) ;
  const [_emblishment,set_Emblishment] = useState(0);
  const [_culture , set_Culture ] = useState(0);
  const [_accessories,set_Accessories ] = useState(0) ;
  const [_kameezstyles,set_Kameezstyles]= useState(0);
  const [_kameezcolor,set_Kameezcolor] = useState(0) ;
  const [_salwarstyle , set_Salwarstyle] = useState(0) ;
  const [_salwarcolor,set_Salwarcolor] = useState(0) ;
  const [_dupattastyle,set_Dupattastyle] = useState(0);
  const [_dupattacolor,set_Dupattacolor] = useState(0) ;
  const [_blousecolor,set_Blousecolor] = useState(0);
  const [_casualoutfit,set_Casualoutfit] = useState(0) ;
  const [_outerwear,set_Outerwear] = useState(0) ;
  const [_vibe,set_Vibe] = useState(0) ;
  const [_fitpreference,set_Fitpreference]=useState(0) ;
  const [_footwear,set_Footwear] = useState(0);

  const [femaleModal, setFemaleModal] = useState(true);
  const [maleModal, setMaleModal] = useState(true);

  const [maleDialog, setMaleDialog] = useState(true); 
  const [femaleDialog, setFemaleDialog] = useState(true); 
  
  const commands = [
    "Change My Dressing to Kanjivaram Sadi",
    "Change My Dressing to Bandhani",
    "Change My Dressing to Silk Sadi",
    "Change My Dressing to Bengali Dress",
    "Change My Dressing to Salwar Khameez",
    "Change My Dressing to Chaniya Choli",
    "Change My Dressing to Marathi Dress",
    "Change My Dressing to Party Dress",
    "Change My Dressing to Wedding Dress",
    "Change My Dressing to Executive Dress",
  ];
  const commmads2 = [
    "Change My Dressing to Casual Dress",
    "Change My Dressing to Executive Dress",
    "Change My Dressing to Party Dress",
    "Change My Dressing to Wedding Dress",
  ];
  useEffect(() => {
   document.getElementById("femaledialog").hidden = femaleDialog ;
   //document.getElementById("maledialog").hidden = maleDialog ;
   console.log({maleDialog , femaleDialog }) 
  } , 
  [maleDialog , femaleDialog]) ;
  const zerooptions = () => {
  set_Color(0); 
  set_Border_style(0) ;
  set_Zari_inensity(0);
  set_Blouse_design(0);
  set_Occasion(0);
  set_Backgroud(0);
  set_Pattern_style(0);
  set_Emroidary(0);
  set_Choli_design(0);
  set_Dupatta(0);
  set_Femaleoutfit(0);
  set_Maleoutfit(0);
  set_Fabric(0);
  set_Designstyle(0);
  set_Partytype(0);
  set_Bridaloutfit(0);
  set_Groomoutfit(0);
  set_Emblishment(0);
  set_Culture(0);
  set_Accessories(0);
  set_Kameezstyles(0);
  set_Kameezcolor(0);
  set_Salwarstyle(0);
  set_Salwarcolor(0);
  set_Dupattastyle(0);
  set_Dupattacolor(0);
  set_Blousecolor(0);
  set_Casualoutfit(0);
  set_Outerwear(0);
  set_Vibe(0);
  set_Fitpreference(0);
  set_Footwear(0);
  
  
  }
  const hideall = () => {
  document.getElementById("color").hidden = true ;
  document.getElementById("border_style").hidden = true ;
  document.getElementById("border_color").hidden = true ;
  document.getElementById("zari_intensity").hidden = true ;
  document.getElementById("blouse_design").hidden = true ;
  document.getElementById("occasion").hidden = true ;
  document.getElementById("background").hidden = true ;
  document.getElementById("pattern_style").hidden = true ;
  document.getElementById("emroidariy").hidden = true ;
  document.getElementById("border_color").hidden = true ;
  document.getElementById("choli_design").hidden = true ;
  document.getElementById("dupattastyle").hidden = true ;
  
  
  document.getElementById("femaleoutfit").hidden = true ; 
  document.getElementById("maleoutfit").hidden = true ;
  document.getElementById("fabric").hidden = true ;
  document.getElementById("design_style").hidden = true ;
  document.getElementById("party_type").hidden = true ;
  document.getElementById("bridal_outfit").hidden = true ;
  document.getElementById("groom_outfit").hidden = true ; 
  document.getElementById("emblishment").hidden = true ;
  document.getElementById("culture").hidden = true ;
  document.getElementById("accessories").hidden = true ;
  document.getElementById("kameez_styles").hidden = true ;
  document.getElementById("kameez_color").hidden = true ;
  document.getElementById("salwar_style").hidden = true ;
  document.getElementById("salwar_color").hidden = true ;
  
  document.getElementById("dupattas_color").hidden = true ;
  document.getElementById("blouse_color").hidden = true ;
  document.getElementById("casual_outfit").hidden = true ;
  document.getElementById("outerwear").hidden = true ;
  document.getElementById("vibe").hidden = true ; 
  document.getElementById("fit_preference").hidden = true ;
  document.getElementById("footwear").hidden = true ;
  
  }

  const rerplaceplaceholder = (prompt) => {
   let rt = prompt ; 
   rt = rt.replaceAll("{GENDER}" , gender) ;
     rt = rt.replaceAll("{COLOR}" , colors[_color]) ;
     rt = rt.replaceAll("{BORDER_STYLE}" , border_styles[_border_style]) ;
     rt = rt.replaceAll("{ZARI_INTENSITY}" , zari_intensity[_zari_intensity]) ;
     rt = rt.replaceAll("{BLOUSE_DESIGN}" , blouse_designs[_blouse_design]) ;
     rt = rt.replaceAll("{OCCASION}" , occasions[_occasion]) ; 
     rt = rt.replaceAll("{BACKGROUND}" , backgrounds[_background]) ;
     rt = rt.replaceAll("{PATTERN_STYLE}" , pattern_styles[_pattern_style]) ;
     rt = rt.replaceAll("{BORDER_COLOR}" , border_colors[_border_color]) ;
     rt = rt.replaceAll("{EMROIDARIY}" , emroidaries[_emroidary]) ;
     rt = rt.replaceAll("{CHOLI_DESIGN}" , choli_designs[_choli_design]) ;
     rt = rt.replaceAll("{DUPATTA}" , dupattas[_dupatta]) ;
     // outfit replacements
     rt = rt.replaceAll("{FEMALEOUTFIT}" , femaleoutfits[_femaleoutfit]) ;   
      rt = rt.replaceAll("{MALEOUTFIT}" , maleoutfits[_maleoutfit]) ;
     rt = rt.replaceAll("{FABRIC}" , fabrics[_fabric]) ;
     rt = rt.replaceAll("{DESIGNSTYLE}" , designstyles[_designstyle]) ;
     rt = rt.replaceAll("{PARTYTYPE}" , partytypes[_partytype]) ;
     rt = rt.replaceAll("{BRIDALOUTFIT}" , bridaloutfits[_bridaloutfit]) ;
     rt = rt.replaceAll("{GROOMOUTFIT}" , groomoutfits[_groomoutfit]) ;
     rt = rt.replaceAll("{EMBLISHMENT}" , emblishments[_emblishment]) ;
     rt = rt.replaceAll("{CULTURE}" , cultures[_culture]) ;
     rt = rt.replaceAll("{ACCESSORIES}" , accessories[_accessories]) ;
     rt = rt.replaceAll("{KAMEEZSTYLES}" , kameezstyles[_kameezstyles]) ;
     rt = rt.replaceAll("{KAMEEZCOLOR}" , kameezcolor[_kameezcolor]) ;
     rt = rt.replaceAll("{SALWARSTYLE}" , salwarstyles[_salwarstyle]) ;
     rt = rt.replaceAll("{SALWARCOLOR}" , salwarcolors[_salwarcolor]) ;
     rt = rt.replaceAll("{DUPATTASTYLE}" , dupattastyles[_dupattastyle]) ;
     rt = rt.replaceAll("{DUPATTACOLOR}" , dupattacolors[_dupattacolor]) ;
     rt = rt.replaceAll("{BLOUSECOLOR}" , blousecolors[_blousecolor]) ;
     rt = rt.replaceAll("{CASUALOUTFIT}" , casualoutfits[_casualoutfit]) ;
     rt = rt.replaceAll("{OUTERWEAR}" , outerwears[_outerwear]) ;
     rt = rt.replaceAll("{VIBE}" , vibes[_vibe]) ;
     rt = rt.replaceAll("{FITPREFERENCE}" , fitpreferences[_fitpreference]) ;
     rt = rt.replaceAll("{FOOTWEAR}" , footwears[_footwear]) ; 
      return rt ;
      

  } 
  
  
  const dogetfile = () => {
    document.getElementById("photoinput").click();
    //document.getElementById("items").innerText = "";
    // document.getElementById("calorie").innerText = "";
  };
  const onimageselection = () => {
    // document.querySelector(".img-container").hidden = false ;

    var file = document.getElementById("photoinput").files[0];
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = document.getElementById("photo");

      img.src = e.target.result;
      setImgData(e.target.result);
      //console.log(e.target.result)
      // img.hidden = false ;
      let base64Image = e.target.result;
      const match = base64Image.match(/^data:(image\/\w+);base64,(.*)$/);
      if (!match) {
        console.log("Invalid image data format.");
        return;
      }
    };
    reader.readAsDataURL(file);
  };

  const askoptions = () => {  
      
      
    if(maleFemale == 0) {
      setGender("female") ;
      hideall() ;
      zerooptions() ;
      setFemaleDialog(false) ; 
      // hideall() ;
      switch (selectedOption) {
      case 0 :
          setPrompt(OPTIONS.Kanjeevaram.prompt) ;
         document.getElementById("color").hidden = false ;
         document.getElementById("border_style").hidden = false ;
         document.getElementById("zari_intensity").hidden = false ;          
          document.getElementById("blouse_design").hidden = false ;
          document.getElementById("occasion").hidden = false ;
          document.getElementById("background").hidden = false ;
          setColors([...OPTIONS.Kanjeevaram.colors]) ;
          setBlouse_designs([...OPTIONS.Kanjeevaram.blouse_designs]) ;
          setBorder_styles([...OPTIONS.Kanjeevaram.border_styles]) ;
          setZari_inensity([...OPTIONS.Kanjeevaram.zari_intensity]) ;
          setOccasions([...OPTIONS.Kanjeevaram.occasions]) ;
          setBackgrounds([...OPTIONS.Kanjeevaram.backgrounds]) ;
          setFemaleModal(true) ;
          break ; 
      case 1 : 
          setPrompt(OPTIONS.Bandhani.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("pattern_style").hidden = false ;
          document.getElementById("occasion").hidden = false ;
          document.getElementById("background").hidden = false ;
          setColors([...OPTIONS.Bandhani.colors]) ;
          setPattern_styles([...OPTIONS.Bandhani.pattern_styles]) ;
          setOccasions([...OPTIONS.Bandhani.occasions]) ; 
          setBackgrounds([...OPTIONS.Bandhani.backgrounds]) ;
          setFemaleModal(true) ;
          break ;
      case 2 :  
          setPrompt(OPTIONS.Silksaree.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("border_style").hidden = false ;
          document.getElementById("zari_intensity").hidden = false ;
          document.getElementById("blouse_design").hidden = false ;
          document.getElementById("blouse_color").hidden = false ; 
          document.getElementById("occasion").hidden = false ;
          document.getElementById("background").hidden = false ;
          setColors([...OPTIONS.Silksaree.colors]) ;
          setBorder_styles([...OPTIONS.Silksaree.border_styles]) ;
          setZari_inensity([...OPTIONS.Silksaree.zari_intensity]) ;
          setBlouse_designs([...OPTIONS.Silksaree.blouse_designs]) ;
          setBlousecolors([...OPTIONS.Silksaree.blousecolors]) ;
          setOccasions([...OPTIONS.Silksaree.occasions]) ;
          setBackgrounds([...OPTIONS.Silksaree.backgrounds]) ;
          setFemaleModal(true) ;
          break ;
      case 3 :  
          setPrompt(OPTIONS.Bengali.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("border_style").hidden = false ;
          document.getElementById("occasion").hidden = false ;
          document.getElementById("background").hidden = false ;
          setColors([...OPTIONS.Bengali.colors]) ;
          set_Border_style([...OPTIONS.Bengali.border_styles]) ;

          setOccasions([...OPTIONS.Bengali.occasions]) ;
          setBackgrounds([...OPTIONS.Bengali.backgrounds]) ;
          setFemaleModal(true) ;
          break ;
      case 4 :
          setPrompt(OPTIONS.Salwar.prompt) ;
          document.getElementById("kameez_styles").hidden = false ;
          document.getElementById("kameez_color").hidden = false ;
          document.getElementById("salwar_style").hidden = false ;
          document.getElementById("salwar_color").hidden = false ;
          document.getElementById("dupattastyle").hidden = false ;
          document.getElementById("dupattas_color").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("emblishment").hidden = false ;
          document.getElementById("occasion").hidden = false ;
          setBackgrounds([...OPTIONS.Salwar.backgrounds]) ;
          setKameezstyles([...OPTIONS.Salwar.kameezstyles]) ;
          setKameezcolor([...OPTIONS.Salwar.kameezcolor]) ;
          setSalwarstyles([...OPTIONS.Salwar.salwarstyles]) ;
          setSalwarcolors([...OPTIONS.Salwar.salwarcolors]) ;
          setDupattastyles([...OPTIONS.Salwar.dupattastyles]) ;
          setDupattacolors([...OPTIONS.Salwar.dupattacolors]) ;
          setEmblishments([...OPTIONS.Salwar.emblishments]) ;
          setOccasions([...OPTIONS.Salwar.occasions]) ;
          setFemaleModal(true) ;
          break ;
      case 5 :
          setPrompt(OPTIONS.Chaniyacholi.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("emroidariy").hidden = false ;
          document.getElementById("choli_design").hidden = false ;
          document.getElementById("dupattastyle").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("occasion").hidden = false ;    

          setColors([...OPTIONS.Chaniyacholi.colors]) ;
          setEmroidaries([...OPTIONS.Chaniyacholi.emroidaries]) ;
          setCholi_designs([...OPTIONS.Chaniyacholi.choli_designs]) ;
          setDupattastyles([...OPTIONS.Chaniyacholi.dupattas]) ;
          setOccasions([...OPTIONS.Chaniyacholi.occasions]) ;
          setBackgrounds([...OPTIONS.Chaniyacholi.backgrounds]) ;
          
          setFemaleModal(true) ;
          break ;
      case 6 :
          setPrompt(OPTIONS.Marathi.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("border_style").hidden = false ;
          document.getElementById("zari_intensity").hidden = false ;
          document.getElementById("blouse_design").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("occasion").hidden = false ;    

          setColors([...OPTIONS.Marathi.colors]) ;
          setBorder_styles([...OPTIONS.Marathi.border_styles]) ;
          setZari_inensity([...OPTIONS.Marathi.zari_intensity]) ;
          setBlouse_designs([...OPTIONS.Marathi.blouse_designs]) ;
          setOccasions([...OPTIONS.Marathi.occasions]) ;
          setBackgrounds([...OPTIONS.Marathi.backgrounds]) ;

          setFemaleModal(true) ;
          break ;
      case 7 :
          setPrompt(OPTIONS.Party.prompt) ;
          document.getElementById("color").hidden = false ;
          document.getElementById("femaleoutfit").hidden = false ;
          document.getElementById("fabric").hidden = false ;
          document.getElementById("design_style").hidden = false ;
          document.getElementById("party_type").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("occasion").hidden = false ;    


          
          setColors([...OPTIONS.Party.colors]) ;
          setFemaleoutfits([...OPTIONS.Party.femaleoutfits]) ;
          setFabrics([...OPTIONS.Party.fabrics]) ;
          setDesignstyles([...OPTIONS.Party.designstyles]) ;
          setPartytypes([...OPTIONS.Party.partytypes]) ;
          setOccasions([...OPTIONS.Party.occasions]) ;
          setBackgrounds([...OPTIONS.Party.backgrounds]) ;
          setFemaleModal(true) ;
          break ;
      case 8 :
          setPrompt(OPTIONS.Wedding.prompt) ;
          document.getElementById("bridal_outfit").hidden = false ;
          document.getElementById("color").hidden = false ;
          document.getElementById("border_style").hidden = false ;
          document.getElementById("bridal_outfit").hidden = false ;
          document.getElementById("emblishment").hidden = false ;
          document.getElementById("blouse_design").hidden = false ;
          document.getElementById("culture").hidden = false ;
          document.getElementById("background").hidden = false ;
          
          

          setBackgrounds([...OPTIONS.Wedding.backgrounds]) ;
        
          setBridaloutfits([...OPTIONS.Wedding.bridaloutfits]) ;
          setColors([...OPTIONS.Wedding.colors]) ;
          setBorder_styles([...OPTIONS.Wedding.border_styles]) ;
          setEmblishments([...OPTIONS.Wedding.emblishments]) ;
          setBlouse_designs([...OPTIONS.Wedding.blouse_designs]) ;
          setCultures([...OPTIONS.Wedding.cultures]) ;
          setFemaleModal(true) ;
          break ;
      case 9 :
          setPrompt(OPTIONS.Executive.prompt) ;
          document.getElementById("femaleoutfit").hidden = false ;
          document.getElementById("color").hidden = false ;
          document.getElementById("fabric").hidden = false ;
          
          document.getElementById("accessories").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("occasion").hidden = false ;    

          setFemaleoutfits([...OPTIONS.Executive.femaleoutfits]) ;
          setColors([...OPTIONS.Executive.colors]) ;
          setFabrics([...OPTIONS.Executive.fabrics]) ;
          
          setAccessories([...OPTIONS.Executive.accessories]) ;
          setOccasions([...OPTIONS.Executive.occasions]) ;
          setBackgrounds([...OPTIONS.Executive.backgrounds]) ;
          setFemaleModal(true) ;
          break ;
      default :
          break ;

      }
    }
if(maleFemale == 1) {
      setGender("male") ;
      
      hideall() ;
      zerooptions() ;
      setFemaleDialog(false) ; 
      switch (selectedOption2) {
      case 0 :
          setPrompt(OPTIONS.Casual.prompt) ;
          document.getElementById("casual_outfit").hidden = false ;
          
          document.getElementById("outerwear").hidden = false ;
          document.getElementById("vibe").hidden = false ;
          document.getElementById("footwear").hidden = false ;
          document.getElementById("fit_preference").hidden = false ; 
          document.getElementById("color").hidden = false ;  
          document.getElementById("accessories").hidden = false ;
          
          setCasualoutfits([...OPTIONS.Casual.casualoutfits]) ;
          
          setOuterwears([...OPTIONS.Casual.outerwears]) ;
          setVibes([...OPTIONS.Casual.vibes]) ;
          setFootwears([...OPTIONS.Casual.footwears]) ;
          setFitpreferences([...OPTIONS.Casual.fitpreferences]) ;
          setColors([...OPTIONS.Casual.colors]) ;
          setAccessories([...OPTIONS.Casual.accessories]) ;
          setOccasions([...OPTIONS.Executive.occasions]) ;
          setBackgrounds([...OPTIONS.Executive.backgrounds]) ;
      
          break ;
      case 1 : 
          setPrompt(OPTIONS.Executive.prompt) ; 
          document.getElementById("maleoutfit").hidden = false ;
          document.getElementById("color").hidden = false ;
          document.getElementById("fabric").hidden = false ;
      
          document.getElementById("accessories").hidden = false ;
          document.getElementById("background").hidden = false ;
          document.getElementById("occasion").hidden = false ;    

          setMaleoutfits([...OPTIONS.Executive.maleoutfits]) ;
          setAccessories([...OPTIONS.Executive.accessories]) ;
          setColors([...OPTIONS.Executive.colors]) ;
          setFabrics([...OPTIONS.Executive.fabrics]) ;
          setOccasions([...OPTIONS.Executive.occasions]) ;
          setBackgrounds([...OPTIONS.Executive.backgrounds]) ;  

          
          break ;
      case 2 :  
          setPrompt(OPTIONS.Party.prompt) ;
          document.getElementById("maleoutfit").hidden = false ;
          document.getElementById("fabric").hidden = false ;
          document.getElementById("design_style").hidden = false ;
          document.getElementById("party_type").hidden = false ;
          document.getElementById("color").hidden = false ;
          document.getElementById("background").hidden = false ;

          setMaleoutfits([...OPTIONS.Party.maleoutfits]) ;
          setFabrics([...OPTIONS.Party.fabrics]) ;
          setDesignstyles([...OPTIONS.Party.designstyles]) ;
          setPartytypes([...OPTIONS.Party.partytypes]) ;
          setColors([...OPTIONS.Party.colors]) ;
          setBackgrounds([...OPTIONS.Party.backgrounds]) ;

          
          break ;
      case 3 :  
          setPrompt(OPTIONS.Wedding.prompt) ;
          document.getElementById("groom_outfit").hidden = false ;
          document.getElementById("color").hidden = false ;
          document.getElementById("border_style").hidden = false ;
          document.getElementById("emblishment").hidden = false ;
          setGroomoutfits([...OPTIONS.Wedding.groomoutfits]) ;
          setColors([...OPTIONS.Wedding.colors]) ;
          setBorder_styles([...OPTIONS.Wedding.border_styles]) ;
          setEmblishments([...OPTIONS.Wedding.emblishments]) ;
          
          break ;
      default :
          break ; 
           
    
      } 
    }

    }     
  
  
  const makemeyounge = () => {
    let _prompt = rerplaceplaceholder(prompt) ;
    setFemaleDialog(true) ; 
    setMaleDialog(true) ; 
    

    let base64Image = imgData;

    const match = base64Image.match(/^data:(image\/\w+);base64,(.*)$/);
    if (!match) {
      console.log("Invalid image data format.");
      return;
    }

    const mimeType = match[1];
    const base64Data = match[2];
    const prompt2 = [
      {
        text: _prompt 
       },
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Data,
        },
      },
    ];
    console.log(prompt2);

    makereq(prompt2);
  };
  const makereq = async (req) => {
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        // model : "gemini-3-pro-image-preview"  ,
        contents: req,
      });

      console.log(response.candidates[0].content.parts);
      let parts = response.candidates[0].content.parts;
      let _mimetype =
        parts.length == 1
          ? parts[0].inlineData.mimeType
          : parts[1].inlineData.mimeType;
      let _data =
        parts.length == 1 ? parts[0].inlineData.data : parts[1].inlineData.data;
      let newimg = "data:" + _mimetype + ";base64," + _data;

      // setImgData(response) ;
      var img = document.getElementById("photo");
      img.src = newimg;
      setImgData(newimg);
      setIsGenerating(false);
    } catch (e) {
      setIsGenerating(false);
      console.log("error", e);
      alert("error Genrating Image");
    }
    //   img.src = response;
  };

  return (
    <>
      <div className="w-screen h-[100svh] flex flex-col">
        <div className="flex-1  overflow-auto bg-red-100 rounded-lg flex flex-col items-center">
          <h3 className="text-3xl p-4">Change Dressing</h3>
          <input
            id="photoinput"
            type="file"
            capture="environment"
            onChange={onimageselection}
            accept="image/*"
            style={{ display: "none" }}
          />
          {isGenerating ? (
            <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">
              Generating Image
            </p>
          ) : (
            <button
              className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
              style={{ margin: "20px" }}
              onClick={dogetfile}
            >
              Take Photo
            </button>
          )}
          <div className="flex flex-col">
            <div className="mx-auto">
              <img id="photo" src="" style={{ width: "300px" }} />
            </div>
            <p></p>

            {imgData == null ? (
              <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">
                First Take Photo
              </p>
            ) : isGenerating ? (
              <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">
                Generating Image
              </p>
            ) : (
              <div className="button-container flex flex-col">
                {" "}
                <button
                  className="bg-black text-white rounded p-2  mx-2 w-[80vw]"
                  style={{ margin: "20px" }}
                  onClick={askoptions}
                >
                  {maleFemale == 0
                    ? commands[selectedOption]
                    : commmads2[selectedOption2]}
                </button>
                <select
                  className="my-3"
                  id="malefemale"
                  value={maleFemale}
                  onChange={(e) => {
                    setMaleFemale(+e.target.value);
                  }}
                >
                  <option key="0" value="0">
                    Female
                  </option>
                  <option key="1" value="1">
                    Male
                  </option>
                </select>
                {maleFemale == 0 ? (
                  <select
                    id="commands"
                    value={selectedOption}
                    onChange={(e) => {
                      setSelectedOption(+e.target.value);
                    }}
                  >
                    <option key="0" value="0">
                      Change My Dressing to Kanjivaram Sadi
                    </option>
                    <option key="1" value="1">
                      Change My Dressing to Bandhani
                    </option>
                    <option key="2" value="2">
                      Change My Dressing to Silk Sadi
                    </option>
                    <option key="3" value="3">
                      Change My Dressing to Bengali Dress
                    </option>
                    <option key="4" value="4">
                      Change My Dressing to Salwar Khameez
                    </option>
                    <option key="5" value="5">
                      Change My Dressing to Chaiya Choli
                    </option>
                    <option key="6" value="6">
                      Change My Dressing to Marathi Dress
                    </option>
                    <option key="7" value="7">
                      Change My Dressing to Party Dress
                    </option>
                    <option key="8" value="8">
                      Change My Dressing to Wedding Dress
                    </option>
                    <option key="9" value="9">
                      Change My Dressing to Executive Dress
                    </option>
                  </select>
                ) : (
                  <select
                    id="commands2"
                    value={selectedOption2}
                    onChange={(e) => {
                      setSelectedOption2(+e.target.value);
                    }}
                  >
                    <option key="0" value="0">
                      Change My Dressing to Casual Dress
                    </option>
                    <option key="1" value="1">
                      Change My Dressing to Executive Dress
                    </option>
                    <option key="2" value="2">
                      Change My Dressing to Party Dress
                    </option>
                    <option key="3" value="3">
                      Change My Dressing to Wedding Dress
                    </option>
                  </select>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="h-10 flex space-x-2 my-0 align-middle justify-center rounded  bg-red-200 text-sm">
          <button
            className="bg-black text-white rounded"
            onClick={() => navigate("/home")}
          >
            Home
          </button>
        </div>
      </div>
      <div id="femaledialog" hidden>
       <Modal isOpen={femaleModal} onClose={() => setFemaleDialog(true)}>
        <div className="flex items-center mb-6"></div>
        <div className="w-[90%] flex justify-between">
          <h2 className="text-2xl font-bold mb-4">Female Dressing Options</h2>
        
        </div>
         <div id="color" className="mb-2">Color Option : <select 
         className="p-2 border border-gray-300 rounded" value={_color} onChange={ (e) => set_Color(+e.target.value)} >
             {colors.map((item , index) => (
               <option key={index} value={index} >{item}</option>
             )) } 
         </select>
         </div>
         <div id="border_style" className="mb-2">
         Border Style : <select className="p-2 border border-gray-300 rounded"
         value={_border_style} onChange={(e) => set_Border_style(+e.target.value)} >
              {border_styles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }    
         </select>
         </div>
         <div id="border_color" className="mb-2"> 
         Border Color : <select className="p-2 border border-gray-300 rounded"
         value={_border_color} onChange={(e) => set_Border_color(+e.target.value)} >
              {border_colors.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }    
         </select>
         
         </div>

         <div id="zari_intensity" className="mb-2" >
         Zari Intensity : <select className="p-2 border border-gray-300 rounded"
          value={_zari_intensity} onChange={(e)=> set_Zari_inensity(+e.target.value)} >
              {zari_intensity.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="blouse_design" className="mb-2">
         Blouse Design : <select className="p-2 border border-gray-300 rounded"
         value={_blouse_design} onChange={(e)=> set_Blouse_design(+e.target.value)}>
              {blouse_designs.map((item , index) => ( 
                <option key={index} value={index} >{item}</option>
              )) }
         </select>
         </div>
         <div id="occasion" className="mb-2">
         Occasion : <select className="p-2 border border-gray-300 rounded"
         value={_occasion} onChange={(e)=> set_Occasion(+e.target.value)}>
              {occasions.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }
         </select>
         </div>
         <div id="background" className="mb-2">
         
         Background : <select className="p-2 border border-gray-300 rounded"
         value={_background} onChange={(e)=>set_Backgroud(+e.target.value)}>
              {backgrounds.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div> 
         <div id="pattern_style" className="mb-2">
         Pattern Style : <select className="p-2 border border-gray-300 rounded"
         value={_pattern_style} onChange={(e)=>set_Pattern_style(+e.target.value)} >
              {pattern_styles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="emroidariy" className="mb-2">
         Emroidariy : <select className="p-2 border border-gray-300 rounded"
         value={_emroidary} onChange={(e)=>set_Emroidary(+e.target.value)} >
              {emroidaries.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }
         </select>
         </div>
         <div id="choli_design" className="mb-2">
             Choli Design : <select className="p-2 border border-gray-300 rounded"
             value={_choli_design} onChange={(e)=>set_Choli_design(+e.target.value)}>
              {choli_designs.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div> 
         
         <div id="femaleoutfit" className="mb-2">
           Female Outfit : <select className="p-2 border border-gray-300 rounded"
           value={_femaleoutfit} onChange={(e)=>set_Femaleoutfit(+e.target.value)} >
              {femaleoutfits.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="maleoutfit" className="mb-2">
         Male Outfit : <select className="p-2 border border-gray-300 rounded"
         value={_maleoutfit} onChange={(e)=>set_Maleoutfit(+e.target.value)} >
              {maleoutfits.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="fabric" className="mb-2">
         Fabric : <select className="p-2 border border-gray-300 rounded"
         value={_fabric} onChange={(e)=>set_Fabric(+e.target.value)} >
              {fabrics.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="design_style" className="mb-2">
         Design Style : <select className="p-2 border border-gray-300 rounded"
         value={_designstyle} onChange={(e)=>set_Designstyle(+e.target.value)} >
              {designstyles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="party_type" className="mb-2">
         Party Type : <select className="p-2 border border-gray-300 rounded"
         value={_partytype} onChange={(e)=>set_Partytype(+e.target.value)} >
              {partytypes.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="bridal_outfit" className="mb-2">
         Bridal Outfit : <select className="p-2 border border-gray-300 rounded"
         value={_bridaloutfit} onChange={(e)=>set_Bridaloutfit(+e.target.value)} >        
              {bridaloutfits.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="groom_outfit"  className="mb-2" >
         Groom Outfit : <select className="p-2 border border-gray-300 rounded"
         value={_groomoutfit} onChange={(e)=>set_Groomoutfit(+e.target.value)} >
              {groomoutfits.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div> 
         <div id="emblishment" className="mb-2">
          
         Emblishment : <select className="p-2 border border-gray-300 rounded"
         value={_emblishment} onChange={(e)=>set_Emblishment(+e.target.value)} >
              {emblishments.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="culture" className="mb-2">
         Culture : <select className="p-2 border border-gray-300 rounded"
         value={_culture} onChange={(e)=>set_Culture(+e.target.value)} >
              {cultures.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="accessories" className="mb-2">
         Accessories : <select className="p-2 border border-gray-300 rounded"
         value={_accessories} onChange={(e)=>set_Accessories(+e.target.value)} >
              {accessories.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="kameez_styles" className="mb-2">
         Kameez Styles : <select className="p-2 border border-gray-300 rounded"
         value={_kameezstyles} onChange={(e)=>set_Kameezstyles(+e.target.value)} >
              {kameezstyles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="kameez_color" className="mb-2">
          Kameez Color : <select className="p-2 border border-gray-300 rounded"
          value={_kameezcolor} onChange={(e)=>set_Kameezcolor(+e.target.value)} >
              {kameezcolor.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="salwar_style" className="mb-2">
         Salwar Style : <select className="p-2 border border-gray-300 rounded"
         value={_salwarstyle} onChange={(e)=>set_Salwarstyle(+e.target.value)} >
              {salwarstyles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="salwar_color" className="mb-2">
         Salwar Color : <select className="p-2 border border-gray-300 rounded"
         value={_salwarcolor} onChange={(e)=>set_Salwarcolor(+e.target.value)} >
              {salwarcolors.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
           </div>
           <div id="dupattastyle"   className="mb-2">   
         Dupatta Style : <select className="p-2 border border-gray-300 rounded"
         value={_dupattastyle} onChange={(e)=>set_Dupattastyle(+e.target.value)} >
              {dupattastyles.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="dupattas_color" className="mb-2">
         Dupatta Color : <select className="p-2 border border-gray-300 rounded"
         value={_dupattacolor} onChange={(e)=>set_Dupattacolor(+e.target.value)} >
              {dupattacolors.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>
         </div>
         <div id="blouse_color" className="mb-2">
          
          Blouse Color : <select className="p-2 border border-gray-300 rounded"
          value={_blousecolor} onChange={(e)=>set_Blousecolor(+e.target.value)} >
              {blousecolors.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>

         <div id="casual_outfit" className="mb-2">
         Casual Outfit : <select className="p-2 border border-gray-300 rounded"
         value={_casualoutfit} onChange={(e)=>set_Casualoutfit(+e.target.value)} >
              {casualoutfits.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div> 
         <div id="outerwear" className="mb-2">
          
         Outerwear : <select className="p-2 border border-gray-300 rounded"
         value={_outerwear} onChange={(e)=>set_Outerwear(+e.target.value)} >
              {outerwears.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div> 
         <div id="vibe" className="mb-2">
         Vibe : <select className="p-2 border border-gray-300 rounded"
         value={_vibe} onChange={(e)=>set_Vibe(+e.target.value)} >
              {vibes.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="fit_preference" className="mb-2">
         Fit Preference : <select className="p-2 border border-gray-300 rounded"
         value={_fitpreference} onChange={(e)=>set_Fitpreference(+e.target.value)} >
              {fitpreferences.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>  
         </div>
         <div id="footwear" className="mb-2">
         Footwear : <select className="p-2 border border-gray-300 rounded"
         value={_footwear} onChange={(e)=>set_Footwear(+e.target.value)} >
              {footwears.map((item , index) => (
                <option key={index} value={index} >{item}</option>
              )) }  
         </select>               
          </div>
          <div> 
             <button
              className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
              style={{ margin: "20px" }}
              onClick={makemeyounge}
            >
              Apply Dressing Change
            </button>
          </div>
      </Modal>  
      </div>
       
    </>
  );
};

export default DressingPage;
