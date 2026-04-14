import React from 'react';

export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">个人中心</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">个人信息</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-600 mb-2">邮箱</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                  placeholder="example@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-2">肤质</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400">
                  <option value="">选择肤质</option>
                  <option value="dry">干性</option>
                  <option value="oily">油性</option>
                  <option value="combination">混合性</option>
                  <option value="sensitive">敏感性</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-600 mb-2">脸型</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400">
                  <option value="">选择脸型</option>
                  <option value="round">圆形</option>
                  <option value="square">方形</option>
                  <option value="oval">椭圆形</option>
                  <option value="heart">心形</option>
                  <option value="diamond">菱形</option>
                </select>
              </div>
              <button className="w-full bg-gradient-to-r from-pink-400 to-purple-400 text-white py-2 rounded-lg hover:opacity-90 transition-opacity">
                保存设置
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 md:col-span-2">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">保存的妆容</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <div className="w-full h-32 bg-gray-200 rounded-md mb-3"></div>
                <h3 className="font-medium text-gray-800">自然妆</h3>
                <button className="mt-2 text-sm text-pink-600 hover:underline">使用</button>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <div className="w-full h-32 bg-gray-200 rounded-md mb-3"></div>
                <h3 className="font-medium text-gray-800">办公妆</h3>
                <button className="mt-2 text-sm text-pink-600 hover:underline">使用</button>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <div className="w-full h-32 bg-gray-200 rounded-md mb-3 flex items-center justify-center">
                  <span className="text-gray-400">+ 保存新妆容</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">会员订阅</h2>
              <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl p-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800">升级到高级会员</h3>
                    <p className="text-gray-600 mt-2">解锁更多化妆风格和高级功能</p>
                  </div>
                  <button className="mt-4 md:mt-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity">
                    立即升级
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}