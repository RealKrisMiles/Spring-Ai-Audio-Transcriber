import { useState } from "react";
import axios from "axios";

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
            console.error("eroor",e)
        }
    }
    return (
        <div className="container">
            <h1>Audio to Text Transcriber</h1>
            <div className="file-input">
                 <input type="file" accept="auido/*" onChange={getTranscribe} />
            </div>
            <button className="upload-button" onClick={AudioUpload}>Upload and Transcibe</button>
            <div className="transciption-result">
                <h2>Transcript Result</h2>
                <p>{transcription}</p>
            </div>

        </div>

    );
}

export default AudioUploader;
