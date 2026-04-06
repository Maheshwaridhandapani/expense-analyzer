import { useState } from "react";
import axios from "axios";
import { UploadCloud, CheckCircle2, AlertCircle, Plus } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

export default function OCR() {
  const { currency } = useCurrency();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("receipt", file);

    try {
      const res = await axios.post("/ocr/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError("Document processing failed. Please ensure clear image quality.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleSaveAsExpense = async () => {
       try {
          const d = new Date();
          await axios.post("/expenses", { 
              amount: result.suggestedAmount || 0.01, 
              category: "Other", 
              date: d.toISOString().split("T")[0], 
              description: "Receipt Import" 
          });
          alert("Transaction saved to ledger.");
       } catch (err) {
          console.error("Error saving transaction", err);
          alert("Error processing save request.");
       }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-neo-text dark:text-dark-text tracking-tight">Document Upload</h1>
        <p className="text-neo-muted dark:text-dark-muted mt-1 font-medium">Capture structured data from your physical receipts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-neo-text dark:text-dark-text">Select Document</h3>
          
          <div className="border-2 border-dashed border-neo-border dark:border-dark-border bg-neo-bg/50 dark:bg-dark-bg/30 rounded-2xl p-8 hover:bg-neo-bg dark:hover:bg-dark-bg/80 transition-colors text-center cursor-pointer relative group">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center space-y-4 transform transition-transform group-hover:-translate-y-1">
              <div className="p-4 bg-neo-tint dark:bg-dark-card rounded-full shadow-sm text-neo-blue">
                 <UploadCloud size={32} />
              </div>
              <div>
                 <p className="text-sm font-semibold text-neo-text dark:text-neo-tint">Choose or drag file</p>
                 <p className="text-xs text-neo-muted dark:text-dark-muted mt-1.5">PNG, JPG, or PDF (Max 5MB)</p>
              </div>
            </div>
          </div>

          {preview && (
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-neo-border dark:border-dark-border">
              <img src={preview} alt="Document Preview" className="w-full h-48 object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-neo-text/80 to-transparent flex items-end">
                <p className="text-white text-xs font-medium truncate p-4">{file.name}</p>
              </div>
            </div>
          )}

          <button 
            onClick={handleUpload} 
            disabled={!file || loading}
            className={`w-full btn-primary flex justify-center py-3.5 text-base font-semibold ${(!file || loading) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Processing Document...' : 'Extract Data'}
          </button>
          
          {error && (
             <div className="flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-500/10 p-4 rounded-xl text-sm font-medium border border-red-100 dark:border-red-500/20 shadow-sm">
                 <AlertCircle size={18} />
                 {error}
             </div>
          )}
        </div>

        {/* Results Col */}
        <div className="card shadow-sm border-t-4 border-t-neo-purple relative">
           <h3 className="text-xl font-bold dark:text-dark-text mb-6">Extraction Report</h3>
           
           {loading && (
               <div className="absolute inset-0 bg-white/50 dark:bg-dark-card/50 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-20">
                   <div className="w-10 h-10 border-4 border-neo-border border-t-neo-blue rounded-full animate-spin"></div>
                   <p className="text-sm font-semibold text-neo-text dark:text-dark-text mt-4">Parsing Data Blocks...</p>
               </div>
           )}

           {!loading && !result && (
               <div className="flex flex-col items-center justify-center h-64 text-neo-muted dark:text-dark-muted bg-neo-bg/50 dark:bg-dark-bg/50 rounded-xl border border-dashed border-neo-border dark:border-dark-border">
                    <CheckCircle2 size={32} className="mb-3 opacity-40 text-neo-blue" />
                    <p className="font-medium text-sm">Upload a document to view mapped data</p>
               </div>
           )}

           {!loading && result && (
               <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300">
                   <div className="flex items-center gap-3 text-green-600 bg-green-50 dark:bg-green-500/10 dark:text-green-400 p-4 rounded-xl font-medium border border-green-100 dark:border-green-500/20 shadow-sm">
                       <CheckCircle2 size={20} />
                       Data mapped successfully
                   </div>
                   
                   <div className="bg-neo-bg dark:bg-dark-bg/50 border border-neo-border dark:border-dark-border p-6 rounded-xl space-y-2 shadow-inner">
                       <p className="text-sm text-neo-muted dark:text-dark-muted font-semibold uppercase tracking-wide">Calculated Total</p>
                       <h2 className="text-5xl font-bold text-neo-text dark:text-dark-text tracking-tight flex items-baseline gap-1">
                           <span className="text-3xl text-neo-muted">{currency.symbol}</span>
                           {result.suggestedAmount > 0 ? result.suggestedAmount.toFixed(2) : "0.00"}
                       </h2>
                       
                       {result.suggestedAmount === 0 && (
                           <p className="text-xs text-orange-600 font-medium bg-orange-50 dark:bg-orange-500/10 p-2.5 rounded-lg border border-orange-100 dark:border-orange-500/20 mt-3 flex items-start gap-2">
                             <AlertCircle size={14} className="mt-0.5 shrink-0" />
                             Confidence low. Please verify numeric sum manually.
                           </p>
                       )}
                   </div>
                   
                   <div>
                       <div className="flex justify-between items-center mb-2">
                          <h4 className="text-sm font-semibold text-neo-text dark:text-gray-300">Raw Document Digest</h4>
                          <span className="text-xs font-semibold px-2 py-0.5 bg-neo-border dark:bg-dark-border rounded text-neo-muted dark:text-dark-muted">TXT</span>
                       </div>
                       <div className="bg-neo-bg dark:bg-dark-bg p-4 rounded-xl border border-neo-border dark:border-dark-border text-xs text-neo-muted dark:text-dark-muted whitespace-pre-wrap max-h-40 overflow-y-auto font-mono shadow-inner shadow-black/5 leading-relaxed">
                           {result.extractedText}
                       </div>
                   </div>
                   
                   <button 
                      onClick={handleSaveAsExpense}
                      className="w-full flex items-center justify-center gap-2 bg-neo-text hover:bg-gray-800 dark:bg-dark-border dark:hover:bg-gray-700 text-white font-semibold py-3.5 px-4 rounded-xl transition-all shadow-md active:scale-[0.98]"
                   >
                       <Plus size={18} />
                       Add to Ledger
                   </button>
               </div>
           )}
        </div>
      </div>
    </div>
  );
}
