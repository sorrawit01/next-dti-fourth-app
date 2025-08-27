import React from 'react'

export default function Home() {
  return (
    <body className="bg-gray-100 flex items-center justify-center min-h-screen p-4">

      <div className="text-center p-8 bg-white rounded-3xl shadow-2xl max-w-5xl w-full">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">เครื่องมือคำนวณออนไลน์</h1>
        <p className="text-lg text-gray-600 mb-12">เลือกประเภทการคำนวณที่คุณต้องการ</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* <!-- BMI Card --> */}
          <a href="your_bmi_calculator_page.html" className="card bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center cursor-pointer border-4 border-transparent hover:border-blue-500">
            <div className="icon bg-blue-100 mb-6">
              {/* <!-- SVG Icon for BMI --> */}
              <img src="/bmi.png" alt="aaa" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">คำนวณ BMI</h2>
            <p className="text-center text-gray-500">คำนวณดัชนีมวลกายเพื่อประเมินน้ำหนักที่เหมาะสมของคุณ</p>
          </a>

          {/* <!-- BMR Card --> */}
          <a href="your_bmr_calculator_page.html" className="card bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center cursor-pointer border-4 border-transparent hover:border-green-500">
            <div className="icon bg-green-100 mb-6">
              {/* <!-- SVG Icon for BMR --> */}
              <img src="/bmr.png" alt="bbb" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">คำนวณ BMR</h2>
            <p className="text-center text-gray-500">คำนวณอัตราการเผาผลาญพลังงานขั้นพื้นฐาน</p>
          </a>

          {/* <!-- Car Installment Card --> */}
          <a href="your_car_installment_page.html" className="card bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center cursor-pointer border-4 border-transparent hover:border-red-500">
            <div className="icon bg-red-100 mb-6">
              {/* <!-- SVG Icon for Car Installment --> */}
              <img src="/car.png" alt="ccc" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">คำนวณผ่อนรถ</h2>
            <p className="text-center text-gray-500">คำนวณยอดผ่อนชำระค่างวดรถยนต์ต่อเดือน</p>
          </a>
        </div>

        <div className="mt-12 text-center text-gray-400">
          <p>&copy; 2024 เครื่องมือคำนวณออนไลน์. </p>
        </div>
      </div>
    </body>
  )
}
