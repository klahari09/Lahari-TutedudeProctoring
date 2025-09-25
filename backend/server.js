/*const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGO_URI = 'mongodb://localhost:27017/tutedude';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Log schema
const logSchema = new mongoose.Schema({
  type: String,
  message: String,
  object: String,
  timestamp: Date,
  candidate: String,
});
const Log = mongoose.model('sessionlogs', logSchema);

// Report schema
const reportSchema = new mongoose.Schema({
  candidate: String,
  interviewDurationMinutes: Number,
  focusLostCount: Number,
  suspiciousEvents: [logSchema],
  integrityScore: Number,
  generatedAt: { type: Date, default: Date.now }
});
const Report = mongoose.model('reports', reportSchema);

// Store log
app.post('/api/log', async (req, res) => {
  try {
    const log = new Log({ ...req.body, timestamp: req.body.timestamp ? req.body.timestamp : new Date() });
    await log.save();
    res.status(200).json({ message: 'Log stored in DB' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to store log', details: err.message });
  }
});

// Fetch candidate report and store in DB
app.get('/api/report', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    if (!candidate) return res.status(400).json({ error: 'Candidate is required' });

    const logs = await Log.find({ candidate }).sort({ timestamp: 1 });
    if (!logs.length) return res.status(404).json({ error: 'No report found for this candidate' });

    // Interview duration
    const startTime = logs[0].timestamp;
    const endTime = logs[logs.length - 1].timestamp;
    const interviewDurationMinutes = Math.round((endTime - startTime) / 60000);

    // Focus lost count
    const focusLostCount = logs.filter(l => l.type === 'focus-lost').length;

    // Suspicious events
    const suspiciousEvents = logs.filter(l =>
      l.type === 'focus-lost' ||
      l.type === 'object-detected' ||
      l.type === 'multiple-faces' ||
      l.type === 'not-in-screen'
    );

    // Integrity score calculation (5 points deduction per suspicious event)
    let integrityScore = 100 - suspiciousEvents.length * 5;
    integrityScore = Math.max(0, integrityScore);

    // Create report object
    const reportData = {
      candidate,
      interviewDurationMinutes,
      focusLostCount,
      suspiciousEvents,
      integrityScore
    };

    // Save report in DB
    await Report.findOneAndUpdate(
      { candidate },
      reportData,
      { upsert: true, new: true } // creates if not exists
    );

    res.json(reportData);

  } catch (err) {
    res.status(500).json({ error: 'Failed to generate report', details: err.message });
  }
});

// Fetch all logs optionally by candidate
app.get('/api/logs', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    const query = candidate ? { candidate } : {};
    const logs = await Log.find(query).sort({ timestamp: 1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

// Fetch all saved reports
app.get('/api/reports', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    const query = candidate ? { candidate } : {};
    const reports = await Report.find(query).sort({ generatedAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));*/

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const PDFDocument = require('pdfkit');   // <--- added
const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGO_URI = 'mongodb://localhost:27017/tutedude';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Log schema
const logSchema = new mongoose.Schema({
  type: String,
  message: String,
  object: String,
  timestamp: Date,
  candidate: String,
});
const Log = mongoose.model('sessionlogs', logSchema);

// Report schema
const reportSchema = new mongoose.Schema({
  candidate: String,
  interviewDurationMinutes: Number,
  focusLostCount: Number,
  suspiciousEvents: [logSchema],
  integrityScore: Number,
  generatedAt: { type: Date, default: Date.now }
});
const Report = mongoose.model('reports', reportSchema);

// Store log
app.post('/api/log', async (req, res) => {
  try {
    const log = new Log({ ...req.body, timestamp: req.body.timestamp ? req.body.timestamp : new Date() });
    await log.save();
    res.status(200).json({ message: 'Log stored in DB' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to store log', details: err.message });
  }
});

// Fetch candidate report and store in DB
app.get('/api/report', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    if (!candidate) return res.status(400).json({ error: 'Candidate is required' });

    const logs = await Log.find({ candidate }).sort({ timestamp: 1 });
    if (!logs.length) return res.status(404).json({ error: 'No report found for this candidate' });

    // Interview duration
    const startTime = logs[0].timestamp;
    const endTime = logs[logs.length - 1].timestamp;
    const interviewDurationMinutes = Math.round((endTime - startTime) / 60000);

    // Focus lost count
    const focusLostCount = logs.filter(l => l.type === 'focus-lost').length;

    // Suspicious events
    const suspiciousEvents = logs.filter(l =>
      l.type === 'focus-lost' ||
      l.type === 'object-detected' ||
      l.type === 'multiple-faces' ||
      l.type === 'not-in-screen'
    );

    // Integrity score calculation (5 points deduction per suspicious event)
    let integrityScore = 100 - suspiciousEvents.length * 5;
    integrityScore = Math.max(0, integrityScore);

    // Create report object
    const reportData = {
      candidate,
      interviewDurationMinutes,
      focusLostCount,
      suspiciousEvents,
      integrityScore
    };

    // Save report in DB
    await Report.findOneAndUpdate(
      { candidate },
      reportData,
      { upsert: true, new: true } // creates if not exists
    );

    res.json(reportData);

  } catch (err) {
    res.status(500).json({ error: 'Failed to generate report', details: err.message });
  }
});

// ✅ Generate PDF report
app.get('/api/report/pdf', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    if (!candidate) return res.status(400).send("Candidate is required");

    const report = await Report.findOne({ candidate }).sort({ generatedAt: -1 });
    if (!report) return res.status(404).send("No report found for this candidate");

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=${candidate}_report.pdf`);

    doc.pipe(res);

    // Report Title
    doc.fontSize(20).text("Proctoring Report", { align: "center" });
    doc.moveDown();

    // Candidate info
    doc.fontSize(14).text(`Candidate: ${report.candidate}`);
    doc.text(`Interview Duration: ${report.interviewDurationMinutes} minutes`);
    doc.text(`Focus Lost Count: ${report.focusLostCount}`);
    doc.text(`Integrity Score: ${report.integrityScore}`);
    doc.moveDown();

    // Suspicious Events
    doc.fontSize(16).text("Suspicious Events:", { underline: true });
    if (report.suspiciousEvents.length === 0) {
      doc.text("None");
    } else {
      report.suspiciousEvents.forEach(ev => {
        doc.fontSize(12).text(
          `${new Date(ev.timestamp).toLocaleString()} - ${ev.message} ${ev.object ? `(${ev.object})` : ""}`
        );
      });
    }

    doc.end();

  } catch (err) {
    console.error("PDF generation error:", err);
    res.status(500).send("Failed to generate PDF");
  }
});

// Fetch all logs optionally by candidate
app.get('/api/logs', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    const query = candidate ? { candidate } : {};
    const logs = await Log.find(query).sort({ timestamp: 1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

// Fetch all saved reports
app.get('/api/reports', async (req, res) => {
  try {
    const candidate = req.query.candidate;
    const query = candidate ? { candidate } : {};
    const reports = await Report.find(query).sort({ generatedAt: -1 });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


