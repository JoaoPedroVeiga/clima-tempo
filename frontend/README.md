# 🌤️ Clima Tempo — Aplicação de Previsão do Tempo com IA  

O **Clima Tempo** é uma aplicação **Fullstack moderna** desenvolvida com **Next.js (frontend)** e **Nest.js (backend)** que fornece **previsões meteorológicas em tempo real**, com **recomendações inteligentes baseadas em IA**.  
O sistema combina dados de APIs meteorológicas com inteligência artificial para gerar **dicas personalizadas de vestuário, saúde e atividades** conforme as condições do clima.

---

## 🧠 Objetivo do Projeto  

Oferecer uma experiência **fluida e informativa** ao consultar o clima de qualquer cidade do mundo, unindo:
- **Dados meteorológicos precisos**
- **Design moderno e responsivo**
- **Análises inteligentes geradas por IA**

---

## ⚙️ Tecnologias Principais  

**Frontend**
- ⚛️ [Next.js 16](https://nextjs.org/) – Framework React com SSR e rotas dinâmicas  
- 🎨 [TailwindCSS 4](https://tailwindcss.com/) – Estilização moderna e responsiva (modo escuro incluso)  
- 🎬 [Framer Motion](https://www.framer.com/motion/) – Animações suaves e microinterações  
- 📊 [Recharts](https://recharts.org/) – Visualizações dinâmicas (opcional)  

**Backend**
- 🧩 [Nest.js](https://nestjs.com/) – Estrutura modular e escalável para API  
- 🧠 [OpenAI API](https://openai.com/) – Geração de recomendações contextuais com IA  
- 🪄 [Prisma ORM](https://www.prisma.io/) + [PostgreSQL](https://www.postgresql.org/) – Banco de dados relacional tipado  
- 🐳 [Docker](https://www.docker.com/) – Ambiente isolado e portátil  

---

## 💡 Funcionalidades Principais  

✅ **Busca por cidade** — Pesquisa instantânea com informações detalhadas:  
temperatura, sensação térmica, vento, umidade e descrição do clima.  

🤖 **IA de recomendações** — Sugestões automáticas de:
- 👕 Vestuário adequado (leve, quente, impermeável, etc.)  
- 💚 Cuidados de saúde (hidratação, proteção solar, etc.)  
- 🎯 Atividades ideais (esportes, passeios, leitura, etc.)  

💾 **Cookies inteligentes** — Salvam a última cidade pesquisada e mostram um resumo automático na página inicial.  

🎨 **Design Glassmorphism** — Interface com transparências, sombras e bordas suaves.  

📱 **Responsividade total** — Otimizado para desktop e mobile.  

---

## 🧩 Arquitetura do Frontend  

O frontend é construído com **componentes reutilizáveis**, garantindo clareza e escalabilidade:

| Componente | Função |
|-------------|---------|
| `SearchForm` | Campo de busca conectado à API |
| `WeatherCard` | Exibe os dados meteorológicos e ícones dinâmicos |
| `AIAdviceSection` | Mostra as recomendações geradas pela IA |
| `CookieInfo` | Gerencia o histórico de pesquisas via cookies |

Toda comunicação com o backend é feita via **fetch API**, centralizada em `weatherApi.ts`.

---

## 💬 Experiência do Usuário  

1. O usuário acessa a página inicial com exemplos de cidades (São Paulo, Londres, Nova York, Tóquio).  
2. Ao realizar uma busca, o sistema:
   - Consulta a API meteorológica  
   - Renderiza os dados no `WeatherCard`  
   - Gera recomendações da IA  
   - Salva a consulta em cookie para exibição futura  
3. Transições animadas e mensagens dinâmicas criam uma interface **intuitiva e agradável**.

---

## 🧠 Diferenciais Técnicos  

- Integração completa entre **frontend e backend**  
- **Glassmorphism UI** com modo escuro automático  
- **Transições animadas** com Framer Motion  
- **IA contextual** para insights inteligentes  
- **Código limpo e 100% tipado** com TypeScript  

---

## 🏁 Resultado Final  

O **Clima Tempo Pro** demonstra:
- Domínio em **tecnologias Fullstack modernas (Next.js + Nest.js)**  
- Aplicação prática de **IA contextual**  
- Foco em **UX/UI e design responsivo**  
- **Arquitetura modular e escalável**  

> 💼 Ideal para portfólios e demonstrações de projetos que unem engenharia, design e inteligência artificial de forma prática e funcional.

