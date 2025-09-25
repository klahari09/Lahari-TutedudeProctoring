/*import React, { useRef, useEffect, useState } from 'react';
import { setupFocusDetection } from './focusDetection';
import { setupObjectDetection } from './objectDetection';
import VideoRecorder from './VideoRecorder';
import './App.css';

function App() {
  const videoRef = useRef(null);
  const [events, setEvents] = useState([]);
  const [candidate, setCandidate] = useState("");
  const [inputName, setInputName] = useState("");

  const [reportName, setReportName] = useState("");
  const [report, setReport] = useState(null);
  const [reportError, setReportError] = useState("");

  // Fetch report handler
  async function fetchReport() {
    setReport(null);
    setReportError("");
    if (!reportName.trim()) return;
    try {
      const res = await fetch(`http://localhost:5001/api/report?candidate=${encodeURIComponent(reportName.trim())}`);
      if (!res.ok) {
        const err = await res.json();
        setReportError(err.error || 'Error fetching report');
        return;
      }
      const data = await res.json();
      setReport(data);
    } catch (e) {
      setReportError('Error fetching report');
    }
  }

  useEffect(() => {
    if (!candidate) return;
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        videoRef.current.srcObject = stream;

        // Focus detection
        setupFocusDetection(videoRef.current, (event) => {
          event.type = 'focus-lost';
          setEvents(prev => [...prev, event]);
          sendLogToBackend({ ...event, candidate });
        });

        // Object detection
        setupObjectDetection(videoRef.current, (event) => {
          if (event.object) event.type = 'object-detected';
          setEvents(prev => [...prev, event]);
          sendLogToBackend({ ...event, candidate });
        });
      });
  }, [candidate]);

  function sendLogToBackend(event) {
    fetch('http://localhost:5001/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
  }

  return (
    <div className="app-container">
      <div className="header">
        <span className="header-icon" role="img" aria-label="camera">🎥</span>
        <span className="title">Proctoring Interview Dashboard</span>
      </div>

      {!candidate ? (
        <div style={{ margin: '32px 0', textAlign: 'center' }}>
          <input
            type="text"
            placeholder="Enter candidate name"
            value={inputName}
            onChange={e => setInputName(e.target.value)}
            style={{ padding: 8, fontSize: 16, borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
          />
          <button
            onClick={() => { if (inputName.trim()) setCandidate(inputName.trim()); }}
            style={{ padding: '8px 18px', fontWeight: 600, background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >Start</button>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 16, color: '#3b82f6', fontWeight: 600 }}>
            Candidate: {candidate}
          </div>

          <div className="video-section">
            <div className="video-box">
              <video ref={videoRef} autoPlay width="640" height="480" />
            </div>
            <VideoRecorder videoRef={videoRef} />
          </div>

          <div className="event-log-section">
            <div className="event-log-title">Event Log</div>
            <ul className="event-list">
              {events.length === 0 && <li>No events detected yet.</li>}
              {events.map((e, i) => (
                <li key={i}>{new Date(e.timestamp).toLocaleString()} - {e.message} {e.object ? `(${e.object})` : ''}</li>
              ))}
            </ul>
          </div>

    
          <div className="event-log-section" style={{ marginTop: 32 }}>
            <div className="event-log-title">Proctoring Report Viewer</div>
            <div style={{ marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Enter candidate name for report"
                value={reportName}
                onChange={e => setReportName(e.target.value)}
                style={{ padding: 8, fontSize: 16, borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
              />
              <button
                onClick={fetchReport}
                style={{ padding: '8px 18px', fontWeight: 600, background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', marginRight: 8 }}
              >Get Report</button>

            </div>

            {reportError && <div style={{ color: 'red', marginBottom: 8 }}>{reportError}</div>}

            {report && (
              <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginTop: 8 }}>
                <div><b>Candidate:</b> {report.candidate}</div>
                <div><b>Interview Duration:</b> {report.interviewDurationMinutes} min</div>
                <div><b>Focus Lost Count:</b> {report.focusLostCount}</div>
                <div><b>Integrity Score:</b> {report.integrityScore}</div>
                <div style={{ marginTop: 8 }}><b>Suspicious Events:</b></div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {report.suspiciousEvents.length === 0 && <li>None</li>}
                  {report.suspiciousEvents.map((ev, idx) => (
                    <li key={idx}>{new Date(ev.timestamp).toLocaleString()} - {ev.message} {ev.object ? `(${ev.object})` : ''}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;*/

import React, { useRef, useEffect, useState } from 'react';
import { setupFocusDetection } from './focusDetection';
import { setupObjectDetection } from './objectDetection';
import VideoRecorder from './VideoRecorder';
import './App.css';

