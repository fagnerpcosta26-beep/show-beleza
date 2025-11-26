"use client";

import { useState } from "react";
import { 
  Calendar, LayoutDashboard, Settings, DollarSign, 
  Scissors, Package, Users, Gift, Target, TrendingUp,
  CreditCard, FileText, Percent, BarChart3, Menu, X,
  Clock, CheckCircle2, AlertCircle, Star, Award, MessageSquare,
  ChevronLeft, ChevronRight, Plus, Search, Filter, MoreVertical,
  Bell, User, LogOut, Briefcase, Sparkles, Zap, TrendingDown
} from "lucide-react";

type Section = 
  | "dashboard" 
  | "agenda" 
  | "servicos" 
  | "produtos" 
  | "pacotes" 
  | "profissionais" 
  | "clientes" 
  | "campanhas" 
  | "fidelidade"
  | "financeiro"
  | "fluxo-caixa"
  | "contas-pagar"
  | "relatorios"
  | "comissoes"
  | "indicadores"
  | "gestao";

export default function Show() {
  const [activeSection, setActiveSection] = useState<Section>("agenda");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Dados mock para agenda
  const horarios = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
  const profissionais = [
    { id: 1, nome: "Carlos Mendes", cor: "gradient-futuristic-primary" },
    { id: 2, nome: "Ana Paula", cor: "gradient-futuristic-success" },
    { id: 3, nome: "Beatriz Lima", cor: "gradient-futuristic-secondary" },
  ];

  const agendamentos = [
    { profissionalId: 1, horario: "09:00", cliente: "João Silva", servico: "Corte + Barba", duracao: 1, status: "confirmado" },
    { profissionalId: 1, horario: "11:00", cliente: "Pedro Costa", servico: "Corte", duracao: 1, status: "aguardando" },
    { profissionalId: 2, horario: "10:00", cliente: "Maria Santos", servico: "Coloração", duracao: 2, status: "em-atendimento" },
    { profissionalId: 2, horario: "14:00", cliente: "Carla Souza", servico: "Hidratação", duracao: 1, status: "confirmado" },
    { profissionalId: 3, horario: "09:00", cliente: "Julia Oliveira", servico: "Escova", duracao: 1, status: "confirmado" },
    { profissionalId: 3, horario: "15:00", cliente: "Fernanda Lima", servico: "Corte Feminino", duracao: 1, status: "confirmado" },
  ];

  // Dados mock
  const mockServicos = [
    { id: 1, nome: "Corte Masculino", preco: 45, duracao: "30min", categoria: "Cabelo" },
    { id: 2, nome: "Barba", preco: 35, duracao: "20min", categoria: "Barba" },
    { id: 3, nome: "Coloração", preco: 180, duracao: "2h", categoria: "Cabelo" },
    { id: 4, nome: "Hidratação", preco: 120, duracao: "1h", categoria: "Tratamento" },
  ];

  const mockClientes = [
    { id: 1, nome: "João Silva", telefone: "(11) 98765-4321", visitas: 24, gasto: 1280, fidelidade: "Ouro" },
    { id: 2, nome: "Maria Santos", telefone: "(11) 98765-1234", visitas: 18, gasto: 2340, fidelidade: "Platina" },
    { id: 3, nome: "Pedro Costa", telefone: "(11) 98765-5678", visitas: 12, gasto: 540, fidelidade: "Prata" },
  ];

  // Menu principal com ícones grandes
  const mainMenuItems = [
    { id: "dashboard" as Section, label: "Dashboard", icon: LayoutDashboard },
    { id: "agenda" as Section, label: "Agenda", icon: Calendar },
    { id: "servicos" as Section, label: "Serviços", icon: Scissors },
    { id: "clientes" as Section, label: "Clientes", icon: Users },
    { id: "profissionais" as Section, label: "Profissionais", icon: Users },
    { id: "produtos" as Section, label: "Produtos", icon: Package },
    { id: "financeiro" as Section, label: "Financeiro", icon: DollarSign },
    { id: "relatorios" as Section, label: "Relatórios", icon: BarChart3 },
    { id: "campanhas" as Section, label: "Marketing", icon: Target },
    { id: "fidelidade" as Section, label: "Fidelidade", icon: Award },
    { id: "gestao" as Section, label: "Gestão", icon: Briefcase },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "agenda":
        return (
          <div className="space-y-6 animate-fade-in px-6 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                  <Sparkles className="w-10 h-10 text-purple-600 animate-pulse-glow" />
                  Agenda
                </h1>
                <p className="text-gray-600 mt-1 text-sm">Terça-feira, 26 de Novembro de 2024</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="futuristic-btn-secondary flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filtrar
                </button>
                <button className="futuristic-btn-primary flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Novo Agendamento
                </button>
              </div>
            </div>

            {/* Resumo do dia */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-6 hover-lift-intense">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-xl backdrop-blur-sm">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+12%</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Total Hoje</p>
                <p className="text-3xl font-bold text-gray-800">12</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-green-500/30 to-emerald-500/30 rounded-xl backdrop-blur-sm">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+8%</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Confirmados</p>
                <p className="text-3xl font-bold text-green-600">8</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-orange-500/30 to-red-500/30 rounded-xl backdrop-blur-sm">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-warning">-</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Aguardando</p>
                <p className="text-3xl font-bold text-orange-600">3</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-xl backdrop-blur-sm">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+15%</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Faturamento</p>
                <p className="text-3xl font-bold text-blue-600">R$ 1.2k</p>
              </div>
            </div>

            {/* Grade de horários */}
            <div className="glass-card-intense p-6 overflow-x-auto">
              <div className="min-w-[900px]">
                {/* Cabeçalho com profissionais */}
                <div className="grid grid-cols-[80px_repeat(3,1fr)] gap-4 mb-4">
                  <div className="font-semibold text-gray-700 text-sm text-right pr-3">Horário</div>
                  {profissionais.map((prof) => (
                    <div key={prof.id} className="text-center">
                      <div className={`${prof.cor} text-white px-4 py-3 rounded-xl font-semibold text-sm shadow-futuristic-md`}>
                        {prof.nome}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Grade de horários */}
                <div className="space-y-2">
                  {horarios.map((horario) => (
                    <div key={horario} className="grid grid-cols-[80px_repeat(3,1fr)] gap-4">
                      <div className="flex items-center justify-end font-medium text-gray-700 text-sm pr-3">
                        {horario}
                      </div>
                      {profissionais.map((prof) => {
                        const agendamento = agendamentos.find(
                          (a) => a.profissionalId === prof.id && a.horario === horario
                        );
                        
                        return (
                          <div key={prof.id} className="min-h-[80px]">
                            {agendamento ? (
                              <div 
                                className={`p-4 rounded-xl border-l-4 cursor-pointer hover-lift-intense backdrop-blur-sm ${
                                  agendamento.status === "confirmado" 
                                    ? "bg-green-500/20 border-green-500" 
                                    : agendamento.status === "em-atendimento"
                                    ? "bg-blue-500/20 border-blue-500"
                                    : "bg-orange-500/20 border-orange-500"
                                }`}
                                style={{ height: `${agendamento.duracao * 80}px` }}
                              >
                                <p className="font-semibold text-gray-800 text-sm mb-1">
                                  {agendamento.cliente}
                                </p>
                                <p className="text-xs text-gray-600 mb-2">
                                  {agendamento.servico}
                                </p>
                                <span className={`futuristic-badge ${
                                  agendamento.status === "confirmado"
                                    ? "futuristic-badge-success"
                                    : agendamento.status === "em-atendimento"
                                    ? "futuristic-badge-info"
                                    : "futuristic-badge-warning"
                                }`}>
                                  {agendamento.status === "confirmado" ? "Confirmado" :
                                   agendamento.status === "em-atendimento" ? "Em Atendimento" :
                                   "Aguardando"}
                                </span>
                              </div>
                            ) : (
                              <div className="h-[80px] bg-gray-100/50 rounded-xl border-2 border-dashed border-gray-300 hover:border-purple-400 hover:bg-purple-100/30 transition-all cursor-pointer flex items-center justify-center group">
                                <Plus className="w-5 h-5 text-gray-400 group-hover:text-purple-500 transition-colors" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "dashboard":
        return (
          <div className="space-y-6 animate-fade-in px-6 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                  <Zap className="w-10 h-10 text-purple-600 animate-pulse-glow" />
                  Dashboard
                </h1>
                <p className="text-gray-600 mt-1 text-sm">Visão geral do seu negócio</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="futuristic-btn-secondary">
                  <Filter className="w-4 h-4" />
                </button>
                <button className="futuristic-btn-secondary">
                  Últimos 7 dias
                </button>
              </div>
            </div>

            {/* Cards de métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-6 hover-lift-intense glow-effect">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 gradient-futuristic-primary rounded-xl shadow-futuristic-md">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+12.5%</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">Faturamento Hoje</p>
                <h3 className="text-3xl font-bold text-gray-800">R$ 2.847</h3>
              </div>

              <div className="glass-card p-6 hover-lift-intense glow-effect">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 gradient-futuristic-success rounded-xl shadow-futuristic-md">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+8.2%</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">Agendamentos Hoje</p>
                <h3 className="text-3xl font-bold text-gray-800">24</h3>
              </div>

              <div className="glass-card p-6 hover-lift-intense glow-effect">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 gradient-futuristic-secondary rounded-xl shadow-futuristic-md">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-success">+15.3%</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">Novos Clientes</p>
                <h3 className="text-3xl font-bold text-gray-800">8</h3>
              </div>

              <div className="glass-card p-6 hover-lift-intense glow-effect">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 gradient-futuristic-warning rounded-xl shadow-futuristic-md">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <span className="futuristic-badge futuristic-badge-warning">+0.2</span>
                </div>
                <p className="text-gray-600 text-sm mb-2">Avaliação Média</p>
                <h3 className="text-3xl font-bold text-gray-800">4.8</h3>
              </div>
            </div>

            {/* Gráfico e próximos agendamentos */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-card-intense p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Faturamento Semanal</h3>
                  <button className="text-purple-600 text-sm font-medium hover:text-purple-700 transition-colors">
                    Ver detalhes
                  </button>
                </div>
                <div className="h-64 flex items-end justify-between gap-2">
                  {[65, 80, 75, 90, 85, 95, 70].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full gradient-futuristic-primary rounded-t-xl hover:opacity-80 transition-all cursor-pointer shadow-futuristic-md"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-gray-600 font-medium">
                        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card-intense p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Próximos</h3>
                  <button className="text-purple-600">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-3">
                  {agendamentos.slice(0, 4).map((ag, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-100/50 rounded-xl hover:bg-gray-100 transition-all cursor-pointer backdrop-blur-sm">
                      <div className="p-2 gradient-futuristic-primary rounded-lg">
                        <Clock className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{ag.cliente}</p>
                        <p className="text-xs text-gray-600">{ag.horario} - {ag.servico}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "servicos":
        return (
          <div className="space-y-6 animate-fade-in px-6 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">Serviços</h1>
                <p className="text-gray-600 mt-1 text-sm">Gerencie seu catálogo de serviços</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Buscar serviços..." 
                    className="futuristic-input pl-10 w-64"
                  />
                </div>
                <button className="futuristic-btn-primary">
                  Adicionar Serviço
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockServicos.map((servico) => (
                <div key={servico.id} className="glass-card p-6 hover-lift-intense glow-effect">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 gradient-futuristic-primary rounded-xl shadow-futuristic-md">
                      <Scissors className="w-6 h-6 text-white" />
                    </div>
                    <span className="futuristic-badge futuristic-badge-purple">{servico.categoria}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{servico.nome}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">R$ {servico.preco}</span>
                    <span className="text-sm text-gray-600 font-medium">{servico.duracao}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "clientes":
        return (
          <div className="space-y-6 animate-fade-in px-6 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">Clientes</h1>
                <p className="text-gray-600 mt-1 text-sm">Base de clientes e histórico</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Buscar clientes..." 
                    className="futuristic-input pl-10 w-64"
                  />
                </div>
                <button className="futuristic-btn-primary">
                  Adicionar Cliente
                </button>
              </div>
            </div>

            <div className="glass-card-intense p-6">
              <div className="space-y-3">
                {mockClientes.map((cliente) => (
                  <div key={cliente.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-100/50 rounded-xl hover:bg-gray-100 transition-all gap-4 cursor-pointer backdrop-blur-sm">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 gradient-futuristic-primary rounded-full flex items-center justify-center text-white font-bold text-sm shadow-futuristic-md">
                        {cliente.nome.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{cliente.nome}</h4>
                        <p className="text-sm text-gray-600">{cliente.telefone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-xs text-gray-600 mb-1">Visitas</p>
                        <p className="font-bold text-gray-800">{cliente.visitas}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600 mb-1">Gasto Total</p>
                        <p className="font-bold text-purple-600">R$ {cliente.gasto}</p>
                      </div>
                      <span className={`futuristic-badge ${
                        cliente.fidelidade === "Platina" ? "futuristic-badge-purple" :
                        cliente.fidelidade === "Ouro" ? "futuristic-badge-warning" :
                        "futuristic-badge-info"
                      }`}>
                        {cliente.fidelidade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "gestao":
        return (
          <div className="space-y-6 animate-fade-in px-6 py-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">Gestão</h1>
                <p className="text-gray-600 mt-1 text-sm">Gerencie seu negócio de forma completa</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 gradient-futuristic-primary rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Visão Geral</h3>
                <p className="text-sm text-gray-600">Acompanhe métricas e indicadores do seu negócio</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 gradient-futuristic-success rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Equipe</h3>
                <p className="text-sm text-gray-600">Gerencie profissionais e permissões</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 gradient-futuristic-secondary rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Relatórios</h3>
                <p className="text-sm text-gray-600">Análises detalhadas e exportação de dados</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 gradient-futuristic-warning rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <Settings className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Configurações</h3>
                <p className="text-sm text-gray-600">Personalize seu sistema e preferências</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Financeiro</h3>
                <p className="text-sm text-gray-600">Controle completo de receitas e despesas</p>
              </div>

              <div className="glass-card p-6 hover-lift-intense cursor-pointer glow-effect">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl w-fit mb-4 shadow-futuristic-md">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Metas</h3>
                <p className="text-sm text-gray-600">Defina e acompanhe objetivos do negócio</p>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="glass-card-intense p-12 text-center animate-fade-in">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 gradient-futuristic-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-futuristic-lg">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Em Desenvolvimento</h2>
              <p className="text-gray-600">Esta seção está sendo construída</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Sidebar Desktop - Glass Futurista - Recolhível */}
      <aside className={`hidden lg:flex fixed left-0 top-0 h-screen glass-sidebar flex-col items-center py-6 z-50 transition-all duration-300 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}>
        {/* Logo e Botão de Recolher */}
        <div className="mb-8 w-full px-4 flex items-center justify-between">
          <img 
            src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/209bd41e-f10c-459f-82d2-22b40ffe0110.png" 
            alt="Logo" 
            className={`object-contain rounded-xl shadow-futuristic-md animate-pulse-glow transition-all ${
              sidebarCollapsed ? 'w-12 h-12' : 'w-16 h-16'
            }`}
          />
          {!sidebarCollapsed && (
            <button
              onClick={() => setSidebarCollapsed(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {sidebarCollapsed && (
            <button
              onClick={() => setSidebarCollapsed(false)}
              className="absolute -right-3 top-8 p-1.5 bg-white rounded-full shadow-lg hover:shadow-xl transition-all text-gray-600 border border-gray-200"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Menu Icons */}
        <nav className="flex-1 flex flex-col items-center gap-2 w-full px-2 overflow-y-auto">
          {mainMenuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`group relative w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeSection === item.id
                  ? "gradient-futuristic-primary text-white shadow-futuristic-md"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              } ${sidebarCollapsed ? 'justify-center' : 'justify-start px-4'}`}
              title={sidebarCollapsed ? item.label : ''}
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              
              {/* Tooltip Glass (apenas quando recolhido) */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-4 px-4 py-2 bg-white/90 backdrop-blur-xl text-gray-800 text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 border border-gray-200 shadow-lg">
                  {item.label}
                  <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-white/90" />
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Icons */}
        <div className="flex flex-col items-center gap-2 w-full px-2 mt-auto">
          <button className={`group relative w-full flex items-center gap-3 p-3 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-all ${
            sidebarCollapsed ? 'justify-center' : 'justify-start px-4'
          }`}>
            <Bell className="w-6 h-6 flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-medium">Notificações</span>}
            {sidebarCollapsed && (
              <div className="absolute left-full ml-4 px-4 py-2 bg-white/90 backdrop-blur-xl text-gray-800 text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 border border-gray-200 shadow-lg">
                Notificações
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-white/90" />
              </div>
            )}
          </button>
          
          <button className={`group relative w-full flex items-center gap-3 p-3 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-all ${
            sidebarCollapsed ? 'justify-center' : 'justify-start px-4'
          }`}>
            <Settings className="w-6 h-6 flex-shrink-0" />
            {!sidebarCollapsed && <span className="text-sm font-medium">Configurações</span>}
            {sidebarCollapsed && (
              <div className="absolute left-full ml-4 px-4 py-2 bg-white/90 backdrop-blur-xl text-gray-800 text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 border border-gray-200 shadow-lg">
                Configurações
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-white/90" />
              </div>
            )}
          </button>

          <div className="w-full h-px bg-gray-300 my-2" />
          
          <button className={`group relative w-full flex items-center gap-3 p-3 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-all ${
            sidebarCollapsed ? 'justify-center' : 'justify-start px-4'
          }`}>
            <div className="w-8 h-8 gradient-futuristic-primary rounded-full flex items-center justify-center text-white font-bold text-xs shadow-futuristic-md flex-shrink-0">
              AD
            </div>
            {!sidebarCollapsed && <span className="text-sm font-medium">Admin</span>}
            {sidebarCollapsed && (
              <div className="absolute left-full ml-4 px-4 py-2 bg-white/90 backdrop-blur-xl text-gray-800 text-sm rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 border border-gray-200 shadow-lg">
                Admin
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-white/90" />
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Header Glass */}
      <div className="lg:hidden fixed top-0 left-0 right-0 glass-sidebar border-b border-gray-200 p-4 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-all text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/209bd41e-f10c-459f-82d2-22b40ffe0110.png" 
              alt="Logo" 
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-xl transition-all text-gray-700">
              <Bell className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 gradient-futuristic-primary rounded-full flex items-center justify-center text-white font-bold text-xs shadow-futuristic-md">
              AD
            </div>
          </div>
        </div>

        {/* Mobile Menu Glass */}
        {mobileMenuOpen && (
          <nav className="mt-4 space-y-1 max-h-[70vh] overflow-y-auto pb-4">
            {mainMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  activeSection === item.id
                    ? "gradient-futuristic-primary text-white font-semibold shadow-futuristic-md"
                    : "text-gray-700 hover:bg-gray-100 font-medium hover:text-gray-900"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Main Content - Ajustado para sidebar recolhível */}
      <main className={`min-h-screen relative z-10 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }`}>
        <div className="pt-24 lg:pt-8 pb-8 max-w-[1600px] mx-auto w-full">
          <div className="max-w-[1400px] mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
