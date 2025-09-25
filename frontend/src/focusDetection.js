// focusDetection.js
// MediaPipe Face Detection logic for focus, absence, and multiple faces
import { FaceDetection } from '@mediapipe/face_detection';
import { Camera } from '@mediapipe/camera_utils';

export function setupFocusDetection(videoElement, onEvent) {
  let lastFaceTime = Date.now();
  let lastFocusTime = Date.now();
  let focusLost = false;
  let noFace = false;
  let multipleFaces = false;

  const faceDetection = new FaceDetection({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`,
  });

  faceDetection.setOptions({
    model: 'short',
    minDetectionConfidence: 0.5,
  });

  faceDetection.onResults((results) => {
    if (results.detections.length === 0) {
      // No face detected
      if (Date.now() - lastFaceTime > 10000 && !noFace) {
        noFace = true;
        onEvent({ type: 'no_face', message: 'No face detected', timestamp: new Date() });
      }
    } else {
      if (noFace) noFace = false;
      lastFaceTime = Date.now();
      // Multiple faces
      if (results.detections.length > 1 && !multipleFaces) {
        multipleFaces = true;
        onEvent({ type: 'multiple_faces', message: 'Multiple faces detected', timestamp: new Date() });
      } else if (results.detections.length === 1 && multipleFaces) {
        multipleFaces = false;
      }
      // Focus detection (face center near center of frame)
      const face = results.detections[0];
      const box = face.boundingBox;
      const centerX = box.xCenter;
      if ((centerX < 0.3 || centerX > 0.7) && Date.now() - lastFocusTime > 5000 && !focusLost) {
        focusLost = true;
        onEvent({ type: 'focus_lost', message: 'User looking away', timestamp: new Date() });
      } else if (centerX >= 0.3 && centerX <= 0.7 && focusLost) {
        focusLost = false;
      }
      if (centerX >= 0.3 && centerX <= 0.7) {
        lastFocusTime = Date.now();
      }
    }
  });

  const camera = new Camera(videoElement, {
    onFrame: async () => {
      await faceDetection.send({ image: videoElement });
    },
    width: 640,
    height: 480,
  });
  camera.start();
}
