import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  BASE_LAYERS,
  DEFAULT_ZOOM,
  MAX_ZOOM,
  MIN_ZOOM,
  STUDY_BOUNDS,
  STUDY_CENTRE,
} from "../utils/constants.js";

// Shows the Leaflet map. The "baseLayer" prop chooses street or satellite tiles.
export default function MapView({ baseLayer }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const [lastClick, setLastClick] = useState(null);

  // Create the map once when the component appears.
  useEffect(() => {
    const map = L.map(containerRef.current, {
      center: [STUDY_CENTRE.lat, STUDY_CENTRE.lng],
      zoom: DEFAULT_ZOOM,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM,
    });

    map.fitBounds(STUDY_BOUNDS);

    // Dashed rectangle showing the study box. It does not respond to clicks,
    // so it never blocks clicks on the map underneath.
    L.rectangle(STUDY_BOUNDS, {
      color: "#1f6f5c",
      weight: 2,
      fill: false,
      dashArray: "6 6",
      interactive: false,
    })
      .addTo(map)
      .bindTooltip("Study area: Rajapalayam");

    // Red dot at the study centre. Also not clickable.
    L.circleMarker([STUDY_CENTRE.lat, STUDY_CENTRE.lng], {
      radius: 6,
      color: "#c53030",
      fillColor: "#c53030",
      fillOpacity: 1,
      interactive: false,
    }).addTo(map);

    // Save the coordinates of every click so the status line can show them.
    map.on("click", (event) => {
      const { lat, lng } = event.latlng;
      setLastClick({ lat, lng });
    });

    mapRef.current = map;

    // Remove the map when the component goes away, so no duplicate map is left behind.
    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  // Swap the tile layer whenever the user picks a different map type.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const config = BASE_LAYERS[baseLayer];

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    tileLayerRef.current = L.tileLayer(config.url, {
      attribution: config.attribution,
      maxZoom: config.maxZoom,
    }).addTo(map);
  }, [baseLayer]);

  return (
    <div className="map-wrapper">
      <div ref={containerRef} className="map-container" />
      <p className="map-status">
        {lastClick
          ? `Last click: ${lastClick.lat.toFixed(5)}, ${lastClick.lng.toFixed(5)}`
          : "Click anywhere on the map to read its coordinates."}
      </p>
    </div>
  );
}