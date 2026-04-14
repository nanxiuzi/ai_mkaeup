import React from 'react';

export default function Tutorial() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">化妆教程</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">基础妆容步骤</h2>
            <ol className="space-y-4">
              <li className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">1</span>
                <div>
                  <h3 className="font-medium text-gray-800">底妆</h3>
                  <p className="text-gray-600 mt-1">使用适合自己肤质的粉底，均匀涂抹在面部。</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">2</span>
                <div>
                  <h3 className="font-medium text-gray-800">眼妆</h3>
                  <p className="text-gray-600 mt-1">选择适合的眼影颜色，从浅到深逐渐过渡。</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">3</span>
                <div>
                  <h3 className="font-medium text-gray-800">腮红</h3>
                  <p className="text-gray-600 mt-1">在苹果肌位置轻扫腮红，营造自然红润感。</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 flex-shrink-0">4</span>
                <div>
                  <h3 className="font-medium text-gray-800">唇妆</h3>
                  <p className="text-gray-600 mt-1">选择适合的口红颜色，均匀涂抹。</p>
                </div>
              </li>
            </ol>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">化妆技巧</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-medium text-gray-800">选择适合的色调</h3>
                <p className="text-gray-600 mt-1">根据自己的肤色选择适合的化妆品色调，冷色调适合皮肤偏白的人，暖色调适合皮肤偏黄的人。</p>
              </div>
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-medium text-gray-800">工具清洁</h3>
                <p className="text-gray-600 mt-1">定期清洁化妆刷和海绵，避免细菌滋生。</p>
              </div>
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-medium text-gray-800">护肤基础</h3>
                <p className="text-gray-600 mt-1">化妆前做好基础护肤，保持皮肤水润，妆容会更服帖。</p>
              </div>
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-medium text-gray-800">练习技巧</h3>
                <p className="text-gray-600 mt-1">多练习眼线和睫毛膏的使用，掌握正确的手法。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}