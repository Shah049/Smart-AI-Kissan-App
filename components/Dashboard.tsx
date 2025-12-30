
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { getYieldPrediction } from '../services/geminiService';

const Dashboard: React.FC = () => {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [loadingPrediction, setLoadingPrediction] = useState(false);
  
  const mockStats = [
    { name: 'Wheat', yield: 45, color: '#10b981' },
    { name: 'Cotton', yield: 32, color: '#3b82f6' },
    { name: 'Rice', yield: 58, color: '#f59e0b' },
    { name: 'Maize', yield: 24, color: '#ec4899' },
  ];

  const distributionData = [
    { name: 'Healthy', value: 75, color: '#10b981' },
    { name: 'At Risk', value: 15, color: '#f59e0b' },
    { name: 'Infected', value: 10, color: '#ef4444' },
  ];

  const handlePredict = async (crop: string) => {
    setLoadingPrediction(true);
    try {
      const res = await getYieldPrediction(crop, "5", "Loamy");
      setPrediction(res);
    } catch (e) {
      setPrediction("Prediction failed.");
    } finally {
      setLoadingPrediction(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-emerald-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 font-medium">Avg Yield</span>
            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-chart-simple text-emerald-600"></i>
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">42.5 <span className="text-sm font-normal text-slate-400">Maunds/Acre</span></p>
          <p className="text-xs text-emerald-600 mt-2 font-bold">+12% from last season</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 font-medium">Water Usage</span>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-droplet text-blue-600"></i>
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">12.2k <span className="text-sm font-normal text-slate-400">Gallons</span></p>
          <p className="text-xs text-blue-600 mt-2 font-bold">-5% optimized efficiency</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-orange-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 font-medium">Disease Alerts</span>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-bug text-orange-600"></i>
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">2 <span className="text-sm font-normal text-slate-400">Active</span></p>
          <p className="text-xs text-orange-600 mt-2 font-bold">Rust detected in Area 4</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-purple-500">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-500 font-medium">Market Price</span>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-coins text-purple-600"></i>
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">Rs. 3.2k <span className="text-sm font-normal text-slate-400">/40kg</span></p>
          <p className="text-xs text-purple-600 mt-2 font-bold">Wheat price up 2.4%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
              <i className="fa-solid fa-chart-column text-emerald-600"></i>
              <span>Season Yield Comparison (Mounds/Acre)</span>
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockStats}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="yield" radius={[6, 6, 0, 0]}>
                    {mockStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
              <i className="fa-solid fa-wand-magic-sparkles text-emerald-600"></i>
              <span>AI Yield Predictor</span>
            </h3>
            <div className="flex flex-wrap gap-3 mb-6">
              {['Wheat', 'Cotton', 'Rice', 'Maize'].map(crop => (
                <button
                  key={crop}
                  onClick={() => handlePredict(crop)}
                  className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-100 hover:bg-emerald-100 transition-colors"
                >
                  Predict {crop}
                </button>
              ))}
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 min-h-[150px]">
              {loadingPrediction ? (
                <div className="flex justify-center py-8">
                  <div className="w-8 h-8 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
                </div>
              ) : prediction ? (
                <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-line">
                  {prediction}
                </div>
              ) : (
                <p className="text-slate-400 text-center py-8 italic">Select a crop above to generate an AI prediction based on Pakistan's current soil and weather conditions.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar analytics */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Field Health Status</h3>
            <div className="h-[200px] w-full flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-4">
              {distributionData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Upcoming Tasks</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-xl">
                <div className="mt-1"><i className="fa-solid fa-circle-exclamation text-red-500"></i></div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Check Wheat Rust</p>
                  <p className="text-xs text-slate-500">Sector B showing symptoms</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-emerald-50 rounded-xl">
                <div className="mt-1"><i className="fa-solid fa-clock text-emerald-500"></i></div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Irrigation Cycle</p>
                  <p className="text-xs text-slate-500">Scheduled for 5:00 AM tomorrow</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-xl">
                <div className="mt-1"><i className="fa-solid fa-truck-droplet text-blue-500"></i></div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Fertilizer Order</p>
                  <p className="text-xs text-slate-500">Expected arrival: Nov 24</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
