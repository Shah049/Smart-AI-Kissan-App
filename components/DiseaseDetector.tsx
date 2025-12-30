
import React, { useState, useRef } from 'react';
import { analyzeCropDisease } from '../services/geminiService';

const DiseaseDetector: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState('Wheat');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const crops = ['Wheat', 'Rice', 'Cotton', 'Maize'];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64Data = image.split(',')[1];
      const analysis = await analyzeCropDisease(base64Data, selectedCrop);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      setResult("Error analyzing image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-emerald-600 p-6 text-white text-center">
          <h2 className="text-2xl font-bold">Crop Health Scanner</h2>
          <p className="opacity-90">Upload a photo of your crop to detect diseases instantly</p>
        </div>

        <div className="p-6 md:p-10 space-y-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/2 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">1. Select Crop Type</label>
              <div className="grid grid-cols-2 gap-3">
                {crops.map((crop) => (
                  <button
                    key={crop}
                    onClick={() => setSelectedCrop(crop)}
                    className={`py-3 rounded-xl font-medium border-2 transition-all ${
                      selectedCrop === crop
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-700'
                        : 'border-slate-100 text-slate-500 hover:border-emerald-200'
                    }`}
                  >
                    {crop}
                  </button>
                ))}
              </div>

              <div className="pt-4">
                <label className="block text-sm font-semibold text-slate-700 mb-2">2. Upload Crop Photo</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center cursor-pointer hover:border-emerald-400 transition-colors bg-slate-50"
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  {image ? (
                    <img src={image} alt="Crop preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                  ) : (
                    <div className="space-y-2">
                      <i className="fa-solid fa-camera text-4xl text-emerald-600"></i>
                      <p className="text-slate-500 font-medium">Click to capture or upload image</p>
                    </div>
                  )}
                </div>
              </div>

              <button
                disabled={!image || loading}
                onClick={startAnalysis}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
                  !image || loading ? 'bg-slate-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-lg'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center space-x-2">
                    <i className="fa-solid fa-circle-notch animate-spin"></i>
                    <span>Analyzing...</span>
                  </span>
                ) : 'Scan Crop Health'}
              </button>
            </div>

            <div className="w-full md:w-1/2 min-h-[300px]">
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 h-full">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center space-x-2">
                  <i className="fa-solid fa-microscope text-emerald-600"></i>
                  <span>Analysis Results</span>
                </h3>
                {result ? (
                  <div className="prose prose-emerald max-w-none text-slate-700 whitespace-pre-line">
                    {result}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                    <i className="fa-solid fa-file-waveform text-4xl mb-4 opacity-20"></i>
                    <p>Analysis will appear here after scanning</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetector;
