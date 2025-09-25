// objectDetection.js
// Uses TensorFlow.js COCO-SSD for object detection
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import '@tensorflow/tfjs';

export async function setupObjectDetection(videoElement, onEvent) {
  const model = await cocoSsd.load();
  let lastDetected = { phone: 0, book: 0, laptop: 0 };
  const detectionInterval = 2000; // ms

  async function detectFrame() {
    if (videoElement.readyState === 4) {
      const predictions = await model.detect(videoElement);
      const now = Date.now();
      predictions.forEach(pred => {
        if ((pred.class === 'cell phone' || pred.class === 'book' || pred.class === 'laptop') && pred.score > 0.6) {
          if (now - lastDetected[pred.class.replace('cell phone','phone')] > detectionInterval) {
            lastDetected[pred.class.replace('cell phone','phone')] = now;
            onEvent({
              type: 'object_detected',
              object: pred.class,
              message: `${pred.class.charAt(0).toUpperCase() + pred.class.slice(1)} detected`,
              timestamp: new Date()
            });
          }
        }
      });
    }
    setTimeout(detectFrame, detectionInterval);
  }
  detectFrame();
}
