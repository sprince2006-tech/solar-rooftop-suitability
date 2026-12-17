import { BASE_LAYERS } from "../utils/constants.js";

// Two buttons, one for each map type. The active one is highlighted.
export default function MapLayerSwitcher({ value, onChange }) {
  return (
    <div className="layer-switcher" role="group" aria-label="Map type">
      {Object.entries(BASE_LAYERS).map(([key, layer]) => {
        const isActive = key === value;
        return (
          <button
            key={key}
            type="button"
            className={isActive ? "layer-button active" : "layer-button"}
            aria-pressed={isActive}
            onClick={() => onChange(key)}
          >
            {layer.label}
          </button>
        );
      })}
    </div>
  );
}