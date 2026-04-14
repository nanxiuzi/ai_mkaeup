import React, { useState, useRef, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import * as faceapi from 'face-api.js';

export default function Home() {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('natural');
  const [opacity, setOpacity] = useState(0.8);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const makeupStyles = [
    { id: 'natural', name: '自然妆', description: '日常淡妆' },
    { id: 'glam', name: ' Glam妆', description: '浓妆艳抹' },
    { id: 'office', name: '办公妆', description: '专业干练' },
    { id: 'date', name: '约会妆', description: '温柔可人' },
    { id: 'party', name: '派对妆', description: '光彩夺目' },
  ];
  
  // Load face-api.js models
  useEffect(() => {
    const loadModels = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
        await faceapi.nets.faceLandmark68Net.loadFromUri('/models');
        setIsModelLoaded(true);
      } catch (error) {
        console.error('Error loading face-api models:', error);
      }
    };
    loadModels();
  }, []);
  
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraOn(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };
  
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraOn(false);
    }
  };
  
  useEffect(() => {
    if (isCameraOn && isModelLoaded && videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      const draw = async () => {
        if (ctx && video.readyState === 4) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          // Draw video frame
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          // Detect faces
          const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks();
          
          // Apply makeup effect based on selected style
          applyMakeupEffect(ctx, detections);
        }
        requestAnimationFrame(draw);
      };
      
      const animationId = requestAnimationFrame(draw);
      
      return () => {
        cancelAnimationFrame(animationId);
      };
    }
  }, [isCameraOn, isModelLoaded, selectedStyle, opacity]);
  
  const applyMakeupEffect = (ctx: CanvasRenderingContext2D, detections: any[]) => {
    ctx.globalAlpha = opacity;
    
    detections.forEach(detection => {
      const landmarks = detection.landmarks;
      if (landmarks) {
        // Apply foundation
        applyFoundation(ctx, landmarks);
        
        // Apply eye makeup
        applyEyeMakeup(ctx, landmarks);
        
        // Apply lipstick
        applyLipstick(ctx, landmarks);
        
        // Apply blush
        applyBlush(ctx, landmarks);
      }
    });
    
    ctx.globalAlpha = 1;
  };
  
  const applyFoundation = (ctx: CanvasRenderingContext2D, landmarks: any) => {
    const facePoints = landmarks.getJawOutline();
    if (facePoints.length > 0) {
      ctx.beginPath();
      ctx.moveTo(facePoints[0].x, facePoints[0].y);
      for (let i = 1; i < facePoints.length; i++) {
        ctx.lineTo(facePoints[i].x, facePoints[i].y);
      }
      ctx.closePath();
      
      switch (selectedStyle) {
        case 'natural':
          ctx.fillStyle = 'rgba(255, 248, 240, 0.3)';
          break;
        case 'glam':
          ctx.fillStyle = 'rgba(255, 245, 238, 0.4)';
          break;
        case 'office':
          ctx.fillStyle = 'rgba(255, 249, 242, 0.35)';
          break;
        case 'date':
          ctx.fillStyle = 'rgba(255, 240, 245, 0.3)';
          break;
        case 'party':
          ctx.fillStyle = 'rgba(255, 235, 238, 0.4)';
          break;
        default:
          ctx.fillStyle = 'rgba(255, 248, 240, 0.3)';
      }
      
      ctx.fill();
    }
  };
  
  const applyEyeMakeup = (ctx: CanvasRenderingContext2D, landmarks: any) => {
    const leftEye = landmarks.getLeftEye();
    const rightEye = landmarks.getRightEye();
    
    // Draw eyeshadow
    [leftEye, rightEye].forEach(eye => {
      ctx.beginPath();
      ctx.moveTo(eye[0].x, eye[0].y);
      for (let i = 1; i < eye.length; i++) {
        ctx.lineTo(eye[i].x, eye[i].y);
      }
      ctx.closePath();
      
      switch (selectedStyle) {
        case 'natural':
          ctx.fillStyle = 'rgba(240, 240, 240, 0.4)';
          break;
        case 'glam':
          ctx.fillStyle = 'rgba(128, 0, 128, 0.3)';
          break;
        case 'office':
          ctx.fillStyle = 'rgba(200, 200, 200, 0.3)';
          break;
        case 'date':
          ctx.fillStyle = 'rgba(255, 105, 180, 0.2)';
          break;
        case 'party':
          ctx.fillStyle = 'rgba(255, 69, 0, 0.3)';
          break;
        default:
          ctx.fillStyle = 'rgba(240, 240, 240, 0.4)';
      }
      
      ctx.fill();
    });
  };
  
  const applyLipstick = (ctx: CanvasRenderingContext2D, landmarks: any) => {
    const lips = landmarks.getMouth();
    if (lips.length > 0) {
      ctx.beginPath();
      ctx.moveTo(lips[0].x, lips[0].y);
      for (let i = 1; i < lips.length; i++) {
        ctx.lineTo(lips[i].x, lips[i].y);
      }
      ctx.closePath();
      
      switch (selectedStyle) {
        case 'natural':
          ctx.fillStyle = 'rgba(255, 182, 193, 0.4)';
          break;
        case 'glam':
          ctx.fillStyle = 'rgba(255, 0, 100, 0.5)';
          break;
        case 'office':
          ctx.fillStyle = 'rgba(255, 105, 180, 0.3)';
          break;
        case 'date':
          ctx.fillStyle = 'rgba(255, 192, 203, 0.5)';
          break;
        case 'party':
          ctx.fillStyle = 'rgba(219, 112, 147, 0.6)';
          break;
        default:
          ctx.fillStyle = 'rgba(255, 182, 193, 0.4)';
      }
      
      ctx.fill();
    }
  };
  
  const applyBlush = (ctx: CanvasRenderingContext2D, landmarks: any) => {
    // Get cheek points
    const leftCheek = landmarks.positions[2];
    const rightCheek = landmarks.positions[14];
    
    // Draw blush on left cheek
    ctx.beginPath();
    ctx.arc(leftCheek.x, leftCheek.y, 30, 0, Math.PI * 2);
    
    // Draw blush on right cheek
    ctx.moveTo(rightCheek.x + 30, rightCheek.y);
    ctx.arc(rightCheek.x, rightCheek.y, 30, 0, Math.PI * 2);
    
    switch (selectedStyle) {
      case 'natural':
        ctx.fillStyle = 'rgba(255, 182, 193, 0.3)';
        break;
      case 'glam':
        ctx.fillStyle = 'rgba(255, 105, 180, 0.4)';
        break;
      case 'office':
        ctx.fillStyle = 'rgba(255, 192, 203, 0.2)';
        break;
      case 'date':
        ctx.fillStyle = 'rgba(255, 160, 122, 0.3)';
        break;
      case 'party':
        ctx.fillStyle = 'rgba(255, 99, 71, 0.4)';
        break;
      default:
        ctx.fillStyle = 'rgba(255, 182, 193, 0.3)';
    }
    
    ctx.fill();
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">AI化妆镜</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-md overflow-hidden">
              <div className="relative aspect-video bg-gray-100">
                {!isCameraOn ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">开启摄像头</h2>
                    <p className="text-gray-600 mb-4 text-center max-w-md">
                      请允许访问摄像头，开始体验AI化妆镜的神奇效果
                    </p>
                    <button 
                      onClick={startCamera}
                      className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-medium"
                    >
                      开启摄像头
                    </button>
                  </div>
                ) : (
                  <>
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      className="w-full h-full object-cover"
                    />
                    <canvas 
                      ref={canvasRef} 
                      className="absolute inset-0 w-full h-full"
                    />
                    <button 
                      onClick={stopCamera}
                      className="absolute top-4 right-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
              
              {isCameraOn && (
                <div className="p-4 border-t">
                  <label className="block text-gray-600 mb-2">妆容透明度</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={opacity} 
                    onChange={(e) => setOpacity(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>
          
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">选择妆容风格</h2>
              <div className="space-y-3">
                {makeupStyles.map((style) => (
                  <div 
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`cursor-pointer p-4 rounded-lg transition-all ${selectedStyle === style.id ? 'bg-pink-100 border-2 border-pink-400' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'}`}
                  >
                    <h3 className="font-medium text-gray-800">{style.name}</h3>
                    <p className="text-sm text-gray-600">{style.description}</p>
                  </div>
                ))}
              </div>
              
              {isCameraOn && (
                <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-pink-400 to-purple-400 text-white py-3 rounded-lg hover:opacity-90 transition-opacity font-medium">
                    保存当前妆容
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}