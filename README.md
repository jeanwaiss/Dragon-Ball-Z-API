# 🐉 Dragon Ball API - Aplicação Front-End

Projeto acadêmico desenvolvido para a disciplina de **Desenvolvimento Front-End** da **UniFECAF**.

---

## 📋 Sobre o Projeto

Este projeto consiste em uma aplicação web front-end que consome dados de uma API pública do universo Dragon Ball, exibindo cards dinâmicos com informações detalhadas dos personagens mais icônicos da franquia.

O objetivo é demonstrar domínio na estruturação de uma interface responsiva e no consumo dinâmico de dados via JavaScript, utilizando exclusivamente **HTML**, **CSS** e **JavaScript puro**, sem frameworks.

**⚠️ Aviso Importante:** Este projeto foi criado exclusivamente para **fins educativos** e não possui qualquer vínculo oficial com a franquia Dragon Ball, seus criadores ou detentores de direitos autorais.

---

## 🚀 Funcionalidades

- ✅ Consumo de API REST via `fetch()` com dados em tempo real
- ✅ Cards gerados dinamicamente via JavaScript (DOM manipulation)
- ✅ Efeito hover com transformação dos personagens
- ✅ Sistema de favoritos com armazenamento local (LocalStorage)
- ✅ Pop-up de comparação de personagens ordenados por KI
- ✅ Design responsivo (desktop e mobile)
- ✅ Barra de níveis de poder com gradiente temático
- ✅ Estatísticas em tempo real no rodapé (personagens, transformações, planetas)

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização e animações
- **JavaScript (ES6+)** - Lógica da aplicação e consumo da API
- **Fetch API** - Requisições HTTP assíncronas
- **LocalStorage** - Persistência de dados no navegador
- **DOM Manipulation** - Criação dinâmica de elementos HTML

---

## 📚 Documentação e Links Utilizados

### API Pública Utilizada

