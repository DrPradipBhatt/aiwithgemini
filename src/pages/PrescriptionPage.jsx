import React, {
  useState,
  useContext,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
import { GoogleGenAI } from "@google/genai";
import Compressor from "compressorjs";
import { Spinner } from "react-activity";

import "react-activity/dist/library.css";

import { useOpenCv } from "opencv-react";
import Cropper from "../components/Cropper";

import Modal from "../lib/Modal";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY
});

const PrescriptionPage = () => {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [imgData, setImgData] = useState(null);
  const [selectedOption, setSelectedOption] = useState(0);
  const [result, setResult] = useState("");
  const [show, setShow] = useState(false);
  const { loading, setLoading } = useState(false);

  const inputelRef = useRef(null);
  const commands = [];
  const command = `
    You are an AI assistant with expertise in pharmaceutical information and clear communication. Your task is to analyze a medical prescription I provide in image and present the information in an easily understandable format for a patient.
Instructions:
Extract Key Information: Identify the medication name (generic and brand if available), dosage, frequency, route of administration, and duration.
Explain Usage: Describe the purpose of the medication in simple, non-technical language.
List Key Instructions: Detail any special instructions (e.g., take with food, avoid certain activities, storage requirements).
Identify Potential Side Effects/Risks: List common and serious potential side effects and what actions to take if they occur.
Highlight Interactions: Mention potential interactions with common foods, over-the-counter medications, or other common drugs.
Format the Output: Present the analysis using bullet points and clear headings.
Include a Disclaimer: Conclude the response with a clear statement that this information is for educational purposes only and not a substitute for professional medical advice.
Prescription Details to Analyze:
Medication Name: [e.g., Amoxicillin 500mg capsules]
Dosage/Frequency: [e.g., Take one capsule orally every 8 hours]
Duration: [e.g., For 10 days]
Prescribing Condition (if known): [e.g., Bacterial throat infection]
Patient Notes (optional): [e.g., The patient is allergic to penicillin (if applicable for general education)]
     `;
  const [img, setImg] = useState();
  const [colorMode, setColorMode] = useState("color");
  
  const [cropImgData, setCropImgData] = useState(null);
  const imageRef = useRef();
  
  const cropperRef = useRef(null);
  const [mode, setMode] = useState("init");
  const { loaded, cv } = useOpenCv();
  const canvasRef = useRef(null);
  const hiddencanvas = useRef(null);
  const [cropState, setCropState] = useState();
  const [doctype, setDoctype] = useState("form");
  const [imageUrl, setImageUrl] = useState("");

  const onDragStop = useCallback((s) => setCropState(s), []);
  const onChange = useCallback((s) => setCropState(s), []);
const doGetFile = () => {
    setColorMode("color");
    setImg(null);
    setImgData(null);
    setCropImgData(null);
    setMode("init");
    console.log("in do getfile");

    inputelRef.current.type = "text";
    inputelRef.current.type = "file";
    inputelRef.current.click();
  };
  const onImgSelection = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      // setLoading(false) ;
      setImg(e.target.files[0]);
      setMode("crop");
    }
  };

  const dogetfile = () => {
   // document.getElementById("photoinput").click();
    //document.getElementById("items").innerText = "";
    // document.getElementById("calorie").innerText = "";
    setShow(true) ;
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

  const doanalysis = () => {
    let base64Image = imgData;

    const match = base64Image.match(/^data:(image\/\w+);base64,(.*)$/);
    if (!match) {
      console.log("Invalid image data format.");
      return;
    }

    const mimeType = match[1];
    const base64Data = match[2];
    //console.log(mimeType) ;
    //console.log(match[2])
    const prompt = [
      { text: command },
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Data,
        },
      },
    ];
    //  console.log(prompt) ;

    makereq(prompt);
  };
  const makereq = async (req) => {
    setIsGenerating(true);
    setResult("");
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        // model : "gemini-3-pro-image-preview"  ,
        contents: req,
      });

      console.log(response.candidates[0].content.parts);
      // alert(JSON.stringify(response.candidates[0].content.parts[0].text ))
      setResult(response.candidates[0].content.parts[0].text);
      setIsGenerating(false);
    } catch (e) {
      setIsGenerating(false);
      console.log("error", e);
      alert("error Analysining ");
    }
    //   img.src = response;
  };
  const doScanCrop = async () => {
    try {
      const res = await cropperRef.current.done({ preview: true });
      setMode("done");
      mycompress(res);
      // setDocType("Letter Pad") ;
      //  blobToDataURL(res, (dataurl) => {
      //   setImgData(dataurl);
      // } ) ;
    } catch (e) {
      console.log("error", e);
    }
  };

  const doColorCrop = async () => {
    // console.log(cropState)
    try {
      const res = await cropperRef.current.done({
        preview: true,
        filterCvParams: { grayScale: false, th: false },
      });
      setMode("done");
      mycompress(res);
      // setDocType("Photo") ;
      //   blobToDataURL(res, (dataurl) => {
      //     setImgData(dataurl);
      //  } ) ;
    } catch (e) {
      console.log("error", e);
    }
  };
  const mycompress = (myurl) => {
    new Compressor(myurl, {
      quality: 0.7,
      maxWidth: 2000,
      mimeType: "image/jpeg",
      success: (result) => {
        blobToDataURL(result, (dataurl) => {
          setImgData(dataurl);
        });
      },
    });
  };
  const blobToDataURL = (blob, callback) => {
    var a = new FileReader();
    a.onload = function (e) {
      callback(e.target.result);
    };
    a.readAsDataURL(blob);
  };
