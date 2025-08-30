import { useState } from 'react';

export default function Home() {
  const [gender, setGender] = useState('男子');

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">武内ソフトテニス塾 - 動画解析アプリ</h1>
      <div className="flex space-x-4 mb-6">
        <button onClick={() => setGender('男子')} className={`px-4 py-2 rounded ${gender === '男子' ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>男子</button>
        <button onClick={() => setGender('女子')} className={`px-4 py-2 rounded ${gender === '女子' ? 'bg-pink-500 text-white' : 'bg-gray-300'}`}>女子</button>
      </div>
      <p className="mb-4">現在の選択: <strong>{gender}</strong></p>
      <input type="file" accept="video/*" className="mb-4" />
      <div className="p-4 bg-white rounded shadow-md w-full max-w-lg text-center">
        <p>動画解析結果はここに表示されます。</p>
      </div>
    </div>
  );
}
