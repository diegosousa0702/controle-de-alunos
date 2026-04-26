import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PremiumSuccess() {
  const { refresh } = useAuth();

  useEffect(() => {
    // Webhook may take a moment to mark the user premium. Re-poll a few times.
    let attempts = 0;
    const tick = () => {
      refresh();
      if (++attempts < 5) setTimeout(tick, 2000);
    };
    tick();
  }, [refresh]);

  return (
    <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 grid place-items-center mb-4">
        <CheckCircle2 size={26} />
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Pagamento recebido!</h1>
      <p className="text-slate-600 mt-2">
        Estamos confirmando sua assinatura com o Mercado Pago. Isso pode levar alguns segundos.
      </p>
      <Link to="/dashboard" className="mt-6 inline-flex bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-3 rounded-xl">
        Ir para meus alunos
      </Link>
    </div>
  );
}
