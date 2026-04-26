import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, Crown } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

/**
 * Local fallback "checkout" used only when MP_ACCESS_TOKEN isn't configured.
 * Lets you simulate a successful payment so the rest of the flow works.
 */
export default function PremiumTestCheckout() {
  const { refresh } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    setLoading(true);
    setError(null);
    try {
      await api.devActivate();
      await refresh();
      navigate('/premium/success');
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-700 grid place-items-center mb-4">
        <Crown size={26} />
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Checkout de teste</h1>
      <p className="text-slate-600 mt-2 text-sm">
        O Mercado Pago ainda não está configurado. Use este botão para simular um pagamento e
        testar o fluxo completo de liberação Premium.
      </p>

      {error && <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</div>}

      <button
        onClick={handlePay}
        disabled={loading}
        className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold px-5 py-3 rounded-xl"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Crown size={16} />}
        Simular pagamento aprovado
      </button>

      <Link to="/premium" className="mt-3 inline-block text-xs text-slate-500 hover:text-slate-700 underline">
        Voltar
      </Link>
    </div>
  );
}
