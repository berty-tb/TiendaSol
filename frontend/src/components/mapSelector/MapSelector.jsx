import React, { useEffect, useState, useRef, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./MapSelector.module.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function FlyTo({ position, zoom = 15 }) {
  const map = useMap();
  useEffect(() => {
    if (position && map) {
      map.flyTo(position, zoom, { duration: 0.6 });
    }
  }, [position, map, zoom]);
  return null;
}

function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onMapClick([lat, lng]);
    },
  });
  return null;
}

export default function MapaSelector({
  initialPosition = null,
  zoom = 15,
  onChange = () => {},
  className = "",
}) {
  const [markerPos, setMarkerPos] = useState(
    Array.isArray(initialPosition) && initialPosition.length === 2 ? initialPosition : null
  );
  const [currentCenter, setCurrentCenter] = useState(markerPos || initialPosition || [-34.6037, -58.3816]);
  const [loadingGeo, setLoadingGeo] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    if (Array.isArray(initialPosition) && initialPosition.length === 2) {
      setCurrentCenter(initialPosition);
      setMarkerPos(initialPosition);
    }
  }, [initialPosition]);

  const notifyParent = useCallback(
    (pos) => {
      if (!pos) return;
      const [lat, lng] = pos;
      // emitir objeto con números
      onChange({ lat: Number(lat), lng: Number(lng) });
    },
    [onChange]
  );

  const handleMapClick = useCallback(
    (pos) => {
      setMarkerPos(pos);
      setCurrentCenter(pos);
      notifyParent(pos);
    },
    [notifyParent]
  );

  const handleMarkerDragEnd = useCallback(
    (e) => {
      const latlng = e.target.getLatLng();
      const pos = [latlng.lat, latlng.lng];
      setMarkerPos(pos);
      setCurrentCenter(pos);
      notifyParent(pos);
    },
    [notifyParent]
  );

  const handleUseMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      alert("Geolocation no está disponible en este navegador.");
      return;
    }
    setLoadingGeo(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const pos = [position.coords.latitude, position.coords.longitude];
        setMarkerPos(pos);
        setCurrentCenter(pos);
        notifyParent(pos);
        setLoadingGeo(false);
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("No se pudo obtener la ubicación. Asegurate de permitir el acceso.");
        setLoadingGeo(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [notifyParent]);

  return (
    <div className={`${styles.container} ${className || ""}`} aria-label="Selector de ubicación">
      {/* MapContainer necesita tamaño explícito via CSS */}
      <MapContainer
        center={currentCenter}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: "350px", width: "100%" }}
        whenCreated={(mapInstance) => {
          mapRef.current = mapInstance;
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> &mdash; datos de mapa'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        <ClickHandler onMapClick={handleMapClick} />

        {markerPos && (
          <Marker
            position={markerPos}
            draggable={true}
            eventHandlers={{
              dragend: handleMarkerDragEnd,
            }}
          >
            <Popup>
              Posición seleccionada: <br />
              Lat: {markerPos[0].toFixed(6)}, Lng: {markerPos[1].toFixed(6)}
            </Popup>
          </Marker>
        )}

        <FlyTo position={currentCenter} zoom={zoom} />
      </MapContainer>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.geoBtn}
          onClick={handleUseMyLocation}
          disabled={loadingGeo}
          aria-label="Usar mi ubicación"
        >
          {loadingGeo ? "Localizando…" : "Usar mi ubicación"}
        </button>

        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => {
            setMarkerPos(null);
            notifyParent(null);
          }}
          aria-label="Eliminar ubicación seleccionada"
        >
          Limpiar
        </button>
      </div>
    </div>
  );
}