import '../../App.css'
import { CodeVisual } from '../../components/CodeVisual'
import { ThemeToggle } from '../../components/ThemeToggle'

const skills = [
  {
    title: 'Linguagens',
    description: 'Base de lógica e programação',
    items: [
      { name: 'Python', text: 'Automação de tarefas e desenvolvimento de aplicações.' },
      { name: 'JavaScript', text: 'Criação de interatividade em aplicações web.' },
      { name: 'TypeScript', text: 'JavaScript com tipagem para projetos mais organizados e seguros.' },
    ],
  },
  {
    title: 'Desenvolvimento Web',
    description: 'Interfaces modernas e responsivas',
    items: [
      { name: 'HTML', text: 'Estruturação semântica de páginas web.' },
      { name: 'CSS', text: 'Estilização, identidade visual e adaptação a diferentes telas.' },
      { name: 'React', text: 'Construção de interfaces reutilizáveis por componentes.' },
    ],
  },
  {
    title: 'Versionamento',
    description: 'Organização e colaboração',
    items: [
      { name: 'Git', text: 'Controle de versões e histórico do código.' },
      { name: 'GitHub', text: 'Hospedagem e compartilhamento de projetos.' },
      { name: 'VS Code', text: 'Ambiente principal para edição e depuração.' },
    ],
  },
  {
    title: 'Rotina profissional',
    description: 'Documentação e produtividade',
    items: [
      { name: 'Word', text: 'Criação de documentos profissionais.' },
      { name: 'Excel', text: 'Organização de dados, cálculos e tabelas.' },
      { name: 'PowerPoint', text: 'Desenvolvimento de apresentações.' },
      { name: 'Google Docs', text: 'Documentação colaborativa armazenada na nuvem.' },
      { name: 'Sheets', text: 'Planilhas compartilhadas e análise de dados.' },
    ],
  },
]

export default function Page() {
  return (
    <>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Voltar ao início">
          MF<span>.</span>
        </a>
        <div className="header-actions">
          <nav aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#conhecimentos">Conhecimentos</a>
            <a href="#formacao">Formação</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line"></span>Estudante de Engenharia de Software</p>
            <h1>Miguel da Silva Faria<span>.</span></h1>
            <p className="hero-text">
              Desenvolvedor em formação interessado em criar soluções simples,
              úteis e bem estruturadas. Atualmente, estou construindo uma base sólida
              em programação, desenvolvimento web e engenharia de software.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contato">Vamos conversar <span>↗</span></a>
              <a className="button button-secondary" href="#sobre">Conheça meu perfil</a>
            </div>
          </div>
          <CodeVisual />
        </section>

        <section className="section" id="sobre">
          <div className="section-heading">
            <p className="eyebrow">01 — Perfil</p>
            <h2>Sobre mim</h2>
          </div>
          <div className="about-grid">
            <p className="about-main">
              Sou uma pessoa dedicada à aprendizagem contínua e à resolução de
              problemas. Uno curiosidade técnica e organização para transformar
              desafios em projetos claros, funcionais e melhores a cada evolução.
            </p>
            <div className="about-details">
              <article>
                <strong>Objetivo</strong>
                <p>Iniciar minha trajetória profissional na tecnologia e contribuir com equipes que valorizem colaboração, responsabilidade e evolução constante.</p>
              </article>
              <article>
                <strong>Localização</strong>
                <p>Porto da Roça, Bacaxá - Saquarema/RJ</p>
              </article>
              <article>
                <strong>Minha abordagem</strong>
                <p>Aprender, documentar, testar e buscar uma solução objetiva antes de avançar para o próximo desafio.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="conhecimentos" aria-labelledby="skills-title">
          <div className="section-heading">
            <p className="eyebrow">02 — Capacidades</p>
            <h2 id="skills-title">Ferramentas &amp; conhecimentos</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <div className="skill-number">0{index + 1}</div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <div className="tags">
                  {skill.items.map((item) => (
                    <div className="knowledge-item" key={item.name}>
                      <strong>{item.name}</strong>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="formacao">
          <div className="section-heading">
            <p className="eyebrow">03 — Trajetória</p>
            <h2>Formação</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"></div>
              <div>
                <span>Em andamento · início no segundo semestre de 2025</span>
                <h3>Bacharelado em Engenharia de Software</h3>
                <p>Universidade Vassouras</p>
                <small>Desenvolvendo conhecimentos em programação, levantamento de requisitos, arquitetura e qualidade de software.</small>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker"></div>
              <div>
                <span>Concluído · 2024</span>
                <h3>Curso Técnico em Eletromecânica</h3>
                <p>Escola Técnica Estadual Helber Vignoli Muniz</p>
                <small>Experiência com processos técnicos, atenção a padrões, manutenção e resolução de problemas.</small>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div>
            <p className="eyebrow">Vamos conversar</p>
            <h2>Interessado em meu trabalho?</h2>
          </div>
          <div className="contact-links">
            <a href="mailto:migueldsf3@gmail.com">migueldsf3@gmail.com</a>
            <a href="tel:+5522992924091">(22) 99292-4091</a>
            <a href="https://github.com/MiguelFaria19" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Miguel da Silva Faria</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </>
  )
}
