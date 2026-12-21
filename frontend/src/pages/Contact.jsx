
import { useState } from "react";
import "../App.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [feedback, setFeedback] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setFeedback(
      "Formulário preenchido com sucesso. Esta é uma demonstração e sua mensagem ainda não foi enviada."
    );
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h1>
          Estamos aqui
          <br />
          para você.
        </h1>

        <p>
          Será um prazer receber sua mensagem e fazer parte
          da sua experiência de cuidado.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-information">
          <span>ENTRE EM CONTATO</span>

          <h2>
            Vamos conversar?
          </h2>

          <p>
            Se você deseja conhecer melhor a ÉLAN, esclarecer
            dúvidas ou saber mais sobre nossos cuidados,
            entre em contato conosco.
          </p>

          <div className="contact-item">
            <span>LOCALIZAÇÃO</span>
            <p>Lourdes, Belo Horizonte — MG</p>
          </div>

          <div className="contact-item">
            <span>ATENDIMENTO</span>
            <p>Segunda a sexta-feira</p>
            <p>Horários mediante agendamento.</p>
          </div>

          <div className="contact-item">
            <span>AGENDAMENTOS</span>
            <a href="/agendamento">Conheça nossa página de agendamento</a>
          </div>
        </div>

        <div className="contact-form-area">
          <span>ENVIE SUA MENSAGEM</span>

          <h2>Como podemos ajudar?</h2>

          <form onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="name">Nome completo</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Seu nome"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="subject">Assunto</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Sobre o que deseja conversar?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                placeholder="Escreva sua mensagem..."
                rows="5"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit">
              ENVIAR MENSAGEM
            </button>

            {feedback && (
              <p className="contact-feedback" role="status">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="contact-closing">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h2>
          Será um prazer
          <br />
          receber você.
        </h2>
      </section>
    </main>
  );
}
