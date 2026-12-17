import { useState } from "react";
import MapView from "../components/MapView.jsx";
import MapLayerSwitcher from "../components/MapLayerSwitcher.jsx";

// Main page: the map, with a switch between street and satellite views.
export default function HomePage() {
  const [baseLayer, setBaseLayer] = useState("street");

  return (
    <main className="container">
      <section className="page-heading">
        <h1>Rajapalayam study area</h1>
        <p>
          Use the map to look at the study area. Switch between street and
          satellite views. Selecting a building is added on Day 8.
        </p>
      </section>

      <div className="map-toolbar">
        <MapLayerSwitcher value={baseLayer} onChange={setBaseLayer} />
      </div>

      <MapView baseLayer={baseLayer} />
    </main>
  );
}