// arquivo: /components/Sidebar.tsx

import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  CreditCard,
  PiggyBank,
  Target,
  FileText,
  HeartHandshake,
  Calendar,
  Rocket,
  BrainCircuit,
  Award,
  BarChart3,
  Scale,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';

const sidebarItems = [
  { icon: <LayoutDashboard size={20} />, text: 'Minha Dashboard' },
  { icon: <HeartHandshake size={20} />, text: 'Dashboard do Casal' },
  { icon: <ArrowLeftRight size={20} />, text: 'Transações' },
  { icon: <Calendar size={20} />, text: 'Recorrentes' },
  { icon: <Wallet size={20} />, text: 'Categorias' },
  { icon: <CreditCard size={20} />, text: 'Cartões' },
  { icon: <PiggyBank size={20} />, text: 'Poupança' },
  { icon: <Target size={20} />, text: 'Metas' },
  { icon: <FileText size={20} />, text: 'Relatórios' },
  { icon: <HeartHandshake size={20} />, text: 'Saúde Financeira' },
  { icon: <Rocket size={20} />, text: 'Planejamento' },
  { icon: <User size={20} />, text: 'Aposentadoria' },
  { icon: <BrainCircuit size={20} />, text: 'ROI Investimentos' },
  { icon: <Award size={20} />, text: 'Conquistas' },
  { icon: <BarChart3 size={20} />, text: 'Análise de Padrões' },
  { icon: <Scale size={20} />, text: 'Comparação Nacional' },
  { icon: <Settings size={20} />, text: 'Gerenciar Parceiro' },
  { icon: <ShieldCheck size={20} />, text: 'Backup' },
];

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-50 p-4 border-r border-gray-200 flex flex-col">
      <div className="flex items-center gap-2 pb-4 border-b border-gray-200">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg"></div>
        <h1 className="font-bold text-xl text-gray-800">Couple Finance</h1>
      </div>

      <nav className="flex-1 mt-4">
        <ul className="space-y-1">
          {sidebarItems.map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className={`flex items-center gap-3 p-2 rounded-lg text-gray-600 hover:bg-emerald-100 hover:text-emerald-800 transition-colors ${
                  item.text === 'Minha Dashboard' ? 'bg-emerald-100 text-emerald-800 font-semibold' : ''
                }`}
              >
                {item.icon}
                <span className="text-sm">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3 p-2">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <User size={20} className="text-gray-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">Usuário</p>
            <p className="text-xs text-gray-500">user@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}