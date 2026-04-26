import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, Users, Crown } from 'lucide-react';

export default function Landing() {
  return (
    <div className="space-y-16">
      <section className="text-center pt-8 pb-4">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <GraduationCap size={14} />
          Para professores de reforço escolar
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 max-w-3xl mx-auto">
          Organize seus alunos sem cadernos, planilhas ou WhatsApp bagunçado.
        </h1>
        <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
          Um sistema simples para registrar alunos, acompanhar turmas e centralizar suas anotações.
          Crie sua conta grátis e libere o sistema completo com o plano Premium.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-3 rounded-xl"
          >
            Criar conta grátis <ArrowRight size={16} />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-semibold px-5 py-3 rounded-xl"
          >
            Já tenho conta
          </Link>
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: Users, title: 'Cadastro de alunos', desc: 'Nome, turma e observações em um só lugar.' },
          { icon: GraduationCap, title: 'Pronto em segundos', desc: 'Sem instalação, funciona no celular e no computador.' },
          { icon: Crown, title: 'Premium acessível', desc: 'Mensalidade simbólica para destravar tudo.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-700 grid place-items-center mb-3">
              <Icon size={18} />
            </div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-600 mt-1">{desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
        <div className="grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Plano Premium</h2>
            <p className="text-slate-600 mt-2">Acesso completo a todas as ferramentas, sem limite de alunos.</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              {['Cadastro ilimitado de alunos', 'Edição e exclusão simples', 'Acesso pelo celular e computador', 'Suporte por email'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" /> {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-brand-50 rounded-xl p-6 text-center">
            <p className="text-sm font-semibold text-brand-700 uppercase">Mensal</p>
            <p className="text-4xl font-extrabold text-slate-900 mt-2">R$ 29,90</p>
            <p className="text-sm text-slate-600">por mês, cancele quando quiser</p>
            <Link
              to="/signup"
              className="mt-4 inline-flex w-full justify-center bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-3 rounded-xl"
            >
              Começar agora
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
