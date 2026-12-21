
import "../App.css";

export default function Structure() {
  return (
    <main className="structure-page">

      <section className="structure-hero">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h1>
          Um espaço para
          <br />
          sentir-se bem.
        </h1>

        <p>
          Mais do que um lugar de cuidado, um ambiente onde
          cada detalhe convida você a desacelerar.
        </p>
      </section>

      <section className="structure-intro">
        <span>O ESPAÇO ÉLAN</span>

        <h2>
          A experiência de cuidado
          <br />
          começa no ambiente.
        </h2>

        <p>
          Criamos um espaço que traduz nossa essência:
          acolhedor, elegante e pensado para respeitar
          o tempo e a individualidade de cada pessoa.
        </p>
      </section>

      <section className="structure-main-image">
        <img
          src="/imagens/ambiente.jpeg"
          alt="Vista geral dos ambientes da clínica ÉLAN"
        />
        <span>ÉLAN — THE AESTHETIC CLINIC</span>
      </section>

      <section className="structure-closing">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h2>
          Cada detalhe importa.
          <br />
          Cada pessoa também.
        </h2>
      </section>

    </main>
  );
}
