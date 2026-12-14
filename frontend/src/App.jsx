import Navbar from "./components/Navbar.jsx";
import ServiceStatus from "./components/ServiceStatus.jsx";
import { BACKEND_URL, ML_SERVICE_URL } from "./utils/constants.js";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <section className="intro">
          <h1>System check</h1>
          <p>
            This page confirms that the backend and the machine learning service
            are running before we build features on top of them.
          </p>
        </section>

        <section className="status-grid">
          <ServiceStatus
            name="Express backend"
            baseUrl={BACKEND_URL}
            healthPath="/api/health"
          />
          <ServiceStatus
            name="Flask ML service"
            baseUrl={ML_SERVICE_URL}
            healthPath="/health"
          />
        </section>
      </main>
    </>
  );
}

export default App;