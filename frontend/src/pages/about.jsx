
import "../App.css";

export default function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-hero-content">
          <span>ÉLAN — THE AESTHETIC CLINIC</span>

          <h1>
            Mais do que estética.
            <em> Uma forma de cuidar.</em>
          </h1>

          <p>
            Um espaço onde ciência, sensibilidade e
            individualidade se encontram.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=85"
            alt="Ambiente de cuidado e bem-estar"
          />
        </div>

        <div className="about-story-content">
          <span>01 — NOSSA ESSÊNCIA</span>

          <h2>
            A beleza está em
            <em> reconhecer sua própria essência.</em>
          </h2>

          <p>
            A ÉLAN nasceu da ideia de que o cuidado
            estético deve respeitar a individualidade.
            Acreditamos em resultados que valorizam
            características naturais e preservam a
            identidade de cada pessoa.
          </p>

          <p>
            Mais do que oferecer tratamentos,
            buscamos criar experiências acolhedoras,
            conduzidas com conhecimento, atenção
            e responsabilidade.
          </p>
        </div>
      </section>

      <section className="about-philosophy">
        <span>02 — NOSSA FILOSOFIA</span>

        <h2>
          Cuidar de você é reconhecer
          <em> o que torna sua beleza única.</em>
        </h2>

        <p>
          Acreditamos que a estética deve ser uma
          expressão de cuidado, nunca de padrões.
          Cada escolha começa com escuta, avaliação
          e respeito à individualidade.
        </p>
      </section>

      <section className="about-values">
        <div className="values-heading">
          <span>03 — O QUE NOS MOVE</span>
          <h2>Os valores que orientam <em>nosso cuidado.</em></h2>
        </div>

        <div className="values-grid">
          <article>
            <span>01</span>
            <h3>Individualidade</h3>
            <p>
              Cada pessoa é única. Nosso olhar respeita
              suas características e necessidades.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Conhecimento</h3>
            <p>
              Valorizamos o conhecimento técnico,
              a atualização e a responsabilidade.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Acolhimento</h3>
            <p>
              Acreditamos em relações construídas
              com atenção, escuta e confiança.
            </p>
          </article>
        </div>
      </section>

      <section className="about-closing">
        <p>ÉLAN — THE AESTHETIC CLINIC</p>
        <h2>
          Sua essência é
          <em> o nosso ponto de partida.</em>
        </h2>
      </section>

    </main>
  );
}
