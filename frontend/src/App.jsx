
import './App.css'
import './App.css'
import About from './pages/About'
import Treatments from './pages/Treatments'
import Professionals from './pages/Professionals'
import Structure from './pages/Structure'
import Contact from './pages/Contact'
import Agendamento from "./pages/Agendamento";
function App() {
  if (window.location.pathname === '/sobre') {
    return <About />
  }

  if (window.location.pathname === '/treatments') {
    return <Treatments />
  }
if (window.location.pathname === '/Professionals') {
  return <Professionals />
}
if (window.location.pathname === '/estrutura') {
  return <Structure />
}
if (window.location.pathname === '/contato') {
  return <Contact />
}
if (window.location.pathname === "/agendamento") {
  return <Agendamento />;
}
  return (

  
    <main>
      <header className="header">
        <a href="#inicio" className="brand">
          <span className="brand-name">ÉLAN</span>
          <span className="brand-subtitle">THE AESTHETIC CLINIC</span>
        </a>

        <nav className="navigation">
          <a href="/">INÍCIO</a>
          <a href="/sobre">A ÉLAN</a>
          <a href="/treatments">TRATAMENTOS</a>
          <a href="/Professionals">PROFISSIONAIS</a>
          <a href="/estrutura">NOSSA ESTRUTURA</a>
          <a href="/contato">CONTATO</a>
        </nav>

        <a href="/agendamento" className="booking-button">
  AGENDAR AVALIAÇÃO
</a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-label">
            ESTÉTICA • BELEZA • BEM-ESTAR
          </p>

          <h1>
            A beleza de ser
            <br />
            <em>você.</em>
          </h1>

          <p className="hero-description">
            Cuidar de você é reconhecer o que torna
            sua beleza única.
          </p>

          <a href="/sobre" className="hero-button">
            DESCUBRA A ÉLAN
          </a>
        </div>

        <div className="hero-footer">
          <span>LOURDES — BELO HORIZONTE</span>
          <span>01 — 06</span>
        </div>
      </section>

     
<section className="about" id="sobre">
  <div className="about-image">
    <img
      src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=90"
      alt="Ambiente sofisticado de cuidados estéticos"
    />
    <span className="image-caption">BELEZA COM NATURALIDADE</span>
  </div>

  <div className="about-content">
    <p className="section-label">UM OLHAR SOBRE VOCÊ</p>

    <h2>
      A sua essência.
      <br />
      <em>Em sua melhor expressão.</em>
    </h2>

    <div className="about-line"></div>

    <p>
      Na ÉLAN, acreditamos que cada pessoa possui uma beleza
      singular. Nossa proposta é unir conhecimento,
      sensibilidade e cuidado em experiências estéticas
      personalizadas.
    </p>

    <a href="/treatments" className="about-link">
      CONHEÇA NOSSA FILOSOFIA
    </a>
  </div>
</section>

<section className="specialties" id="especialidades">
  <div className="specialties-heading">
    <div>
      <p className="section-label">CUIDADO EM CADA DETALHE</p>
      <h2>
        Nossas <em>especialidades.</em>
      </h2>
    </div>

    <p className="specialties-description">
      Diferentes formas de cuidar de você, com atenção
      à sua individualidade e beleza natural.
    </p>
  </div>

  <div className="specialties-grid">
    <article className="specialty-card">
      <img
        src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85"
        alt="Tratamento de estética facial"
      />
      <span>01</span>
      <h3>Estética facial</h3>
      <p>Cuidados que valorizam a saúde e a beleza da pele.</p>
    </article>

    <article className="specialty-card">
      <img
        src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85"
        alt="Cuidados dermatológicos"
      />
      <span>02</span>
      <h3>Dermatologia estética</h3>
      <p>Ciência e cuidado para uma pele saudável.</p>
    </article>

    <article className="specialty-card">
      <img
        src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85"
        alt="Ambiente de bem-estar"
      />
      <span>03</span>
      <h3>Estética corporal</h3>
      <p>Tratamentos voltados ao cuidado e bem-estar corporal.</p>
    </article>

    <article className="specialty-card">
      <img
        src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85"
        alt="Experiência de autocuidado"
      />
      <span>04</span>
      <h3>Bem-estar</h3>
      <p>Momentos de pausa, equilíbrio e autocuidado.</p>
    </article>

    <article className="specialty-card">
      <img
        src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85"
        alt="Cuidados estéticos faciais"
      />
      <span>05</span>
      <h3>Harmonização facial</h3>
      <p>Harmonia e naturalidade respeitando cada expressão.</p>
    </article>
  </div>
</section>

<section className="featured-treatments" id="tratamentos">
  <div className="treatments-heading">
    <div>
      <p className="section-label">CUIDADO QUE REVELA SUA ESSÊNCIA</p>
      <h2>
        Tratamentos em <em>destaque.</em>
      </h2>
    </div>

    <p>
      Cada cuidado começa com uma escuta atenta
      e um olhar individual para você.
    </p>
  </div>

  <div className="treatments-grid">
    <article className="treatment-card">
      <div className="treatment-image">
        <img
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85"
          alt="Cuidados e tratamento facial"
        />
      </div>
      <span>01 — ESTÉTICA FACIAL</span>
      <h3>Skinbooster</h3>
      <p>Hidratação profunda e cuidado com a qualidade da pele.</p>
    </article>

    <article className="treatment-card">
      <div className="treatment-image">
        <img
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85"
          alt="Procedimento estético facial"
        />
      </div>
      <span>02 — HARMONIZAÇÃO FACIAL</span>
      <h3>Bioestimuladores</h3>
      <p>Estímulo de colágeno com avaliação individualizada.</p>
    </article>

    <article className="treatment-card">
      <div className="treatment-image">
        <img
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85"
          alt="Ambiente de cuidado e bem-estar"
        />
      </div>
      <span>03 — BEM-ESTAR</span>
      <h3>Rituais de cuidado</h3>
      <p>Experiências dedicadas ao equilíbrio e autocuidado.</p>
    </article>
  </div>

  <div className="treatments-footer">
    <a href="/tratamentos">
      EXPLORAR TODOS OS TRATAMENTOS
    </a>
  </div>
</section>


    

      

<section className="professionals" id="profissionais">
  <div className="professionals-heading">
    <p className="section-label">CONHECIMENTO E SENSIBILIDADE</p>
    <h2>
      Cuidado conduzido por <em>especialistas.</em>
    </h2>
    <p>
      Profissionais que unem conhecimento, experiência
      e um olhar atento para cada pessoa.
    </p>
  </div>

  <div className="professionals-grid">
    <article className="professional-card">
      <div className="professional-image">
        <img src="/imagens/profissional1.jpeg" alt="Marina Almeida" />
      </div>
      <span>DERMATOLOGIA ESTÉTICA</span>
      <h3>Marina Almeida</h3>
      <p>Dermatologia e saúde da pele</p>
    </article>

    <article className="professional-card">
      <div className="professional-image">
        <img src="/imagens/profissional2.jpeg" alt="Camila Ribeiro" />
      </div>
      <span>ESTÉTICA FACIAL</span>
      <h3>Camila Ribeiro</h3>
      <p>Cuidados faciais e qualidade da pele</p>
    </article>

    <article className="professional-card">
      <div className="professional-image">
        <img src="/imagens/profissionl3.jpeg" alt="Isabela Martins" />
      </div>
      <span>ESTÉTICA CORPORAL</span>
      <h3>Isabela Martins</h3>
      <p>Estética corporal e bem-estar</p>
    </article>
  </div>
</section>


<section className="booking-banner" id="agendamento">
  <p>UM MOMENTO DEDICADO A VOCÊ</p>

  <h2>
    Sua beleza merece
    <em> um olhar especial.</em>
  </h2>

  <span>
    Descubra uma experiência de cuidado pensada para você.
  </span>

  <a href="/agendamento">
    AGENDE SUA AVALIAÇÃO
  </a>
</section>

     
<footer className="site-footer" id="contato">
  <div className="footer-main">
    <div className="footer-brand">
      <h2>ÉLAN</h2>
      <span>THE AESTHETIC CLINIC</span>
      <p>
        Cuidar de você é reconhecer o que torna
        sua beleza única.
      </p>
    </div>

    <div className="footer-column">
      <span className="footer-label">NAVEGAÇÃO</span>
      <a href="/">Início</a>
      <a href="/sobre">A ÉLAN</a>
      <a href="/treatments">Tratamentos</a>
      <a href="/Professionals">Profissionais</a>
    </div>

    <div className="footer-column">
      <span className="footer-label">CONTATO</span>
      <span>Lourdes</span>
      <span>Belo Horizonte — MG</span>
      <a href="/agendamento">Agendamentos</a>
    </div>
  </div>

  <div className="footer-bottom">
    <span>© 2026 ÉLAN — THE AESTHETIC CLINIC</span>
    <span>DESIGN BY ÉLORA — DIGITAL EXPERIENCES</span>
  </div>
</footer>

    </main>
  )
}

export default App
