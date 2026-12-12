import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Diamond,
  Check,
  Sparkle,
  CalendarHeart,
  Wallet,
  UsersThree,
  ListChecks,
  Champagne,
  AirplaneTilt,
  Palette,
  ArrowRight,
  CaretDown,
  ShieldCheck,
  DeviceMobile,
  Crown,
} from '@phosphor-icons/react';
import { useAuth } from '@/contexts/AuthContext';

const features = [
  {
    icon: Wallet,
    title: 'Orçamento & Pagamentos',
    desc: 'Acompanhe cada categoria, compare previsto vs. realizado e controle parcelas pagas e pendentes sem surpresas.',
  },
  {
    icon: UsersThree,
    title: 'Convidados & Mapa de Mesas',
    desc: 'Gerencie confirmações (RSVP), organize famílias e padrinhos e distribua seus convidados nas mesas com clareza.',
  },
  {
    icon: ListChecks,
    title: 'Checklists & Cronograma',
    desc: 'Do pré-casamento ao roteiro minuto a minuto do grande dia, incluindo checklist individual da noiva, do noivo e kit de emergência.',
  },
  {
    icon: CalendarHeart,
    title: 'Fornecedores & Local',
    desc: 'Centralize contatos, valores, avaliações, status de contratação, sinal pago e saldo restante do espaço.',
  },
  {
    icon: Champagne,
    title: 'Decoração, Trajes & Buffet',
    desc: 'Defina sua paleta de cores, registre provas de vestido e terno, cuidados de beleza, cardápio completo e bebidas.',
  },
  {
    icon: AirplaneTilt,
    title: 'Lua de Mel, Galeria & Notas',
    desc: 'Planeje o roteiro da viagem, guarde memórias do casal e mantenha recados importantes sempre à mão.',
  },
];

const plans = [
  {
    name: 'Modo Demonstrativo',
    badge: 'Teste Agora',
    price: 'Grátis',
    period: 'acesso imediato',
    desc: 'Explore todos os 18 módulos com dados de exemplo salvos no seu navegador.',
    highlight: false,
    cta: 'Abrir Demonstração',
    action: 'demo' as const,
    items: [
      'Acesso completo aos 18 módulos',
      '4 temas visuais exclusivos',
      'Dados salvos localmente no navegador',
      'Exportação e importação em JSON',
    ],
  },
  {
    name: 'Casamento Completo',
    badge: 'Mais Escolhido',
    price: 'R$ 97',
    period: 'pagamento único',
    desc: 'Para os noivos organizarem cada detalhe do sim com tranquilidade e estilo.',
    highlight: true,
    cta: 'Começar Meu Planejamento',
    action: 'signup' as const,
    items: [
      'Tudo do Modo Demonstrativo',
      'Sincronização em nuvem (multi-dispositivos)',
      'Acesso compartilhado do casal',
      'Relatórios e análises financeiras',
      'Suporte prioritário',
    ],
  },
  {
    name: 'Assessoria & Cerimonial',
    badge: 'Profissional',
    price: 'R$ 197',
    period: '/mês',
    desc: 'Ideal para cerimonialistas que gerenciam múltiplos casamentos simultaneamente.',
    highlight: false,
    cta: 'Conhecer na Prática',
    action: 'demo' as const,
    items: [
      'Múltiplos espaços isolados (multi-tenant)',
      'Gestão de cronogramas e fornecedores',
      'Painel dedicado por evento',
      'Controle de equipe e acessos',
    ],
  },
];

const faqs = [
  {
    q: 'Preciso instalar algum aplicativo no celular ou computador?',
    a: 'Não! O RCS Matrimônio funciona 100% no navegador (celular, tablet ou computador) com layout responsivo e acesso rápido.',
  },
  {
    q: 'Posso testar antes de contratar?',
    a: 'Sim. Você pode clicar em "Testar Modo Demonstrativo" e explorar todas as telas, adicionar convidados, testar o orçamento e alternar os temas imediatamente.',
  },
  {
    q: 'Serve tanto para os noivos quanto para cerimonialistas?',
    a: 'Sim. O sistema foi estruturado para atender desde o casal que está organizando o próprio casamento até assessorias que precisam de organização impecável de prazos, fornecedores e roteiro do dia.',
  },
  {
    q: 'Posso mudar as cores e o visual do painel?',
    a: 'Sim! O app conta com 4 temas exclusivos: Sonho Lavanda, Romântico Rosé, Noite Elegante e Branco Clássico.',
  },
];

