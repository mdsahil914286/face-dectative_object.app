// import Webcam from "react-webcam";
// import './App.css'
// import { use } from "react";
// import { useEffect, useRef } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import * as tf from "@tensorflow/tfjs";
// import { useState } from "react";

// const App = () => {

//   const webcamRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [loading, setLoading] = useState(true);
//   const [detectionMap, setDetectionMap] = useState({});

//   // console.log("webcam Ref", webcamRef);

//   let interval;



//   useEffect(() => {
//     startPrediction();
//     return () => {
//       if (interval) {
//         clearInterval(interval);
//       }
//     };
//   }, [])
//  const startPrediction = async () => { 
//   const model = await cocoSsd.load();
//   setLoading(false);
 
//   interval = setInterval(() => { 
//     detect(model);
//    }, 100);
   
  
//  };
//  const detect = async (model) => {
//  if (webcamRef.current && webcamRef.current.video && webcamRef.current.video) {
//   const video = webcamRef.current.video;
//   const videoWidth = video.videoWidth;
//   const videoHeight = video.videoHeight;


//   canvasRef.current.width = videoWidth;
//   canvasRef.current.height = videoHeight;
//   const predictions = await model.detect(video);
//   const ctx = canvasRef.current.getContext("2d");
//   ctx.clearRect(0, 0, videoWidth, videoHeight);
//   drawMesh(predictions, ctx); 
//  }
// }

//    const drawMesh = (predictions, ctx) => {    
//   predictions.forEach((prediction) => {
//    const [x, y, width, height] = prediction.bbox;
//    const text = prediction.class;
//    ctx.beginPath();
//   handleDetection(text);
//    ctx.strokeStyle = "green";
//    ctx.font = "18px Arial";
//     ctx.lineWidth = 2;
//    ctx.fillStyle = "green";
//     ctx.rect(x, y, width, height);
//    ctx.stroke();
//   ctx.fillText(text, x, y > 10 ? y - 5 : y + 20);

    
//     });
//    };


//    const handleDetection = (detection) => {
//     let obj = {...(detectionMap || {})};
//     if (detectionMap?.[detection]) {
//       obj[detection]++;

//     } else {
//       obj[detection] = 1;
//     }
//     setDetectionMap(obj);

//     if (obj?.["person"] > 1) {
//       alert("Multiple people detected!");
//       // Handle multiple people detected
//     }
//     console.log("text", detection);
//   };

//   return (
//     <>
//   <div className='ParentContainer'>
//     <h1 className="appTittle">Real - Time object Detection</h1>
//     {loading ?<span>loading model ...</span> : ""}
//     <div className="videowrapper">
//       <Webcam ref={webcamRef} />
//       <canvas ref={canvasRef} />
//     </div>
//   </div>
//     </>
//   )
// }

// export default App



// cart gpt code

import Webcam from "react-webcam";
import "./App.css";
import { useEffect, useRef, useState } from "react";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import  * as tf from "@tensorflow/tfjs";

const App = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [detectionMap, setDetectionMap] = useState({});

  useEffect(() => {
    startPrediction();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startPrediction = async () => {
    const model = await cocoSsd.load();
    setLoading(false);

    intervalRef.current = setInterval(() => {
      detect(model);
    }, 100);
  };

  const detect = async (model) => {
    if (
      webcamRef.current &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;

      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      const predictions = await model.detect(video);
      const ctx = canvasRef.current.getContext("2d");

      ctx.clearRect(0, 0, videoWidth, videoHeight);
      drawMesh(predictions, ctx);
    }
  };

  const drawMesh = (predictions, ctx) => {
    predictions.forEach((prediction) => {
      const [x, y, width, height] = prediction.bbox;
      const text = prediction.class;

      ctx.beginPath();
      ctx.strokeStyle = "lime";
      ctx.lineWidth = 2;
      ctx.font = "16px Arial";
      ctx.fillStyle = "lime";

      ctx.rect(x, y, width, height);
      ctx.stroke();
      ctx.fillText(text, x, y > 10 ? y - 5 : y + 20);

      handleDetection(text);
    });
  };

  const handleDetection = (detection) => {
    setDetectionMap((prev) => {
      const updated = { ...prev };
      updated[detection] = (updated[detection] || 0) + 1;

      if (updated["person"] > 1) {
        console.log("Multiple people detected!");
      }

      // console.log("text", detection);
      // if(obj?.['cell phone'] > 1) {
      //   alert("Cell phone detected!");
      // }
      return updated;
    });
  };

  return (
    <div className="ParentContainer">
      <h1 className="appTitle">Real-Time Object Detection</h1>

      {loading && <span>Loading model...</span>}

      <div className="videoWrapper">
        <Webcam
          ref={webcamRef}
          muted
          className="webcam"
        />
        <canvas ref={canvasRef} className="canvas" />
      </div>
    </div>
  );
};

export default App;




