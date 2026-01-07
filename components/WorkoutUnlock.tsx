
import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import { verifyWorkoutWithAI } from '../services/geminiService';

interface WorkoutUnlockProps {
  onUnlock: (minutes: number, xp: number) => void;
}

export const WorkoutUnlock: React.FC<WorkoutUnlockProps> = ({ onUnlock }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [useCamera, setUseCamera] = useState(false);
  const [result, setResult] = useState<{ verified: boolean, message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const webcamRef = useRef<Webcam>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setImage(imageSrc);
      setUseCamera(false);
      setResult(null);
    }
  }, [webcamRef]);

  const handleVerify = async () => {
    if (!image) return;
    
    setIsVerifying(true);
    const base64Data = image.split(',')[1];
    const aiResult = await verifyWorkoutWithAI(base64Data);
    
    setResult(aiResult);
    setIsVerifying(false);

    if (aiResult.verified) {
      onUnlock(30, 100); // 30 mins, 100 XP
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-morphism rounded-3xl p-10 border-2 border-dashed border-slate-700 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        
        <i className="fas fa-camera text-5xl text-blue-500 mb-6"></i>
        <h2 className="text-3xl font-black mb-2">Workout Verification</h2>
        <p className="text-slate-400 mb-8">Take a photo of your workout to unlock 30m of bonus Screentime and 100 XP.</p>

        {!image && !useCamera && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setUseCamera(true)}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-3 shadow-lg shadow-blue-600/20"
            >
              <i className="fas fa-video"></i>
              <span>Use Live Camera</span>
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-2xl font-bold transition-all border border-slate-700 flex items-center justify-center space-x-3"
            >
              <i className="fas fa-upload"></i>
              <span>Upload Photo</span>
            </button>
          </div>
        )}

        {useCamera && !image && (
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-blue-500/50 shadow-2xl mx-auto max-w-sm">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full aspect-video object-cover"
                videoConstraints={{ facingMode: "user" }}
              />
            </div>
            <div className="flex justify-center gap-4">
              <button 
                onClick={capture}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-bold flex items-center space-x-2"
              >
                <i className="fas fa-camera-retro"></i>
                <span>Capture Photo</span>
              </button>
              <button 
                onClick={() => setUseCamera(false)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {image && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="relative group max-w-sm mx-auto">
              <img src={image} alt="Proof" className="rounded-2xl shadow-2xl border-2 border-slate-700 w-full aspect-video object-cover" />
              <button 
                onClick={() => { setImage(null); setResult(null); }}
                className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            {isVerifying ? (
              <div className="py-4 flex flex-col items-center">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-blue-400 font-bold animate-pulse tracking-widest text-sm uppercase">AI is analyzing your workout...</p>
              </div>
            ) : result ? (
              <div className={`p-6 rounded-2xl border-2 animate-in slide-in-from-top-2 duration-300 ${result.verified ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
                <div className="flex items-center space-x-3 mb-2 justify-center">
                  <i className={`fas ${result.verified ? 'fa-circle-check text-emerald-500' : 'fa-circle-xmark text-red-500'} text-2xl`}></i>
                  <h4 className={`text-xl font-bold ${result.verified ? 'text-emerald-500' : 'text-red-500'}`}>
                    {result.verified ? 'Verification Success!' : 'Verification Failed'}
                  </h4>
                </div>
                <p className="text-slate-300">{result.message}</p>
                {result.verified && (
                  <div className="mt-4 flex justify-center space-x-4">
                    <span className="bg-emerald-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black tracking-tighter uppercase">+100 XP Reward</span>
                    <span className="bg-blue-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black tracking-tighter uppercase">+30M Screen Bank</span>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={handleVerify}
                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-xl shadow-blue-600/30 w-full uppercase tracking-widest text-sm"
              >
                Submit for Verification
              </button>
            )}
          </div>
        )}

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 opacity-50">
        <div className="text-center p-4">
           <i className="fas fa-heart-pulse mb-2 text-xl text-blue-400"></i>
           <p className="text-[10px] uppercase font-bold text-slate-500">Cardio Activity</p>
        </div>
        <div className="text-center p-4 border-x border-slate-800/50">
           <i className="fas fa-weight-hanging mb-2 text-xl text-blue-400"></i>
           <p className="text-[10px] uppercase font-bold text-slate-500">Strength Training</p>
        </div>
        <div className="text-center p-4">
           <i className="fas fa-person-running mb-2 text-xl text-blue-400"></i>
           <p className="text-[10px] uppercase font-bold text-slate-500">Mobility & Flex</p>
        </div>
      </div>
    </div>
  );
};
