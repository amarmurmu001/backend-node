const PDFDocument = require('pdfkit');
const asyncHandler = require('express-async-handler');

const generateReport = asyncHandler(async (req, res) => {
  const { text, label, confidence, toxic_keywords } = req.body;

  const doc = new PDFDocument();
  let buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {
    let pdfData = Buffer.concat(buffers);
    res.writeHead(200, {
      'Content-Length': Buffer.byteLength(pdfData),
      'Content-Type': 'application/pdf',
      'Content-disposition': 'attachment;filename=CyberComplaint_Report.pdf',
    });
    res.end(pdfData);
  });

  doc.fontSize(20).text('Cyberbullying Complaint Report', { align: 'center' });
  doc.moveDown();
  doc.fontSize(14).text(`Date: ${new Date().toLocaleString()}`);
  doc.moveDown();
  doc.fontSize(12).text(`Scanned Text:`, { underline: true });
  doc.text(text || 'N/A');
  doc.moveDown();
  doc.text(`Toxicity Label: ${label || 'N/A'}`);
  doc.text(`Confidence: ${confidence ? confidence + '%' : 'N/A'}`);
  doc.text(`Flagged Keywords: ${toxic_keywords ? toxic_keywords.join(', ') : 'None'}`);
  
  doc.moveDown();
  doc.text('This is an auto-generated report meant for official NGO/Cyber-complaint purposes.', { align: 'center', fontSize: 10 });
  
  doc.end();
});

module.exports = {
  generateReport
};
