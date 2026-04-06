import Tesseract from 'tesseract.js';
import fs from 'fs';

export const scanReceipt = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;

    const result = await Tesseract.recognize(filePath, 'eng');
    const text = result.data.text;
    
    // Basic regex to find potential dollar amounts like 12.50 or $45.99
    const amountMatch = text.match(/\d+\.\d{2}/g);
    let suggestedAmount = 0;
    
    if (amountMatch && amountMatch.length > 0) {
        // Receipt total is usually the largest amount on the receipt
        const amounts = amountMatch.map(a => parseFloat(a));
        suggestedAmount = Math.max(...amounts);
    }

    res.json({
        success: true,
        extractedText: text.substring(0, 500), // Return partial text for context
        suggestedAmount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  } finally {
    // Robust cleanup: ensure file is deleted even if Tesseract fails
    if (req.file && req.file.path) {
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    }
  }
};
