# Portfólio — Miguel da Silva Faria

Portfólio pessoal desenvolvido para apresentar meu perfil profissional, minha formação e meus conhecimentos em tecnologia.

## Sobre

Sou estudante de Engenharia de Software pela Universidade Vassouras e desenvolvedor em formação. Tenho interesse em desenvolvimento web e de software e busco oportunidades na área de Tecnologia da Informação.

## Conteúdo

- Apresentação profissional
- Objetivo de carreira
- Conhecimentos técnicos
- Formação acadêmica e técnica
- Informações de contato
- Alternância persistente entre modos claro e escuro
- Visual ilustrativo de código em componentes React

## Tecnologias

- React
- TypeScript
- HTML
- CSS
- Vite

## Recursos utilizados

- Agente Copilot no Visual Estudo code

## Executar localmente

Pré-requisitos: Node.js e npm instalados.

```bash
npm install
npm run dev
```

O servidor local será exibido no terminal, normalmente em `http://localhost:5173`.

## Scripts disponíveis

```bash
npm run dev      # inicia o servidor de desenvolvimento
npm run build    # gera a versão de produção
npm run lint     # executa a análise estática
npm run preview  # visualiza localmente a versão de produção
```

## Publicação no GitHub Pages

O projeto possui um workflow em `.github/workflows/deploy.yml` que gera e publica a pasta `dist` a cada atualização da branch `main`.

Antes do primeiro deploy, configure em **GitHub > Settings > Pages > Build and deployment**:

- **Source:** GitHub Actions

Depois, envie as alterações para o GitHub:

```bash
git add .
git commit -m "fix: configura publicação no GitHub Pages"
git push origin main
```

## Contato

- E-mail: migueldsf3@gmail.com
- Telefone: (22) 99292-4091
- GitHub: https://github.com/MiguelFaria19

---

## Alterações realizadas no projeto

### Estrutura e conteúdo

- Substituição da página inicial padrão do template React/Vite por um portfólio pessoal.
- Inclusão das informações profissionais de Miguel da Silva Faria.
- Criação de apresentação sobre objetivo profissional, perfil, localização e abordagem de trabalho.
- Inclusão da formação em Engenharia de Software pela Universidade Vassouras.
- Inclusão do curso técnico em Eletromecânica concluído em 2024.
- Adição de informações de contato por e-mail, telefone e GitHub.
- Aprimoramento dos textos para uma apresentação mais completa e profissional.
- Inclusão de mensagens adicionais sobre aprendizagem, resolução de problemas e contribuição em equipe.

### Tecnologias e conhecimentos

- Criação da seção “Ferramentas & conhecimentos”.
- Organização das habilidades em categorias:
  - Linguagens
  - Desenvolvimento Web
  - Versionamento
  - Rotina profissional
- Inclusão de Python, JavaScript e TypeScript.
- Inclusão de HTML, CSS e React.
- Inclusão de Git, GitHub e Visual Studio Code.
- Inclusão de Word, Excel, PowerPoint, Google Docs e Sheets.
- Adição de uma descrição breve para cada ferramenta e conhecimento citado.

### Interface e componentes visuais

- Criação de um layout moderno com tema escuro e identidade visual em azul.
- Desenvolvimento da seção inicial com apresentação principal e chamadas para ação.
- Desenvolvimento da seção “Sobre mim”.
- Desenvolvimento da seção de formação com uma linha do tempo.
- Desenvolvimento da seção de contato.
- Adição de cartões para categorias de conhecimento.
- Adição de uma ilustração visual de código em `src/components/CodeVisual.tsx`.
- Criação do componente `src/components/ThemeToggle.tsx`.
- Criação de detalhes visuais para habilidades, número das seções e elementos decorativos.
- Adição de um favicon personalizado com as iniciais e as cores do portfólio.

### Modo claro e escuro

- Adição de um botão para alternar entre os modos claro e escuro.
- Persistência da preferência de tema no navegador por meio do `localStorage`.
- Aplicação de estilos específicos para os elementos principais em cada tema.
- Adição de ícones e rótulos conforme o modo ativo.

### Organização dos arquivos

- Movimentação da marcação principal da interface para `src/assets/window/page.tsx`.
- Atualização da entrada em `src/main.tsx` para utilizar a página localizada em `src/assets/window/page.tsx`.
- Remoção da estrutura antiga baseada no componente `src/App.tsx`.
- Organização dos componentes visuais em `src/components`.
- Centralização dos estilos globais em `src/assets/style/index.css`.
- Manutenção dos estilos da interface em `src/App.css`.

### Responsividade

- Configuração de layout responsivo para celulares, tablets, notebooks e desktops.
- Inclusão de ponto de ajuste para telas estreitas.
- Inclusão de ponto de ajuste para dispositivos intermediários.
- Inclusão de ponto de ajuste para telas panorâmicas.
- Ocultação da navegação secundária em celulares.
- Ajuste do botão de tema em telas pequenas.
- Ajuste da tipografia e dos espaçamentos em dispositivos móveis.
- Conversão das áreas em colunas únicas sempre que necessário.
- Ajuste da ilustração de código em telas pequenas.
- Adição de regras para telas menores que 360 pixels.
- Ajuste do espaçamento entre letras dos títulos e subtítulos para melhorar a leitura em diferentes tamanhos de tela.

### Documentação e metadados

- Substituição da documentação padrão do template pela descrição do projeto.
- Atualização das instruções de instalação e execução.
- Inclusão dos scripts de desenvolvimento, build, lint e preview.
- Atualização do título da página para o nome de Miguel da Silva Faria.
- Inclusão de descrição e tema nas metainformações do HTML.
- Configuração do documento em idioma português brasileiro.
- Registro das alterações realizadas ao longo da implementação deste portfólio.