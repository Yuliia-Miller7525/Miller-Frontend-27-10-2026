import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Body from "./components/Body";

function App() {
  return (
    <main>
      <Header />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-3">
            <Sidebar />
          </div>

          <div className="col-md-9">
            <Body />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
