
import { useState } from "react";
import "../App.css";

const treatments = [
  {
    name: "Skinbooster",
    category: "Estética facial",
    description:
      "Um cuidado voltado à hidratação profunda da pele, contribuindo para uma aparência mais viçosa, uniforme e saudável.",
    objective:
      "Melhorar a hidratação, a textura e a luminosidade da pele.",
    duration: "Variável conforme o protocolo.",
    evaluation: "Avaliação profissional necessária.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900",
  },
  {
    name: "Bioestimuladores de colágeno",
    category: "Estética facial",
    description:
      "Procedimento que estimula a produção natural de colágeno, auxiliando na melhora gradual da firmeza e qualidade da pele.",
    objective:
      "Contribuir para a firmeza e sustentação da pele.",
    duration: "Variável conforme o produto e protocolo.",
    evaluation: "Avaliação profissional necessária.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900",
  },
  {
    name: "Limpeza de pele",
    category: "Estética facial",
    description:
      "Um cuidado que promove a higienização profunda, removendo impurezas e células mortas e favorecendo o equilíbrio da pele.",
    objective:
      "Promover limpeza, renovação e sensação de frescor.",
    duration: "Em média, 60 a 90 minutos.",
    evaluation: "Indicação definida após análise da pele.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
  },
  {
    name: "Tratamentos dermatológicos",
    category: "Dermatologia estética",
    description:
      "Cuidados personalizados que consideram as características individuais da pele e suas diferentes necessidades.",
    objective:
      "Acompanhar e cuidar da saúde e aparência da pele.",
    duration: "Depende do tratamento indicado.",
    evaluation: "Consulta profissional necessária.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900",
  },
  {
    name: "Protocolos corporais",
    category: "Estética corporal",
    description:
      "Uma combinação de cuidados desenvolvidos de acordo com os objetivos e as necessidades individuais de cada pessoa.",
    objective:
      "Promover cuidado corporal e bem-estar.",
    duration: "Definida conforme o protocolo.",
    evaluation: "Avaliação individual necessária.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900",
  },
  {
    name: "Rituais de bem-estar",
    category: "Bem-estar",
    description:
      "Experiências de autocuidado que convidam a desacelerar, relaxar e dedicar um momento à própria essência.",
    objective:
      "Proporcionar relaxamento e momentos de autocuidado.",
    duration: "Conforme a experiência escolhida.",
    evaluation: "Orientação da equipe antes da sessão.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900",
  },
];

const categories = [
  "Todos",
  "Estética facial",
  "Dermatologia estética",
  "Estética corporal",
  "Bem-estar",
];

export default function Treatments() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [search, setSearch] = useState("");

  const filteredTreatments = treatments.filter((treatment) => {
    const matchesCategory =
      activeCategory === "Todos" ||
      treatment.category === activeCategory;

    const matchesSearch = treatment.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="treatments-page">
      <section className="treatments-hero">
        <span>ÉLAN — THE AESTHETIC CLINIC</span>
        <h1>
          Cuidados que revelam
          <br />
          a sua melhor versão.
        </h1>
        <p>
          Cada pessoa é única. Por isso, cada cuidado começa
          com um olhar individual.
        </p>
      </section>

      <section className="treatments-catalog">
        <div className="treatments-heading">
          <span>CONHEÇA NOSSOS CUIDADOS</span>
          <h2>Tratamentos</h2>
          <p>
            Uma seleção de possibilidades pensadas para respeitar
            sua individualidade.
          </p>
        </div>

        <div className="treatments-filters">
          <input
            type="text"
            placeholder="Buscar tratamento..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div className="treatment-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="treatments-grid">
          {filteredTreatments.map((treatment, index) => (
            <article className="treatment-card" key={treatment.name}>
              <div className="treatment-image">
                <img src={treatment.image} alt={treatment.name} />
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="treatment-card-info">
                <span>{treatment.category}</span>
                <h3>{treatment.name}</h3>

                <p>{treatment.description}</p>

                <div className="treatment-details">
                  <div>
                    <span>OBJETIVO</span>
                    <p>{treatment.objective}</p>
                  </div>

                  <div>
                    <span>DURAÇÃO</span>
                    <p>{treatment.duration}</p>
                  </div>

                  <div>
                    <span>ORIENTAÇÃO</span>
                    <p>{treatment.evaluation}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredTreatments.length === 0 && (
          <p className="no-treatments">
            Nenhum tratamento encontrado.
          </p>
        )}

        <p className="treatments-disclaimer">
          As informações são ilustrativas. A indicação, duração e
          realização de cada procedimento dependem de avaliação
          individual por profissional habilitado.
        </p>
      </section>
    </main>
  );
}
