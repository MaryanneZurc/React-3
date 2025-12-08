import "/src/CSS/pagesobre.css";

function PageSobre() {
  return (
    <section id="about" className="section-card-container">
      <h2 className="section-title-center">Nossa Equipe</h2>
      <p className="about-paragraph">
        Conheça os profissionais da nossa empresa:{" "}
      </p>
      <ul className="about-list">
        <li>Ana Silva - CEO</li>
        <li>Bruno Souza - CTO</li>
        <li>Carla Mendes - CFO</li>
        <li>Diego Lima - Gerente de Marketing</li>
        <li>Elisa Ferreira - Desenvolvedora Frontend</li>
      </ul>
    </section>
  );
}

export default PageSobre;
