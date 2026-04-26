import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, CheckCircle2, Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function Premium() {
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const handleSubscribe = async () => {
    setLoading(true);
    setError(null);
    setInfo(null);
    try {
      const res = await api.createCheckout();
      if (res.sandbox) {
        setInfo(res.message ?? 'Modo de teste. Configure as credenciais do Mercado Pago para checkout real.');
      }
      window.location.href = res.init_point;
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  const handleDevActivate = async () => {
    if (!confirm('Ativar Premium em modo de teste por 30 dias?')) return;
    setLoading(true);
    setError(null);
    try {
      await api.devActivate();
      await refresh();
      navigate('/dashboard');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (user?.plan === 'premium') {
    return (
      <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-700 grid place-items-center mb-4">
          <Crown size={26} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Você já é Premium 🎉</h1>
        <p className="text-slate-600 mt-2">
          Acesso completo liberado{user.premium_until ? ` até ${new Date(user.premium_until).toLocaleDateString('pt-BR')}` : ''}.
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-6 inline-flex bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-3 rounded-xl"
        >
          Ir para meus alunos
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 grid place-items-center">
            <Crown size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Plano Premium</h1>
            <p className="text-sm text-slate-600">Libere o sistema completo de gestão de alunos.</p>
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-50 rounded-xl p-5">
            <p className="text-xs font-semibold text-slate-500 uppercase">Mensal</p>
            <p className="text-3xl font-extrabold text-slate-900 mt-1">R$ 29,90</p>
            <p className="text-xs text-slate-500">cobrado mensalmente, cancele quando quiser</p>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            {['Cadastro ilimitado de alunos', 'Edição e exclusão simples', 'Acesso pelo celular e computador', 'Suporte por email'].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600" /> {f}
              </li>
            ))}
          </ul>
        </div>

        {error && <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</div>}
        {info && <div className="mt-4 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{info}</div>}

        <button
          onClick={handleSubscribe}
          disabled={loading}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold px-5 py-3 rounded-xl"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Crown size={16} />}
          Assinar Plano Premium
        </button>

        <button
          onClick={handleDevActivate}
          disabled={loading}
          className="mt-3 w-full text-xs text-slate-500 hover:text-slate-700 underline"
        >
          Ativar em modo de teste (30 dias) — só funciona quando o Mercado Pago não está configurado
        </button>

        <p className="mt-4 text-xs text-slate-500 text-center">
          Pagamento processado pelo Mercado Pago. Cancele a qualquer momento.
        </p>
      </div>
    </div>
  );
}
