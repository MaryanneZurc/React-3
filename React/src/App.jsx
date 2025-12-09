import "/src/CSS/global.css";
import Header from "./Components/Header";
import Carrossel from "./Components/Carrossel";
import PageInicio from "./Components/PageInicio";
import PageSobre from "./Components/PageSobre";
import PageProdutos from "./Components/PageProdutos";
import PageContato from "./Components/PageContato";
import Footer from "./Components/Footer";

function App() {
  return (
    <div>
      <div>
        <Header />
      </div>

      <main>
        <PageInicio />
        <PageProdutos />
        <PageSobre />
        <PageContato />
      </main>

      <div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
