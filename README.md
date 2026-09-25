# Ricardo Rocha Alves — Portfólio Full Stack

Portfólio profissional desenvolvido para apresentar minha experiência como **Desenvolvedor de Software Full Stack**, reunindo projetos reais, estudos de caso, experiência profissional, stack e informações de contato em uma experiência web responsiva e acessível.

🌐 **Site:** [portifolio-ricardo-phi.vercel.app](https://portifolio-ricardo-phi.vercel.app)

---

## Sobre o projeto

O objetivo deste projeto é funcionar como minha principal apresentação profissional na web.

Além de exibir projetos, o portfólio foi estruturado para mostrar o processo e as decisões por trás do trabalho. Cada projeto pode ter uma página própria de estudo de caso com contexto, desafio, abordagem, implementação e resultado.

O conteúdo reúne diferentes áreas da minha atuação:

- **Backend:** APIs REST, arquitetura, regras de negócio, autenticação, bancos relacionais e testes automatizados.
- **Frontend:** React, Next.js, TypeScript, interfaces responsivas e experiências visuais modernas.
- **Projetos reais:** websites desenvolvidos para empresas e profissionais.
- **Engenharia de software:** preocupação com qualidade, acessibilidade, manutenibilidade e testes.

Embora este README esteja em português, o conteúdo principal do portfólio está atualmente em **inglês**, pensando também em oportunidades internacionais.

---

## Projetos apresentados

### Rômulo Rolim — Clínica Odontológica

Projeto real de website institucional para uma clínica odontológica.

**Tecnologias:** Next.js, React, TypeScript, Tailwind CSS e Vercel.

🔗 [Ver site](https://romulo-rolim.vercel.app)

### ERCON Contabilidade

Projeto real de website institucional para um escritório de contabilidade, com foco em apresentação de serviços, credibilidade e contato.

**Tecnologias:** HTML, CSS, JavaScript e Vercel.

🔗 [Ver site](https://ercon-contabilidade.vercel.app)

### Accountability Buddy — Backend API

Estudo de caso de engenharia backend baseado em uma API REST modular para organização pessoal, com o domínio financeiro como principal módulo implementado.

O projeto utiliza Node.js, TypeScript, Express, PostgreSQL, Prisma, Supabase Auth, JWT, Zod, Vitest, Supertest e Swagger/OpenAPI, além de contar com **500+ testes automatizados**.

🔗 [Ver repositório](https://github.com/Ricardo-9/accountability-buddy-backend)

### Danielle Alves — Experiência Web

Exploração frontend voltada para uma experiência de nutrição, com foco em composição visual, responsividade, tipografia e hierarquia de conteúdo.

**Tecnologias:** Next.js, React, TypeScript e Tailwind CSS.

🔗 [Ver site](https://nutricionista-danielle-alves.vercel.app)

---

## Stack do portfólio

O próprio site foi construído utilizando:

- **Next.js 16**
- **React 19**
- **TypeScript**
- **Next.js App Router**
- **Motion**
- **Lucide React**
- **CSS customizado**
- **Playwright**
- **Axe**
- **ESLint**
- **Prettier**

A aplicação utiliza renderização do Next.js e mantém as interações client-side isoladas nos componentes que realmente precisam delas.

---

## Principais recursos

- layout responsivo;
- navegação entre página principal e estudos de caso;
- filtros para diferentes categorias de projeto;
- páginas dinâmicas através de `app/work/[slug]`;
- animações e transições de rota;
- suporte a `prefers-reduced-motion`;
- metadata e imagem Open Graph;
- componentes reutilizáveis;
- conteúdo profissional separado da camada de apresentação;
- testes E2E;
- verificações automatizadas de acessibilidade;
- deploy otimizado para Vercel.

---

## Qualidade e testes

O projeto possui uma suíte de testes E2E com **Playwright** e verificações de acessibilidade com **Axe**.

Entre os cenários testados estão:

- filtros dos projetos;
- navegação por teclado;
- abertura e fechamento de elementos interativos;
- transições para estudos de caso;
- acesso direto às rotas;
- carregamento das imagens;
- navegação mobile;
- layouts entre **320px e 1920px**;
- suporte a movimento reduzido;
- verificações automatizadas de **WCAG A/AA**.

Para executar todas as principais validações:

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

---

## Estrutura do projeto

```text
.
├── app/
│   ├── work/
│   │   └── [slug]/
│   ├── globals.css
│   ├── layout.tsx
│   ├── opengraph-image.tsx
│   └── page.tsx
│
├── components/
│   ├── contact.tsx
│   ├── experience.tsx
│   ├── hero.tsx
│   ├── navigation.tsx
│   ├── project-card.tsx
│   ├── selected-work.tsx
│   ├── services.tsx
│   └── ...
│
├── lib/
│   ├── profile.ts
│   └── projects.ts
│
├── public/
│   ├── fonts/
│   └── images/
│
├── tests/
│   └── portfolio.spec.ts
│
└── package.json
```

### Conteúdo

- `lib/profile.ts`: informações profissionais, experiência, formação, stack, serviços e links sociais.
- `lib/projects.ts`: informações dos projetos, categorias, tecnologias, URLs e conteúdo dos estudos de caso.
- `components/`: componentes reutilizáveis e interações isoladas.
- `app/globals.css`: sistema visual, responsividade e composições.
- `public/images/`: imagens utilizadas pelo site e pelos projetos.
- `tests/`: testes E2E e verificações de comportamento e acessibilidade.

---

## Executando localmente

### Requisitos

- Node.js **20.9 ou superior**
- npm

### Instalação

```bash
git clone https://github.com/Ricardo-9/portifolio.git
cd portifolio
npm ci
```

Crie o arquivo de ambiente:

```bash
cp .env.example .env.local
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse:

```text
http://localhost:3000
```

---

## Variáveis de ambiente

Nenhum banco de dados, chave de API ou serviço externo é obrigatório para executar o portfólio.

A variável abaixo é opcional:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Ela é utilizada para gerar URLs absolutas nas metadata de compartilhamento social.

Em produção na Vercel, a URL da aplicação também pode ser detectada automaticamente.

---

## Produção

Para gerar o build:

```bash
npm run build
```

Para iniciar a aplicação em modo de produção:

```bash
npm start
```

O projeto está publicado na **Vercel**:

🌐 [https://portifolio-ricardo-phi.vercel.app](https://portifolio-ricardo-phi.vercel.app)

---

## Autor

**Ricardo Rocha Alves**  
Desenvolvedor Full Stack

- 🌐 [Portfólio](https://portifolio-ricardo-phi.vercel.app)
- 💻 [GitHub](https://github.com/Ricardo-9)
- 💼 [LinkedIn](https://www.linkedin.com/in/ricardo-rocha-alves-153ab229b)
- 📧 [ricardorochaalves550@gmail.com](mailto:ricardorochaalves550@gmail.com)

---

Se você encontrou este repositório através do meu perfil profissional, o melhor ponto de partida para conhecer meu trabalho é o **[site do portfólio](https://portifolio-ricardo-phi.vercel.app)**.
