
import "../App.css";

const professionals = [
  {
    name: "Marina Almeida",
    role: "Dermatologia e saúde da pele",
    description:
      "Um olhar atento à saúde da pele, com foco em cuidados individualizados e valorização da beleza natural.",
    specialties: ["Dermatologia estética", "Saúde da pele"],
    image: "/imagens/profissional1.jpeg",
    number: "01",
  },
  {
    name: "Camila Ribeiro",
    role: "Estética facial",
    description:
      "Dedicação aos cuidados faciais e à qualidade da pele, respeitando as características de cada pessoa.",
    specialties: ["Estética facial", "Cuidados com a pele"],
    image: "/imagens/profissional2.jpeg",
    number: "02",
  },
  {
    name: "Isabela Martins",
    role: "Estética corporal e bem-estar",
    description:
      "Uma abordagem acolhedora que integra cuidados corporais, equilíbrio e experiências de autocuidado.",
    specialties: ["Estética corporal", "Bem-estar"],
    image: "/imagens/profissionl3.jpeg",
    number: "03",
  },
];

export default function Professionals() {
  return (
    <main className="professionals-page">
      <section className="professionals-hero">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h1>
          Cuidado que começa
          <br />
          em quem acolhe.
        </h1>

        <p>
          Conhecimento, sensibilidade e atenção em cada
          experiência de cuidado.
        </p>
      </section>

      <section className="professionals-intro">
        <span>QUEM CUIDA DE VOCÊ</span>

        <h2>
          Pessoas que acreditam
          <br />
          na beleza da individualidade.
        </h2>

        <p>
          Nossa proposta é oferecer uma experiência de cuidado
          pautada na escuta, no conhecimento e no respeito à
          singularidade de cada pessoa.
        </p>
      </section>

      <section className="professionals-list">
        {professionals.map((professional) => (
          <article
            className="professional-profile"
            key={professional.number}
          >
            <div className="professional-photo">
              <img
                src={professional.image}
                alt={`Retrato ilustrativo de ${professional.name}`}
              />
              <span>{professional.number}</span>
            </div>

            <div className="professional-info">
              <span className="professional-role">
                {professional.role}
              </span>

              <h2>{professional.name}</h2>

              <p>{professional.description}</p>

              <div className="professional-specialties">
                <span>ÁREAS DE ATUAÇÃO</span>

                <div>
                  {professional.specialties.map((specialty) => (
                    <span key={specialty}>{specialty}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="professionals-closing">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>

        <h2>
          Cada pessoa merece
          <br />
          um cuidado único.
        </h2>

        <a href="/agendamento">AGENDE SUA AVALIAÇÃO</a>
      </section>
    </main>
  );
}