| Recurso | Link |
|---------|------|
| Dragon Ball API (personagens) | [https://dragonball-api.com/api/characters](https://dragonball-api.com/api/characters) |
| Dragon Ball API (planetas) | [https://dragonball-api.com/api/planets](https://dragonball-api.com/api/planets) |
| Site oficial da API | [https://web.dragonball-api.com](https://web.dragonball-api.com) |

### Documentações Técnicas (Fontes de Pesquisa do Trabalho)

| Documento | Link |
|-----------|------|
| Documentação do Fetch (MDN) | [https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch) |
| Exemplos de Fetch (DevMedia) | [https://www.devmedia.com.br/javascript-fetch/41206](https://www.devmedia.com.br/javascript-fetch/41206) |
| createElement (MDN) | [https://developer.mozilla.org/pt-BR/docs/Web/API/Document/createElement](https://developer.mozilla.org/pt-BR/docs/Web/API/Document/createElement) |
| appendChild (MDN) | [https://developer.mozilla.org/pt-BR/docs/Web/API/Node/appendChild](https://developer.mozilla.org/pt-BR/docs/Web/API/Node/appendChild) |
| append (MDN) | [https://developer.mozilla.org/en-US/docs/Web/API/Document/append](https://developer.mozilla.org/en-US/docs/Web/API/Document/append) |

### Fontes e Imagens

| Recurso | Link |
|---------|------|
| Fonte Saiyan Sans (CDN Fonts) | [https://fonts.cdnfonts.com/css/saiyan-sans](https://fonts.cdnfonts.com/css/saiyan-sans) |
| Textura Clean Gray Paper | [https://www.transparenttextures.com/patterns/clean-gray-paper.png](https://www.transparenttextures.com/patterns/clean-gray-paper.png) |
| Textura Black Scales | [https://www.transparenttextures.com/patterns/black-scales.png](https://www.transparenttextures.com/patterns/black-scales.png) |

### Imagens dos Personagens

| Personagem | Imagem Normal | Imagem Transformação |
|------------|---------------|----------------------|
| Goku | [Wikia](https://static.wikia.nocookie.net/dragonball/images/b/ba/Goku_anime_profile.png) | [Pinterest](https://i.pinimg.com/736x/15/6f/2c/156f2c1a37cdd0a99571265415ae0e1d.jpg) |
| Vegeta | API | [Google Images](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPbwMG4fABIAdeSWyJmorLVQ3c3fEaNN6Hw&s) |
| Piccolo | API | [Google Images](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNYVQsdelUwdykkuHpMHeMW2h_EGxGgUOW6w&s) |
| Gohan | API | [Google Images](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1QjRmRxeJBcZpb63ndAeBO-wuccm9kF-Gkw&s) |
| Trunks | [Pinterest](https://i.pinimg.com/736x/9f/26/6f/9f266f05b5fd8c18d7d170708adf0e47.jpg) | [Pinterest](https://i.pinimg.com/736x/8f/3d/05/8f3d05cf02ce2838841ed59548836d33.jpg) |
| Cell | [Wikia](https://static.wikia.nocookie.net/super-poderes/images/5/5d/Render_cell_imperfetto_by_renderdragonball-d4r0pi1.png) | [Pinterest](https://i.pinimg.com/736x/fb/8b/0f/fb8b0fc731284155a3fc400ebf803709.jpg) |
| Majin Buu | [Wikia](https://static.wikia.nocookie.net/liberproeliis/images/d/d8/Majin_buu_2.png) | [Google Images](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8jomGSoUzlDIhr9tDL8cMJqJDlV038D22VA&s) |
| Freeza | [Wikia](https://static.wikia.nocookie.net/liga-da-zueira-oficial/images/0/06/Frisbi_primeira_forma.png) | [Pinterest](https://i.pinimg.com/736x/4f/00/b0/4f00b053c804b5b5815998e5080484ab.jpg) |

---

## 🎯 Personagens Exibidos

| # | Personagem | Raça | KI Base |
|---|-----------|------|---------|
| 🟠 | Goku | Saiyajin | 60.000.000 |
| 🔵 | Vegeta | Saiyajin | 54.000.000 |
| 🟢 | Piccolo | Namekuseijin | 2.000.000 |
| 🟡 | Gohan | Meio Saiyajin | 45.000.000 |
| 🟣 | Trunks | Saiyajin (meio humano) | 30.000.000 |
| 🧬 | Cell | Bio-Androide | 80.000.000 |
| 🩷 | Majin Buu | Majin | 70.000.000 |
| ❄️ | Freeza | Raça do Freeza | 60.000.000 |

---

## 📂 Estrutura do Projeto

dragon-ball-site/
│
├── index.html          # Estrutura HTML da página
├── style.css           # Estilos e animações
├── script.js           # Lógica JavaScript e consumo da API
├── LOGO.png            # Logo do Dragon Ball (imagem local)
└── README.md           # Documentação do projeto

---

## 🎓 Conceitos Aplicados (Parte Teórica)

### O que é uma API?
Uma API (Application Programming Interface) é uma interface que permite a comunicação entre diferentes sistemas. Neste projeto, a Dragon Ball API fornece dados sobre personagens, transformações e planetas no formato JSON, que são consumidos pelo front-end via requisições HTTP.

### DOM Manipulation
O DOM (Document Object Model) é uma representação em árvore do HTML. Através do JavaScript, é possível criar, modificar e remover elementos dinamicamente. Neste projeto, todos os cards são criados via `document.createElement()` e adicionados ao DOM com `appendChild()`.

### Funções Utilizadas
- **`fetch()`** - Realiza requisições HTTP para a API
- **`.then()` / `async/await`** - Manipulam respostas assíncronas
- **`createElement()`** - Cria novos elementos HTML
- **`appendChild()`** - Adiciona elementos ao DOM
- **`JSON.parse()`** - Converte strings JSON em objetos JavaScript
- **`localStorage`** - Armazena dados no navegador do usuário

### Escolha da API
A Dragon Ball API foi escolhida por ser:
- **Gratuita** e de fácil acesso
- **Bem documentada**
- **Rica em dados** (personagens, transformações, planetas)
- **Tema nostálgico** dos anos 90/2000, conforme solicitado no trabalho

---

## 🔗 GitHub

Repositório do projeto: [https://github.com/jeanwaiss](https://github.com/jeanwaiss)

---

## 📝 Licença

Este projeto é destinado exclusivamente para **fins educacionais** como parte de um trabalho acadêmico. As imagens e personagens são propriedade de seus respectivos criadores e detentores de direitos autorais.

---

Desenvolvido com 💙 por **Jean Waiss** - Projeto Acadêmico UniFECAF