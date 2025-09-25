// VideoRecorder.js
import React, { useRef, useState } from 'react';

export default function VideoRecorder({ videoRef }) {
  const mediaRecorderRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);
  const recordedChunks = useRef([]);

  const startRecording = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      recordedChunks.current = [];
      const mediaRecorder = new window.MediaRecorder(videoRef.current.srcObject, {
        mimeType: 'video/webm; codecs=vp9',
      });
      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunks.current.push(event.data);
        }
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks.current, { type: 'video/webm' });
        setVideoURL(URL.createObjectURL(blob));
      };
      mediaRecorder.start();
      setRecording(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <div style={{ margin: '16px 0' }}>
      {!recording ? (
        <button onClick={startRecording} style={{ padding: '8px 18px', fontWeight: 600, background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Start Recording</button>
      ) : (
        <button onClick={stopRecording} style={{ padding: '8px 18px', fontWeight: 600, background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Stop Recording</button>
      )}
      {videoURL && (
        <div style={{ marginTop: 12 }}>
          <a href={videoURL} download="interview_recording.webm" style={{ color: '#3b82f6', fontWeight: 600 }}>Download Recording</a>
        </div>
      )}
    </div>
  );
}
