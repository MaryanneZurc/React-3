import Header from "./Components/Header";
import Carrossel from "./Components/Carrossel";
import PageInicio from "./Components/PageInicio";
import PageSobre from "./Components/PageSobre";
import PageProdutos from "./Components/PageProdutos";

function App() {
  return (
    <div>
      <div>
        <Header />
      </div>

      <PageInicio />
      <PageProdutos />
      <PageSobre />
    </div>
  );
}

export default App;