export default function Vendas() {
  const navigate = useNavigate();
  const { isDemoMode, enterDemoMode } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleAction = (action: 'demo' | 'signup') => {
    if (action === 'demo' || isDemoMode) {
      enterDemoMode();
      navigate('/');
      return;
    }
    navigate('/cadastro');
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/vendas" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Diamond weight="duotone" size={20} />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              RCS Matrimônio
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
            <a href="#funcionalidades" className="hover:text-foreground transition-colors">
              Funcionalidades
            </a>
            <a href="#para-quem" className="hover:text-foreground transition-colors">
              Para Quem É
            </a>
            <a href="#planos" className="hover:text-foreground transition-colors">
              Planos
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleAction('demo')}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              Acessar App
            </button>
            <button
              type="button"
              onClick={() => handleAction('demo')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-sm shadow-primary/25 hover:opacity-90 active:scale-[0.98] transition-all"
            >
              Testar Grátis <ArrowRight size={14} weight="bold" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold text-primary">
              <Sparkle weight="duotone" size={15} />
              Planejamento de Casamento Inteligente
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.1] tracking-tight text-foreground">
              Do pedido ao altar, cada detalhe organizado com{' '}
              <span className="italic text-primary">leveza e precisão.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              Chega de planilhas confusas e mensagens perdidas. O{' '}
              <strong className="text-foreground font-semibold">RCS Matrimônio</strong> reúne
              orçamento, convidados, fornecedores, mapa de mesas, cronograma e lua de mel em um painel elegante e fácil de usar.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleAction('demo')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-md shadow-primary/25 hover:opacity-90 active:scale-[0.98] transition-all"
              >
                Testar Modo Demonstrativo Grátis
                <ArrowRight size={16} weight="bold" />
              </button>
              <a
                href="#funcionalidades"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-border bg-card text-foreground text-sm font-semibold hover:bg-muted/60 transition-colors"
              >
                Ver Funcionalidades
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-primary" weight="duotone" />
                Sem cartão de crédito para testar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <DeviceMobile size={16} className="text-primary" weight="duotone" />
                100% responsivo no celular
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Palette size={16} className="text-primary" weight="duotone" />
                4 temas exclusivos
              </span>
            </div>
          </motion.div>

          {/* Visual Mockup Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-border bg-card p-6 shadow-xl space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Painel RCS Matrimônio
                  </p>
                  <h3 className="font-display text-xl font-medium text-foreground">
                    Rafaela &amp; Carlos
                  </h3>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  12 Jun 2027
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-border bg-background p-3.5">
                  <p className="text-[11px] text-muted-foreground">Orçamento Previsto</p>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">R$ 85.000</p>
                  <p className="text-[11px] text-emerald-600 font-medium mt-0.5">45% alocado</p>
                </div>
                <div className="rounded-2xl border border-border bg-background p-3.5">
                  <p className="text-[11px] text-muted-foreground">Convidados (RSVP)</p>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">142 / 160</p>
                  <p className="text-[11px] text-primary font-medium mt-0.5">Confirmados</p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Próximas etapas
                </p>
                {[
                  { label: 'Confirmar layout das mesas com o salão', done: true },
                  { label: 'Degustação final do buffet', done: true },
                  { label: 'Alinhar cronograma com cerimonialista', done: false },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 px-3 py-2 text-xs"
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        item.done
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-muted-foreground/40'
                      }`}
                    >
                      {item.done && <Check size={10} weight="bold" />}
                    </span>
                    <span className={item.done ? 'line-through text-muted-foreground' : 'text-foreground'}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-border bg-card/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '18', label: 'Módulos Integrados' },
            { value: '4', label: 'Temas Personalizáveis' },
            { value: '100%', label: 'Online e Responsivo' },
            { value: '24/7', label: 'Acesso em Qualquer Lugar' },
          ].map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="font-display text-3xl font-semibold text-primary">{stat.value}</p>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="funcionalidades" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="font-serif italic text-primary text-lg">Tudo em um só lugar</span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
              Cada fase do casamento pensada nos mínimos detalhes
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Substitua dezenas de abas e anotações soltas por um sistema criado especialmente para o grande dia.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:border-primary/40 transition-colors space-y-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon weight="duotone" size={24} />
                  </div>
                  <h3 className="font-display text-xl font-medium text-foreground">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="para-quem" className="py-20 bg-card/60 border-y border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-serif italic text-primary text-lg">Feito para vocês</span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
              Para quem é o RCS Matrimônio?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-border bg-background p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <CalendarHeart size={18} weight="duotone" />
                Para Noivos e Casais
              </div>
              <h3 className="font-display text-2xl font-medium">
                Planejem sem estresse e aproveitem cada momento
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Tenham visibilidade total de quanto já foi investido, quem confirmou presença, o que falta contratar e o que fazer em cada semana até o casamento.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-foreground/90">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Controle financeiro claro para não estourar o orçamento
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Checklists dedicados para a noiva e para o noivo
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Espaço para notas, referências de decoração e lua de mel
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-background p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <Crown size={18} weight="duotone" />
                Para Cerimonialistas e Assessorias
              </div>
              <h3 className="font-display text-2xl font-medium">
                Organização profissional para encantar seus clientes
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Padronize o acompanhamento de fornecedores, cronograma minuto a minuto da cerimônia e recepção, mapa de mesas e entregas em uma plataforma elegante.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-foreground/90">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Estrutura multi-espaço preparada para diferentes eventos
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Cronograma detalhado da cerimônia e da festa
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-primary shrink-0" weight="bold" />
                  Apresentação visual sofisticada com a marca RCS Matrimônio
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="planos" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-serif italic text-primary text-lg">Comece hoje</span>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
              Escolha como quer começar
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Experimente gratuitamente no modo demonstrativo agora mesmo e sinta a experiência na prática.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-7 flex flex-col justify-between border transition-all ${
                  plan.highlight
                    ? 'border-primary bg-card shadow-xl ring-1 ring-primary/20'
                    : 'border-border bg-card/80 shadow-sm'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-medium">{plan.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        plan.highlight
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-semibold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-xs text-muted-foreground">{plan.period}</span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">{plan.desc}</p>

                  <ul className="space-y-2.5 pt-2 border-t border-border">
                    {plan.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <Check size={16} className="text-primary shrink-0 mt-0.5" weight="bold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleAction(plan.action)}
                  className={`mt-8 w-full h-11 rounded-xl text-sm font-semibold transition-all active:scale-[0.98] ${
                    plan.highlight
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25 hover:opacity-90'
                      : 'border border-border bg-background text-foreground hover:bg-muted'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-card/60 border-t border-border">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <span className="font-serif italic text-primary text-lg">Perguntas Frequentes</span>
            <h2 className="font-display text-3xl font-medium tracking-tight">
              Tire suas dúvidas
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-border bg-background overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground hover:bg-muted/40 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <CaretDown
                      size={16}
                      className={`shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA & Footer */}
      <section className="py-16 border-t border-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight">
            Pronto para organizar o casamento dos seus sonhos?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Acesse agora o modo demonstrativo do RCS Matrimônio e veja na prática como cada etapa fica mais simples.
          </p>
          <button
            type="button"
            onClick={() => handleAction('demo')}
            className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-md shadow-primary/25 hover:opacity-90 active:scale-[0.98] transition-all"
          >
            Entrar no App Agora <ArrowRight size={16} weight="bold" />
          </button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Diamond weight="duotone" size={16} className="text-primary" />
            <span className="font-medium text-foreground">RCS Matrimônio</span>
            <span>— Planejamento de Casamento</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-foreground transition-colors">
              Entrar
            </Link>
            <Link to="/cadastro" className="hover:text-foreground transition-colors">
              Criar Conta
            </Link>
            <Link to="/" className="hover:text-foreground transition-colors">
              Painel
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
