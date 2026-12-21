
import { useState } from "react";
import "../App.css";

const treatments = [
  "Skinbooster",
  "Bioestimuladores de colágeno",
  "Limpeza de pele",
  "Tratamentos dermatológicos",
  "Protocolos corporais",
  "Rituais de bem-estar",
];

const professionals = [
  "Marina Almeida",
  "Camila Ribeiro",
  "Isabela Martins",
];

const times = [
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

export default function Agendamento() {
  const [form, setForm] = useState({
    treatment: "",
    professional: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMessage(
      "Sua solicitação foi registrada nesta demonstração. Nenhum agendamento real foi realizado."
    );
  }

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <main className="booking-page">

      <section className="booking-hero">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>
        <h1>Seu momento de cuidado começa aqui.</h1>
        <p>
          Escolha o tratamento, encontre o melhor horário
          e permita que nossa equipe cuide de cada detalhe.
        </p>
      </section>

      <section className="booking-content">

        <div className="booking-intro">
          <span>AGENDAMENTO</span>
          <h2>Vamos encontrar o seu momento.</h2>
          <p>
            Preencha as informações abaixo para solicitar
            seu atendimento em nossa clínica.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="booking-step">
            <span>01</span>
            <div>
              <h3>Seu tratamento</h3>
              <p>Escolha o cuidado que deseja realizar.</p>
            </div>
          </div>

          <div className="booking-fields">
            <label>
              Tratamento
              <select
                name="treatment"
                value={form.treatment}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um tratamento</option>
                {treatments.map((treatment) => (
                  <option key={treatment} value={treatment}>
                    {treatment}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Profissional
              <select
                name="professional"
                value={form.professional}
                onChange={handleChange}
                required
              >
                <option value="">Selecione uma profissional</option>
                {professionals.map((professional) => (
                  <option key={professional} value={professional}>
                    {professional}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="booking-divider" />

          <div className="booking-step">
            <span>02</span>
            <div>
              <h3>Data e horário</h3>
              <p>Escolha o período de sua preferência.</p>
            </div>
          </div>

          <div className="booking-fields">
            <label>
              Data desejada
              <input
                type="date"
                name="date"
                min={today}
                value={form.date}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Horário desejado
              <select
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um horário</option>
                {times.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="booking-divider" />

          <div className="booking-step">
            <span>03</span>
            <div>
              <h3>Seus dados</h3>
              <p>Precisamos de algumas informações para identificar sua solicitação.</p>
            </div>
          </div>

          <div className="booking-fields">
            <label>
              Nome completo
              <input
                type="text"
                name="name"
                placeholder="Como podemos chamar você?"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              E-mail
              <input
                type="email"
                name="email"
                placeholder="seuemail@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="booking-full-field">
              Telefone
              <input
                type="tel"
                name="phone"
                placeholder="(31) 00000-0000"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="booking-summary">
            <span>RESUMO DA SOLICITAÇÃO</span>
            <h3>Seu momento ÉLAN.</h3>

            <p>
              <strong>Tratamento:</strong>{" "}
              {form.treatment || "Não selecionado"}
            </p>

            <p>
              <strong>Profissional:</strong>{" "}
              {form.professional || "Não selecionada"}
            </p>

            <p>
              <strong>Data:</strong>{" "}
              {form.date
                ? form.date.split("-").reverse().join("/")
                : "Não selecionada"}
            </p>

            <p>
              <strong>Horário:</strong>{" "}
              {form.time || "Não selecionado"}
            </p>
          </div>

          <button type="submit" className="booking-submit">
            SOLICITAR AGENDAMENTO
          </button>

          {message && (
            <p className="booking-feedback">{message}</p>
          )}

          <p className="booking-disclaimer">
            A solicitação está sujeita à disponibilidade e à avaliação
            da equipe. O preenchimento deste formulário não representa
            uma confirmação de agendamento.
          </p>

        </form>
      </section>

      <section className="booking-closing">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>
        <h2>Um cuidado que começa em você.</h2>
      </section>

    </main>
  );
}
