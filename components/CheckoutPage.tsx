
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, Order } from '../types';
import { STORE_INFO } from '../constants';

interface CheckoutPageProps {
  cart: CartItem[];
  onOrderComplete: (order: Order) => void;
  clearCart: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, onOrderComplete, clearCart }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'express'
  });
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [shippingCost, setShippingCost] = useState(5000);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal + shippingCost;

  const handleGetLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        setFormData(prev => ({ ...prev, address: `Coordenadas Detectadas: ${latitude.toFixed(4)}, ${longitude.toFixed(4)} (Luanda, Angola)` }));
        setShippingCost(3500); // Desconto por localização exata detectada
        setIsLocating(false);
      }, (error) => {
        console.error("Erro ao obter GPS:", error);
        alert("Não foi possível obter sua localização. Por favor, insira o endereço manualmente.");
        setIsLocating(false);
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trackingCode = `AMZ-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      trackingCode,
      items: [...cart],
      subtotal,
      shipping: shippingCost,
      total,
      status: 'pending',
      paymentMethod: formData.paymentMethod,
      customerName: formData.name,
      customerPhone: formData.phone,
      address: formData.address,
      location: location || undefined,
      createdAt: new Date().toISOString()
    };

    onOrderComplete(newOrder);
    clearCart();
    navigate(`/track-order?code=${trackingCode}`);
  };

  if (cart.length === 0) return <div className="py-24 text-center">Carrinho vazio para checkout.</div>;

  return (
    <div className="py-20 max-w-7xl mx-auto px-4 animate-in fade-in duration-700">
      <h1 className="text-5xl font-heading font-black mb-16 uppercase italic tracking-tighter text-[#0F172A]">Finalizar <span className="text-amber-500">Compra</span></h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Secção 1: Identificação */}
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-heading font-black mb-8 uppercase italic flex items-center gap-3">
                <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-[12px] text-[#0F172A]">1</span> Dados de Entrega
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Nome Completo</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-amber-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Telefone (Luanda/Angola)</label>
                  <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" placeholder="9xx xxx xxx" className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-amber-500 transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <div className="flex justify-between items-end mb-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Endereço de Entrega</label>
                    <button type="button" onClick={handleGetLocation} className="text-amber-600 font-black text-[9px] uppercase tracking-widest flex items-center gap-2 hover:text-[#0F172A] transition-colors">
                      {isLocating ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-location-crosshairs"></i>}
                      {isLocating ? 'A Localizar GPS...' : 'Usar minha localização'}
                    </button>
                  </div>
                  <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} rows={3} className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-amber-500 transition-all" placeholder="Rua, Bairro, Ponto de referência..." />
                </div>
              </div>
            </div>

            {/* Secção 2: Pagamento */}
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
              <h3 className="text-xl font-heading font-black mb-8 uppercase italic flex items-center gap-3">
                <span className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-[12px] text-[#0F172A]">2</span> Método de Pagamento
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button type="button" onClick={() => setFormData({...formData, paymentMethod: 'express'})} className={`p-6 rounded-3xl border-2 transition-all flex items-center gap-4 ${formData.paymentMethod === 'express' ? 'border-amber-500 bg-amber-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                  <i className="fa-solid fa-mobile-screen-button text-2xl text-amber-500"></i>
                  <div className="text-left">
                    <p className="font-black text-sm uppercase">Multicaixa Express</p>
                    <p className="text-[10px] text-gray-500">Pagamento instantâneo</p>
                  </div>
                </button>
                <button type="button" onClick={() => setFormData({...formData, paymentMethod: 'transfer'})} className={`p-6 rounded-3xl border-2 transition-all flex items-center gap-4 ${formData.paymentMethod === 'transfer' ? 'border-amber-500 bg-amber-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                  <i className="fa-solid fa-building-columns text-2xl text-amber-500"></i>
                  <div className="text-left">
                    <p className="font-black text-sm uppercase">Transferência Bancária</p>
                    <p className="text-[10px] text-gray-500">Confirmar com comprovativo</p>
                  </div>
                </button>
              </div>

              {formData.paymentMethod === 'transfer' && (
                <div className="mt-8 p-8 bg-[#0F172A] rounded-3xl text-white animate-in zoom-in duration-300">
                  <p className="text-[10px] font-black uppercase tracking-widest text-amber-500 mb-4">Dados para Transferência (BAI)</p>
                  <p className="text-xs font-mono break-all mb-2">{STORE_INFO.banking[0].iban}</p>
                  <p className="text-[10px] font-bold opacity-60">Titular: {STORE_INFO.banking[0].holder}</p>
                </div>
              )}
            </div>

            <button type="submit" className="w-full bg-[#0F172A] text-white py-8 rounded-[32px] font-heading font-black uppercase tracking-widest text-lg hover:bg-amber-500 transition-all shadow-2xl flex items-center justify-center gap-4 group">
              Confirmar e Gerar Rastreio <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
            </button>
          </form>
        </div>

        {/* Resumo lateral */}
        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-sm h-fit">
            <h2 className="text-2xl font-heading font-black mb-8 uppercase italic tracking-tight text-[#0F172A]">Resumo</h2>
            <div className="space-y-6">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm font-bold">
                  <span className="text-gray-500">{item.quantity}x {item.name}</span>
                  <span className="text-[#0F172A]">{(item.price * item.quantity).toLocaleString('pt-AO')} KZ</span>
                </div>
              ))}
              <div className="pt-6 border-t border-gray-50 space-y-4">
                <div className="flex justify-between text-xs font-black uppercase text-gray-400">
                  <span>Subtotal</span>
                  <span>{subtotal.toLocaleString('pt-AO')} KZ</span>
                </div>
                <div className="flex justify-between text-xs font-black uppercase text-amber-600">
                  <span>Frete (GPS Calculado)</span>
                  <span>{shippingCost.toLocaleString('pt-AO')} KZ</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-gray-100">
                  <span className="font-heading font-black uppercase text-xl italic text-[#0F172A]">Total</span>
                  <span className="text-3xl font-heading font-black text-amber-500">{total.toLocaleString('pt-AO')} KZ</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-amber-500 p-8 rounded-[40px] text-[#0F172A]">
            <div className="flex gap-4 items-start">
              <i className="fa-solid fa-shield-check text-2xl mt-1"></i>
              <div>
                <p className="font-black uppercase text-xs">Compra Segura</p>
                <p className="text-[10px] font-bold opacity-80 leading-relaxed mt-1">Os seus dados estão protegidos por criptografia de ponta a ponta na Amazing Shop.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
