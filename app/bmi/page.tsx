import React from 'react';

const App = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full space-y-6 text-center transform transition-transform duration-300 hover:scale-105">
                <h1 className="text-3xl font-extrabold text-gray-800">BMI Calculator</h1>
                <p className="text-lg text-gray-600">คำนวณ BMI</p>

                {/* Placeholder for the BMI image */}
                <div className="flex justify-center">
                    <img src="/bmi.png" alt="aaa" />

                </div>

                {/* Weight input section */}
                <div className="text-left space-y-2">
                    <label htmlFor="weight" className="block text-sm font-medium text-gray-700">
                        ป้อนน้ำหนัก (กิโลกรัม)
                    </label>
                    <input
                        type="number"
                        id="weight"
                        placeholder="เช่น 60"
                        className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                    />
                </div>

                {/* Height input section */}
                <div className="text-left space-y-2">
                    <label htmlFor="height" className="block text-sm font-medium text-gray-700">
                        ป้อนส่วนสูง (เซนติเมตร)
                    </label>
                    <input
                        type="number"
                        id="height"
                        placeholder="เช่น 170"
                        className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                    />
                </div>

                {/* Action buttons */}
                <div className="flex space-x-4">
                    <button
                        className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        คำนวณ BMI
                    </button>
                    <button
                        className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                    >
                        รีเซ็ต
                    </button>
                </div>

                {/* Result display */}
                <div className="bg-gray-200 p-4 rounded-lg text-lg font-semibold text-gray-700">
                    ค่า BMI ที่คำนวณได้ : 0.00
                </div>
            </div>
        </div>
    );
};

export default App;
