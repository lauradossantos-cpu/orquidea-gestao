"use client";

import { useState } from "react";

const menu = [
  { section: "VISÃO GERAL", items: [{ icon: "▦", label: "Início" }, { icon: "▤", label: "Indicadores" }, { icon: "▧", label: "Relatórios" }] },
  { section: "OPERAÇÃO", items: [{ icon: "⚙", label: "Produção" }, { icon: "✓", label: "Qualidade" }, { icon: "⬡", label: "Segurança" }, { icon: "☷", label: "Tarefas" }] },
  { section: "CONTROLE", items: [{ icon: "▣", label: "Documentos" }, { icon: "◎", label: "Auditorias" }, { icon: "♙", label: "Usuários" }] },
];

const cards = [
  { label: "Registros pendentes", value: "12", detail: "Aguardando análise", icon: "▤", tone: "blue" },
  { label: "Ações em andamento", value: "08", detail: "Planos de ação ativos", icon: "↗", tone: "amber" },
  { label: "Auditorias do mês", value: "04", detail: "2 concluídas", icon: "◎", tone: "green" },
  { label: "Documentos ativos", value: "126", detail: "Documentos controlados", icon: "▣", tone: "violet" },
];

export default function Home() {
  const [active, setActive] = useState("Início");
  const [query, setQuery] = useState("");
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">O</div><div><strong>orquídea</strong><span>GESTÃO INDUSTRIAL</span></div></div>
        <div className="workspace"><span className="workspace-dot" /> Unidade principal <span className="chevron">⌄</span></div>
        <nav>
          {menu.map((group) => <div className="nav-group" key={group.section}><p>{group.section}</p>{group.items.map((item) => <button key={item.label} className={active === item.label ? "nav-item active" : "nav-item"} onClick={() => setActive(item.label)}><span className="nav-icon">{item.icon}</span>{item.label}{item.label === "Tarefas" && <small>3</small>}</button>)}</div>)}
        </nav>
        <div className="sidebar-bottom"><div className="help-icon">?</div><div><b>Precisa de ajuda?</b><span>Acesse nossa central de suporte</span></div></div>
        <div className="profile"><div className="avatar">LS</div><div><b>Laura Santos</b><span>Qualidade</span></div><span className="chevron">···</span></div>
      </aside>
      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Orquídea Gestão <span>/</span> <b>{active}</b></div><div className="top-actions"><button className="icon-button" aria-label="Notificações">♧<i /></button><div className="top-avatar">LS</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">TERÇA-FEIRA, 23 DE DEZEMBRO DE 2026</div><h1>{active === "Início" ? "Bom dia, Laura!" : active}</h1><p>Acompanhe os principais indicadores e atividades da sua unidade.</p></div><button className="primary-button" onClick={() => setActive("Tarefas")}>＋ Nova atividade</button></div>
          <div className="section-heading"><div><h2>Visão geral</h2><p>Resumo das informações da operação</p></div><button className="period-button">Últimos 30 dias⌄</button></div>
          <div className="metrics">{cards.map((card) => <article className="metric-card" key={card.label}><div className="metric-top"><span>{card.label}</span><div className={"metric-icon " + card.tone}>{card.icon}</div></div><strong>{card.value}</strong><small>{card.detail}</small></article>)}</div>
          <div className="lower-grid">
            <section className="panel"><div className="panel-heading"><div><h2>Atividades recentes</h2><p>Últimas atualizações do sistema</p></div><button className="text-button" onClick={() => setActive("Tarefas")}>Ver todas →</button></div><div className="activity-list"><div className="activity"><div className="activity-symbol blue">✓</div><div><b>Checklist de verificação de embalagens</b><span>Produção · Hoje, 09:42</span></div><em className="status done">Concluído</em></div><div className="activity"><div className="activity-symbol amber">!</div><div><b>Registro de não conformidade</b><span>Qualidade · Hoje, 08:15</span></div><em className="status pending">Pendente</em></div><div className="activity"><div className="activity-symbol violet">▣</div><div><b>Revisão de procedimento operacional</b><span>Documentos · Ontem, 16:30</span></div><em className="status review">Em análise</em></div><div className="activity"><div className="activity-symbol green">◎</div><div><b>Auditoria de boas práticas</b><span>Qualidade · Ontem, 14:05</span></div><em className="status done">Concluído</em></div></div></section>
            <section className="panel quick-panel"><div className="panel-heading"><div><h2>Acesso rápido</h2><p>Atalhos para o dia a dia</p></div></div><div className="quick-links"><button onClick={() => setActive("Qualidade")}><span className="quick-icon green">✓</span><span><b>Nova não conformidade</b><small>Registrar ocorrência</small></span><strong>›</strong></button><button onClick={() => setActive("Documentos")}><span className="quick-icon blue">▤</span><span><b>Consultar documentos</b><small>Procedimentos e registros</small></span><strong>›</strong></button><button onClick={() => setActive("Auditorias")}><span className="quick-icon violet">◎</span><span><b>Planejar auditoria</b><small>Programar verificação</small></span><strong>›</strong></button><button onClick={() => setActive("Tarefas")}><span className="quick-icon amber">☷</span><span><b>Minhas tarefas</b><small>Acompanhar pendências</small></span><strong>›</strong></button></div></section>
          </div>
          <div className="footer-note">Orquídea Gestão <span>•</span> Ambiente demonstrativo — os dados serão conectados posteriormente.</div>
        </div>
      </section>
    </main>
  );
}