const doSavePhoto = () => {
   var img = document.getElementById("photo");

      img.src = imgData;
     
          setShow(false);
          console.log("Saved") ; 
  };

  return (
    <>
      <div className="w-screen h-[100svh] flex flex-col">
        <div className="flex-1  overflow-auto bg-red-100 rounded-lg flex flex-col items-center">
          <h3 className="text-3xl p-4">Presciption Analysis</h3>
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
              Analysing
            </p>
          ) : (
            <>
              <button
                className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                style={{ margin: "20px" }}
                onClick={dogetfile}
              >
              Enter Photo Booth
              </button>
            </>
          )}
          <div className="flex flex-col">
            <div className="mx-auto">
              <img id="photo" src="" style={{ width: "300px" }} />
            </div>

            {imgData == null ? (
              <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">
                First Take Photo
              </p>
            ) : isGenerating ? (
              <p className="text-black text-3xl rounded p-2 mx-2 w-[80vw]">
                Analysing
              </p>
            ) : (
              <div className="button-container">
                {" "}
                <button
                  className="bg-black text-white rounded p-2 mx-2 w-[80vw]"
                  style={{ margin: "20px" }}
                  onClick={doanalysis}
                >
                  Do Analysis
                </button>
                <textarea
                  className="w-full"
                  rows={30}
                  value={result}
                  readOnly
                ></textarea>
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
      <Modal isOpen={show} onClose={() => setShow(false)}>
        <div className="flex items-center mb-6"></div>
        <div className="w-[90%] flex justify-between">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={null}
            ref={inputelRef}
            style={{ display: "none" }}
          />
          <div>
            <button
              className="shadow bg-purple-500
       hover:bg-purple-400 focus:shadow-outline 
       focus:outline-none text-white font-bold py-2 px-2 mx-2 
       rounded"
              onClick={doGetFile}
              type="button"
            >
              Take Photo
            </button>
          </div>
          {mode == "crop" && (
            <div>
              <button
                className="shadow bg-gray-500
       hover:bg-gray-400 focus:shadow-outline 
       focus:outline-none text-white font-bold py-2 px-2 mx-2 
       rounded"
                disabled={!img || mode !== "crop"}
                onClick={doScanCrop}
                type="button"
              >
                Scan Crop
              </button>
            </div>
          )}
          {/*
          {mode == "crop" && (
            <div>
              <button
                className="shadow bg-red-500
       hover:bg-red-400 focus:shadow-outline 
       focus:outline-none text-white font-bold py-2 px-2 mx-2
       rounded"
                disabled={!img || mode !== "crop"}
                onClick={doColorCrop}
                type="button"
              >
                Color Crop
              </button>
            </div>
          )}
            */}
          {mode == "done" && (
            <div>
              <button
                className="shadow bg-purple-500
       hover:bg-purple-400 focus:shadow-outline 
       focus:outline-none text-white font-bold py-2 px-2 mx-2 
       rounded"
                disabled={!imgData || !mode === "done"}
                onClick={doSavePhoto}
                type="button"
              >
                Accept Photo
              </button>
            </div>
          )}
          <div>
            <input
              type="file"
              capture="environment"
              onChange={onImgSelection}
              accept="image/*"
              style={{ display: "none" }}
              ref={inputelRef}
            />
          </div>
        </div>
        <div>
          {loading && (
            <div style={{ margin: "auto", width: "40%" }}>
              <Spinner />
            </div>
          )}
          <div style={{ paddingLeft: "0px" }}>
            {loaded && mode === "crop" && (
              <Cropper
                ref={cropperRef}
                maxWidth={screen.width * (8 / 10)}
                image={img}
                onChange={onChange}
                onDragStop={onDragStop}
              />
            )}
            {mode === "done" && (
              <img src={imgData} className="w-9/10 max-h-[80vh]" />
            )}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PrescriptionPage;
