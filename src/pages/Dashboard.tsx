import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, Lock, Plus, Pencil, Trash2, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api, type Student } from '../lib/api';

export default function Dashboard() {
  const { user } = useAuth();
  const isPremium = user?.plan === 'premium';

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [formName, setFormName] = useState('');
  const [formClass, setFormClass] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const { students } = await api.listStudents();
      setStudents(students);
    } catch (err) {
      const e = err as Error & { code?: string };
      if (e.code !== 'PREMIUM_REQUIRED') {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isPremium) loadStudents();
    else setLoading(false);
  }, [isPremium]);

  const openNew = () => {
    setEditing(null);
    setFormName('');
    setFormClass('');
    setFormNotes('');
    setShowForm(true);
  };

  const openEdit = (s: Student) => {
    setEditing(s);
    setFormName(s.name);
    setFormClass(s.class_name ?? '');
    setFormNotes(s.notes ?? '');
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = { name: formName, class_name: formClass || undefined, notes: formNotes || undefined };
      if (editing) {
        await api.updateStudent(editing.id, payload);
      } else {
        await api.createStudent(payload);
      }
      setShowForm(false);
      await loadStudents();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s: Student) => {
    if (!confirm(`Excluir o aluno "${s.name}"? Essa ação não pode ser desfeita.`)) return;
    await api.deleteStudent(s.id);
    await loadStudents();
  };

  if (!isPremium) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-700 grid place-items-center mb-4">
            <Lock size={26} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Olá, {user?.name?.split(' ')[0]}!</h1>
          <p className="text-slate-600 mt-2">
            Sua conta está criada, mas o sistema completo é exclusivo para assinantes do plano Premium.
          </p>

          <div className="mt-6 bg-brand-50 border border-brand-100 rounded-xl p-5 text-left">
            <p className="text-xs font-semibold text-brand-700 uppercase">O que libera com o Premium</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              <li>• Cadastro ilimitado de alunos</li>
              <li>• Edição e exclusão simples</li>
              <li>• Acesso pelo celular e computador</li>
            </ul>
          </div>

          <Link
            to="/premium"
            className="mt-6 inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-5 py-3 rounded-xl"
          >
            <Crown size={16} /> Assinar Plano Premium
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meus alunos</h1>
          <p className="text-sm text-slate-600">Gerencie sua lista de alunos do reforço.</p>
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-4 py-2 rounded-lg"
        >
          <Plus size={16} /> Adicionar aluno
        </button>
      </div>

      {error && <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</div>}

      {loading ? (
        <div className="text-center text-slate-500 py-12">Carregando...</div>
      ) : students.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
          <Users className="mx-auto text-slate-400" size={28} />
          <p className="mt-3 font-semibold text-slate-700">Nenhum aluno cadastrado ainda</p>
          <p className="text-sm text-slate-500">Clique em "Adicionar aluno" para começar.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {students.map((s) => (
            <div key={s.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-slate-900">{s.name}</h3>
                  {s.class_name && (
                    <p className="text-xs text-brand-700 bg-brand-50 inline-block px-2 py-0.5 rounded mt-1">{s.class_name}</p>
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(s)}
                    className="text-slate-500 hover:text-slate-900 p-1"
                    aria-label={`Editar ${s.name}`}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(s)}
                    className="text-slate-500 hover:text-red-600 p-1"
                    aria-label={`Excluir ${s.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              {s.notes && <p className="text-sm text-slate-600 mt-2 whitespace-pre-line">{s.notes}</p>}
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div
          className="fixed inset-0 bg-slate-900/50 grid place-items-center p-4 z-30"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowForm(false);
          }}
        >
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl"
          >
            <h2 className="text-xl font-bold text-slate-900">{editing ? 'Editar aluno' : 'Novo aluno'}</h2>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Nome *</label>
                <input
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  placeholder="Nome do aluno"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Turma</label>
                <input
                  value={formClass}
                  onChange={(e) => setFormClass(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  placeholder="Ex: 6º ano A"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Observações</label>
                <textarea
                  rows={3}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                  placeholder="Dificuldades, contato do responsável, etc."
                />
              </div>
            </div>

            <div className="mt-6 flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold"
              >
                {saving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