function App() {
  const videoRef = useRef(null);
  const [events, setEvents] = useState([]);
  const [candidate, setCandidate] = useState("");
  const [inputName, setInputName] = useState("");

  const [reportName, setReportName] = useState("");
  const [report, setReport] = useState(null);
  const [reportError, setReportError] = useState("");

  // Fetch report handler
  async function fetchReport() {
    setReport(null);
    setReportError("");
    if (!reportName.trim()) return;
    try {
      const res = await fetch(`http://localhost:5001/api/report?candidate=${encodeURIComponent(reportName.trim())}`);
      if (!res.ok) {
        const err = await res.json();
        setReportError(err.error || 'Error fetching report');
        return;
      }
      const data = await res.json();
      setReport(data);
    } catch (e) {
      setReportError('Error fetching report');
    }
  }

  useEffect(() => {
    if (!candidate) return;
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        videoRef.current.srcObject = stream;

        // Focus detection
        setupFocusDetection(videoRef.current, (event) => {
          event.type = 'focus-lost';
          setEvents(prev => [...prev, event]);
          sendLogToBackend({ ...event, candidate });
        });

        // Object detection
        setupObjectDetection(videoRef.current, (event) => {
          if (event.object) event.type = 'object-detected';
          setEvents(prev => [...prev, event]);
          sendLogToBackend({ ...event, candidate });
        });
      });
  }, [candidate]);

  function sendLogToBackend(event) {
    fetch('http://localhost:5001/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event)
    });
  }

  return (
    <div className="app-container">
      <div className="header">
        <span className="header-icon" role="img" aria-label="camera">🎥</span>
        <span className="title">Proctoring Interview Dashboard</span>
      </div>

      {!candidate ? (
        <div style={{ margin: '32px 0', textAlign: 'center' }}>
          <input
            type="text"
            placeholder="Enter candidate name"
            value={inputName}
            onChange={e => setInputName(e.target.value)}
            style={{ padding: 8, fontSize: 16, borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
          />
          <button
            onClick={() => { if (inputName.trim()) setCandidate(inputName.trim()); }}
            style={{ padding: '8px 18px', fontWeight: 600, background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >Start</button>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 16, color: '#3b82f6', fontWeight: 600 }}>
            Candidate: {candidate}
          </div>

          <div className="video-section">
            <div className="video-box">
              <video ref={videoRef} autoPlay width="640" height="480" />
            </div>
            <VideoRecorder videoRef={videoRef} />
          </div>

          <div className="event-log-section">
            <div className="event-log-title">Event Log</div>
            <ul className="event-list">
              {events.length === 0 && <li>No events detected yet.</li>}
              {events.map((e, i) => (
                <li key={i}>{new Date(e.timestamp).toLocaleString()} - {e.message} {e.object ? `(${e.object})` : ''}</li>
              ))}
            </ul>
          </div>

          {/* Proctoring Report Viewer */}
          <div className="event-log-section" style={{ marginTop: 32 }}>
            <div className="event-log-title">Proctoring Report Viewer</div>
            <div style={{ marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Enter candidate name for report"
                value={reportName}
                onChange={e => setReportName(e.target.value)}
                style={{ padding: 8, fontSize: 16, borderRadius: 6, border: '1px solid #ccc', marginRight: 8 }}
              />
              <button
                onClick={fetchReport}
                style={{ padding: '8px 18px', fontWeight: 600, background: '#3b82f6', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', marginRight: 8 }}
              >Get Report</button>

              {/* ✅ Download PDF button */}
              <button
                onClick={() => {
                  if (!reportName.trim()) return;
                  window.open(
                    `http://localhost:5001/api/report/pdf?candidate=${encodeURIComponent(reportName.trim())}`,
                    '_blank'
                  );
                }}
                style={{ padding: '8px 18px', fontWeight: 600, background: '#10b981', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}
              >
                Download PDF
              </button>
            </div>

            {reportError && <div style={{ color: 'red', marginBottom: 8 }}>{reportError}</div>}

            {report && (
              <div style={{ background: '#fff', borderRadius: 8, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginTop: 8 }}>
                <div><b>Candidate:</b> {report.candidate}</div>
                <div><b>Interview Duration:</b> {report.interviewDurationMinutes} min</div>
                <div><b>Focus Lost Count:</b> {report.focusLostCount}</div>
                <div><b>Integrity Score:</b> {report.integrityScore}</div>
                <div style={{ marginTop: 8 }}><b>Suspicious Events:</b></div>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {report.suspiciousEvents.length === 0 && <li>None</li>}
                  {report.suspiciousEvents.map((ev, idx) => (
                    <li key={idx}>{new Date(ev.timestamp).toLocaleString()} - {ev.message} {ev.object ? `(${ev.object})` : ''}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
