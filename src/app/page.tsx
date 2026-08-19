'use client'

import { useState } from 'react'
import { ShoppingCart, Star, Check, Package, Gift, Phone, ShieldCheck, ChevronRight } from 'lucide-react'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1500)
  }

  const products = [
    { name: "Ведмедики Гаммі", price: "250 грн/кг", image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600&h=600&fit=crop" },
    { name: "Кислі черв'ячки", price: "280 грн/кг", image: "https://images.unsplash.com/photo-1599827885880-99e7428e3d0f?w=600&h=600&fit=crop" },
    { name: "Фруктові дольки", price: "300 грн/кг", image: "https://images.unsplash.com/photo-1518714032070-761e311a3d60?w=600&h=600&fit=crop" },
    { name: "Полуничні сердечка", price: "320 грн/кг", image: "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?w=600&h=600&fit=crop" },
  ]

  return (
    <main className="min-h-screen bg-pink-50 text-stone-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-black text-pink-500 tracking-tight flex items-center gap-2">
            🍬 SweetLife
          </div>
          <a href="#order" className="bg-pink-500 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-pink-600 transition shadow-md shadow-pink-200">
            Замовити
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-4 py-12 md:py-24 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-stone-900">
          Справжній рай для любителів <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">мармеладу</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-2xl mx-auto">
          Найсмачніший, найсвіжіший жувальний мармелад преміум якості. Збери свій ідеальний бокс солодощів!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#assortment" className="bg-white text-pink-600 border-2 border-pink-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-50 transition w-full sm:w-auto">
            Дивитись асортимент
          </a>
          <a href="#order" className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition shadow-lg shadow-pink-300 w-full sm:w-auto flex items-center justify-center gap-2">
            Зібрати бокс <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Assortment Gallery */}
      <section id="assortment" className="bg-white py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black text-center mb-10">Наші хіти продажів</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((p, i) => (
              <div key={i} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-pink-50 border border-pink-100">
                <div className="aspect-square relative overflow-hidden">
                  <img src={p.image} alt={p.name} className="object-cover w-full h-full group-hover:scale-110 transition duration-500" />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-stone-800 mb-1 leading-tight">{p.name}</h3>
                  <p className="text-pink-600 font-black text-sm">{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm text-center border border-pink-100">
            <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-pink-600">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Преміум якість</h3>
            <p className="text-stone-500 text-sm">Використовуємо лише натуральні соки та екстракти.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm text-center border border-pink-100">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-500">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Подарункові бокси</h3>
            <p className="text-stone-500 text-sm">Ідеальний подарунок, що точно підніме настрій!</p>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm text-center border border-pink-100">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Швидка доставка</h3>
            <p className="text-stone-500 text-sm">Відправка Новою Поштою у день замовлення.</p>
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section id="order" className="py-16 px-4 bg-white border-t border-stone-100">
        <div className="max-w-md mx-auto">
          {success ? (
            <div className="bg-green-50 border-2 border-green-500 p-8 rounded-3xl text-center shadow-xl shadow-green-100 animate-in fade-in zoom-in duration-500">
              <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-green-700 mb-2">Замовлення прийнято!</h3>
              <p className="text-green-600 font-medium">
                Дякуємо! Наш менеджер скоро зв'яжеться з вами для уточнення складу вашого боксу.
              </p>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-pink-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-500 to-orange-400"></div>
              <h2 className="text-3xl font-black text-center mb-2">Оформити замовлення</h2>
              <p className="text-center text-stone-500 text-sm mb-8">Залиште дані і ми зберемо ідеальний мікс для вас!</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1 ml-1">Ім'я</label>
                  <input required type="text" placeholder="Ваше ім'я" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1 ml-1">Телефон</label>
                  <input required type="tel" placeholder="+38 (000) 000-00-00" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-1 ml-1">Вага боксу</label>
                  <select className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition font-medium">
                    <option>Бокс 500г - 150 грн</option>
                    <option>Бокс 1кг - 290 грн</option>
                    <option>Мега-бокс 2кг - 550 грн</option>
                  </select>
                </div>
                
                <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-xl py-4 font-black text-lg mt-4 shadow-lg shadow-pink-200 hover:shadow-pink-300 hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" />
                      ЗАМОВИТИ
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-2 text-stone-400 text-xs font-medium">
                <ShieldCheck className="w-4 h-4" /> Ваші дані захищені
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-10 px-4 text-center">
        <h3 className="font-black text-xl text-white mb-4">🍬 SweetLife</h3>
        <p className="text-sm mb-6 max-w-md mx-auto">Ми робимо життя солодшим! Тільки найкращий мармелад для вас та ваших близьких.</p>
        <div className="flex justify-center items-center gap-6 mb-8 text-white">
          <a href="#" className="hover:text-pink-400 transition"><Phone className="w-5 h-5" /></a>
        </div>
        <p className="text-xs border-t border-stone-800 pt-6">© 2026 SweetLife. Всі права захищені.</p>
      </footer>
    </main>
  )
}
