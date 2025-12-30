
import React, { useState, useEffect } from 'react';
import { getIrrigationForecast } from '../services/geminiService';

const IrrigationPlanner: React.FC = () => {
  const [location, setLocation] = useState<string>('Punjab, Pakistan');
  const [cropType, setCropType] = useState('Wheat');
  const [loading, setLoading] = useState(false);
  const [forecast, setForecast] = useState<string | null>(null);

  const crops = ['Wheat', 'Rice', 'Cotton', 'Maize'];

  const fetchForecast = async () => {
    setLoading(true);
    try {
      const data = await getIrrigationForecast(location, cropType);
      setForecast(data);
    } catch (err) {
      console.error(err);
      setForecast("Failed to load forecast data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
              <i className="fa-solid fa-location-dot text-emerald-600"></i>
              <span>Farm Settings</span>
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Farm Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location (e.g., Multan, Pakistan)"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-1">Active Crop</label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none appearance-none bg-white"
                >
                  {crops.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button
                onClick={fetchForecast}
                disabled={loading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-md active:scale-95"
              >
                {loading ? 'Updating...' : 'Update Forecast'}
              </button>
            </div>
          </div>

          <div className="bg-emerald-900 rounded-2xl shadow-md p-6 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-lg font-bold mb-2">Smart Tip</h3>
              <p className="text-emerald-100 text-sm italic">"Early morning irrigation reduces evaporation by up to 30% during summer months in Pakistan."</p>
            </div>
            <i className="fa-solid fa-lightbulb absolute -bottom-4 -right-4 text-7xl text-emerald-800 opacity-30"></i>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden min-h-[500px]">
            <div className="bg-emerald-600 p-6 flex items-center justify-between text-white">
              <div className="flex items-center space-x-3">
                <i className="fa-solid fa-droplet text-2xl"></i>
                <h2 className="text-xl font-bold">Smart Irrigation Plan</h2>
              </div>
              <div className="text-xs font-bold uppercase tracking-widest bg-emerald-500 px-3 py-1 rounded-full">
                Live Data Grounded
              </div>
            </div>
            
            <div className="p-6 md:p-8">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                  <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                  <p className="text-slate-500 font-medium animate-pulse">Consulting weather satellites & Gemini models...</p>
                </div>
              ) : (
                <div className="prose prose-emerald max-w-none text-slate-700">
                  <div className="mb-6 p-4 bg-emerald-50 rounded-xl border-l-4 border-emerald-500">
                    <p className="text-emerald-900 font-semibold mb-1">Status Overview</p>
                    <p className="text-sm opacity-80">Calculated based on real-time search grounding and agronomic rules for {cropType}.</p>
                  </div>
                  <div className="whitespace-pre-line leading-relaxed">
                    {forecast}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IrrigationPlanner;
