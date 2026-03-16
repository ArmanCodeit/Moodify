 import React, { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import { useSong } from "../../Home/hooks/useSong";


export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const streamRef = useRef(null);

  const [expression, setExpression] = useState("Detecting...");
  
  const { handleGetSong } = useSong();

  useEffect(() => {

    init({landmarkerRef,videoRef,streamRef});

    return () => {

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject
          .getTracks()
          .forEach((track) => track.stop());
      }
    };
  }, []);

  const handleDetect = async () => {
    const mood = await detect({landmarkerRef,videoRef,setExpression});
    if (!mood) {
      setExpression("Could not detect mood.");
      return;
    }

    const song = await handleGetSong({mood});
    if (!song) {
      setExpression(`No song found for mood: ${mood}`);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <video
        ref={videoRef}
        style={{ width: "400px", borderRadius: "12px",border: "2px solid darkgray"  }}
        playsInline
      />
      <h2>{expression}</h2>
      <h2 className="detect" onClick={handleDetect}>detect expression</h2>
    </div>
  );
}