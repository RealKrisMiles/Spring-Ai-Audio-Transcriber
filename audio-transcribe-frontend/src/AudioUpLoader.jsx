import { useState } from "react";
import axios from "axios";
import './Custom.css'

const AudioUploader=()=>{
    const[file,setFile] = useState(null);
    const[transcription,setTranscription] = useState("")

    const getTranscribe =(e)=>{
        setFile(e.target.files[0])
    }
    const AudioUpload= async()=>{
        const data = new FormData();
        data.append('file',file);
        try {
            const response = await axios.post('${EndPoint}',data,{
                headers:{
                    'Content-Type':'multipart/form-data'
                }
            })
            setTranscription(response.data)
        } catch (e) {
            console.error("error",e)
        }
    }
    return (
    <div className="transcriber-container">
      <h1 className="title">Audio to Text Transcriber</h1>
      <div className="file-upload-area">
        <label htmlFor="audio-file" className="upload-label">
          <span className="upload-icon">🎙️</span>
          <span>Choose or drag an audio file</span>
        </label>
        <input
          id="audio-file"
          type="file"
          accept="audio/*"
          className="file-input"
          onChange={getTranscribe}
          style={{ display: 'none' }}
        />
      </div>
      <button className="upload-button" onClick={AudioUpload}>
        <span className="btn-icon">⬆️</span>
        <span>Upload & Transcribe</span>
      </button>
      <div className="transcription-result">
        <h2 className="result-title">Transcript Result</h2>
        <p className="result-text">{transcription}</p>
      </div>
    </div>


    );
}

export default AudioUploader;
