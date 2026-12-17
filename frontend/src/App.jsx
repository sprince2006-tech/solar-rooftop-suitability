import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";

// Top-level layout: the navigation bar above the main page.
function App() {
  return (
    <>
      <Navbar />
      <HomePage />
    </>
  );
}

export default App;