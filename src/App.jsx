import React, { useState } from 'react';

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', agree: false });

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setFormData({ name: '', phone: '', agree: false }); 
  };

  const isFormValid = formData.name && formData.phone && formData.agree;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
          <div className="text-3xl font-black text-orange-600 tracking-tight">
            MODERN<span className="text-gray-900">-HOUSE</span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center font-semibold text-gray-700">
            <a href="#" className="hover:text-orange-600 transition">Asosiy</a>
            <a href="#" className="hover:text-orange-600 transition">Loyihalar</a>
            <a href="#" className="hover:text-orange-600 transition">Aloqa</a>
            
            <button 
              onClick={openModal}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-2xl font-bold transition-all transform active:scale-95 shadow-lg shadow-orange-200"
            >
              Ariza qoldirish
            </button>
          </div>
        </div>
      </nav>

      
      <div className="pt-40 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6">
          Orzuingizdagi uyni <br /> <span className="text-orange-600">Biz bilan quring</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Bizning mutaxassislar sizga eng zamonaviy va qulay uy loyihalarini taqdim etadi.
          Hoziroq ariza qoldiring va bepul konsultatsiyaga ega bo'ling.
        </p>
      </div>

      
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" 
            onClick={closeModal}
          ></div>

          <div className="relative bg-white rounded-[40px] shadow-2xl w-full max-w-md p-10 transform transition-all animate-in zoom-in duration-300">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Murojaat qiling</h2>
              <p className="text-gray-400 mt-2">Ma'lumotlaringiz xavfsiz saqlanadi</p>
            </div>

            <div className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">To'liq ismingiz</label>
                <input 
                  type="text" 
                  placeholder="Masalan: Azizbek" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-700 ml-1">Telefon raqam</label>
                <input 
                  type="tel" 
                  placeholder="+998 90 123 45 67" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all"
                />
              </div>

              <div className="flex items-center gap-3 py-2">
                <input 
                  type="checkbox" 
                  id="check" 
                  className="w-6 h-6 rounded-lg accent-orange-600 cursor-pointer"
                  checked={formData.agree}
                  onChange={(e) => setFormData({...formData, agree: e.target.checked})}
                />
                <label htmlFor="check" className="text-sm text-gray-500 cursor-pointer select-none">
                  Xizmat ko'rsatish shartlariga roziman
                </label>
              </div>

              <div className="flex flex-col gap-4 pt-4">
                <button 
                  disabled={!isFormValid}
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all transform active:scale-95 shadow-xl
                    ${isFormValid 
                      ? 'bg-orange-600 text-white shadow-orange-200 hover:bg-orange-700' 
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  Ma'lumotni yuborish
                </button>

                <button 
                  onClick={closeModal}
                  className="w-full py-4 text-gray-500 font-semibold hover:bg-gray-100 rounded-2xl transition-all"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;