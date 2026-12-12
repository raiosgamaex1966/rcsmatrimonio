# 💍 Wedding Pro — Sistema Completo de Planejamento de Casamento

O **Wedding Pro** é uma plataforma web moderna, elegante e intuitiva projetada para ajudar noivos a planejar cada detalhe do grande dia com tranquilidade, organização e controle total.

---

## 🌟 Funcionalidades Principais

- **💍 Perfil do Casal (`/couple`):**
  - Cadastro de noiva, noivo, data do casamento, data do noivado, local e orçamento total.
  - Registro da história de amor com assinatura dinâmica.
  - Paleta de cores interativa e totalmente personalizável.
  - Gestão de datas importantes.

- **📊 Dashboard & Visão do Planejamento (`/`):**
  - Contagem regressiva em tempo real até o grande dia (dias, horas, minutos e segundos).
  - Indicadores dinâmicos de progresso geral do casamento.
  - Métricas de fornecedores contratados, confirmações de convidados, tarefas e uso do orçamento.
  - Alerta automático de pagamentos pendentes.

- **💰 Planejamento Financeiro & Orçamento (`/budget`):**
  - Categorias de despesas com barras de progresso de uso por categoria.
  - Gestão de pagamentos a fornecedores com controle de status (pago / pendente) e vencimentos.
  - Balanço financeiro dinâmico com indicador de orçamento excedido ou dentro do limite.

- **📋 Checklist do Casamento (`/checklist`):**
  - Listas de verificação divididas por fases: *Pré-casamento*, *Planejamento Semanal*, *Semana Final*, *Dia do Casamento* e *Kit de Emergência*.
  - Indicadores visuais de prioridade (alta, média, baixa).

- **🤝 Central de Fornecedores (`/vendors`):**
  - Diretório de profissionais e empresas (fotógrafos, assessoria, decoração, música, etc.).
  - Status de contratação (*Contratado*, *Pendente*, *Procurando*), avaliações, contatos e preços.

- **📩 Gestão de Convidados / RSVP (`/guests`):**
  - Lista completa de convidados com filtros por status (*Confirmados*, *Aguardando*, *Recusaram*).
  - Identificação por papéis e atribuição a mesas.

- **🪑 Mapa de Mesas (`/seating`):**
  - Visualização gráfica em círculos da disposição das mesas na recepção.
  - Controle de capacidade, quantidade de assentos ocupados e temas por grupo.

- **🏰 Local do Evento (`/venue`):**
  - Detalhes do local da cerimônia e recepção, horários, dados de contato e pagamentos de sinal.
  - Checklist exclusivo para vistoria e organização do local.

- **🍽️ Gastronomia & Buffet (`/catering`):**
  - Tabela de cardápio organizada por etapas (*Entradas*, *Pratos*, *Sobremesas*) com tags de restrições alimentares.
  - Checklist de bebidas e bar.

- **👗 Trajes & Looks (`/outfits`):**
  - Cadastro visual dos looks dos noivos e padrinhos.
  - Agendamento e checklist para provas de vestido/traje e escolha de acessórios.

- **💆 Beleza & Bem-Estar (`/beauty`):**
  - Planejamento de skincare, cabelo, maquiagem e rotinas de treino/fitness pré-casamento.

- **💐 Estilo & Decoração (`/decor`):**
  - Moodboard de inspirações visuais e plano floral integrado com a paleta de cores do casal.

- **📅 Cronograma do Dia (`/timeline`):**
  - Timeline interativa do dia do evento (da preparação à cerimônia e festa).

- **🏖️ Lua de Mel & Scraper de Promoções (`/honeymoon`):**
  - Registro de destino, datas, duração e orçamento de viagem.
  - Integração com Edge Function para busca de promoções de viagens em tempo real e salvamento de pacotes favoritos.

- **📷 Galeria & Memórias (`/gallery`):**
  - Upload via drag-and-drop de fotos do casal com armazenamento seguro.

- **💌 Declarações & Notas (`/notes`):**
  - Bloco de notas para registrar memórias, pensamentos e votos do casal.

- **🎨 Personalização & Temas (`/settings`):**
  - 4 temas visuais exclusivos (*Sonho Lavanda*, *Romântico Rosé*, *Noite Elegante*, *Branco Clássico*).
  - Persistência automática do tema visual no `localStorage` do navegador.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:**
  - [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
  - [Vite 8](https://vitejs.dev/)
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Lucide React](https://lucide.dev/) & Phosphor Icons
  - [React Router DOM v7](https://reactrouter.com/)
  - [React Toastify](https://fkhadra.github.io/react-toastify/)

- **Backend & Banco de Dados:**
  - [Supabase](https://supabase.com/) (Autenticação, PostgreSQL, RLS, Storage)
  - Edge Functions (Deno runtime) para integração e scraping
  - Arquitetura multi-tenant isolada por usuário via `get_user_tenant()`

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js (v18+)
- npm ou bun

### Passo a Passo

1. **Clonar o repositório:**
   ```bash
   git clone <url-do-repositorio>
   cd "Wedding Pro"
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   ```

3. **Configurar as Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz do projeto com as credenciais do seu projeto Supabase:
   ```env
   VITE_SUPABASE_URL=https://sua-url.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anon-key
   ```

4. **Executar em Modo de Desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Gerar a Build de Produção:**
   ```bash
   npm run build
   ```

---

## 🔒 Segurança e Banco de Dados

- Todas as tabelas do banco de dados utilizam **Row Level Security (RLS)** habilitado.
- Os dados são estritamente isolados por conta de usuário (*tenant*), garantindo que cada casal acesse apenas seu próprio planejamento.
- Migrations organizadas na pasta `supabase/migrations/` para controle de versão do esquema.

---
