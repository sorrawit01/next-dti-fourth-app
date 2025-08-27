import React from 'react';

const App = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-8 transform transition-transform duration-500 hover:scale-105">
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-extrabold text-blue-800 tracking-wide mb-2">
                        Car Installment Calculator
                    </h1>
                    <p className="text-xl text-gray-600">คำนวณ Car Installment</p>
                    <div className="mt-4 flex justify-center">
                        <img src="/car.png" alt="Car" className="w-16 h-16" />

                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label htmlFor="carPrice" className="block text-gray-700 font-semibold mb-2">
                            ราคารถยนต์ (บาท)
                        </label>
                        <input
                            type="number"
                            id="carPrice"
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            placeholder="กรอกราคารถยนต์"
                        />
                    </div>

                    <div>
                        <label htmlFor="downPayment" className="block text-gray-700 font-semibold mb-2">
                            เงินดาวน์ (บาท)
                        </label>
                        <input
                            type="number"
                            id="downPayment"
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            placeholder="กรอกเงินดาวน์"
                        />
                    </div>

                    <div>
                        <label htmlFor="interestRate" className="block text-gray-700 font-semibold mb-2">
                            ดอกเบี้ยต่อปี (%)
                        </label>
                        <input
                            type="number"
                            id="interestRate"
                            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                            placeholder="กรอกดอกเบี้ย"
                        />
                    </div>

                    <div>
                        <label htmlFor="downPaymentPercent" className="block text-gray-700 font-semibold mb-2">
                            เงินดาวน์ (%)
                        </label>
                        <div className="flex flex-wrap gap-4">
                            {[15, 20, 25, 30, 35].map((percent, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        id={`downPayment-${percent}`}
                                        name="downPaymentPercent"
                                        value={percent}
                                        className="form-radio h-5 w-5 text-blue-600 rounded-full cursor-pointer"
                                    />
                                    <label htmlFor={`downPayment-${percent}`} className="text-gray-600">
                                        {percent}%
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between space-x-4">
                        <label htmlFor="loanTerm" className="flex-1 text-gray-700 font-semibold">
                            จำนวนเดือนที่ผ่อน
                        </label>
                        <select
                            id="loanTerm"
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        >
                            {[...Array(12).keys()].map((i) => (
                                <option key={i + 1} value={i + 1}>
                                    {i + 1} เดือน
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-8 flex justify-center space-x-4">
                    <button className="flex-1 bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105 active:scale-95 shadow-lg">
                        คำนวณ
                    </button>
                    <button className="flex-1 bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-xl hover:bg-gray-400 transition-colors duration-300 transform hover:scale-105 active:scale-95 shadow-lg">
                        รีเซ็ต
                    </button>
                </div>

                <div className="mt-8 text-center bg-blue-100 p-4 rounded-xl border border-blue-200">
                    <p className="text-2xl font-bold text-blue-800">
                        ค่างวดต่อเดือน :{' '}
                        <span className="text-blue-600">0.00</span>
                        <span className="text-gray-600 font-normal ml-1">บาท</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default App;
