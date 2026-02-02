
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginPageProps {
  onLoginSuccess: (success: boolean) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulando delay de segurança
    setTimeout(() => {
      if (key === 'AMAZING777') {
        onLoginSuccess(true);
        navigate('/admin');
      } else {
        setError('Chave de acesso inválida. Tente novamente.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-white w-full max-w-md rounded-[48px] shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-[#0F172A] p-12 text-center">
          <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-6 shadow-xl">
            <i className="fa-solid fa-shield-halved text-white text-2xl"></i>
          </div>
          <h2 className="text-2xl font-heading font-black text-white uppercase italic tracking-tighter">Área do <span className="text-amber-500">Gestor</span></h2>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em] mt-3">Amazing Shop Control Center</p>
        </div>

        <form onSubmit={handleLogin} className="p-12 space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-1">Chave Mestra</label>
            <div className="relative">
              <input 
                type="password"
                required
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-5 font-mono text-center text-2xl tracking-widest text-[#0F172A] outline-none focus:border-amber-500 transition-all"
                placeholder="••••••••"
                autoFocus
              />
              {error && (
                <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center mt-4 animate-bounce">
                  <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                </p>
              )}
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0F172A] text-white py-6 rounded-2xl font-heading font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-xl shadow-[#0F172A]/10 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-3">
                <i className="fa-solid fa-circle-notch animate-spin"></i> A Verificar
              </span>
            ) : 'Desbloquear Acesso'}
          </button>
          
          <div className="text-center pt-4">
            <button 
              type="button" 
              onClick={() => navigate('/home')}
              className="text-gray-400 hover:text-[#0F172A] text-[10px] font-black uppercase tracking-widest transition-colors"
            >
              Voltar para a Loja
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
