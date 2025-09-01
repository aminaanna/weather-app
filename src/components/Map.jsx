import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Map({ lat, lon, city }) {
  return (
    <MapContainer center={[lat, lon]} zoom={10} style={{ height: "300px", borderRadius: "15px", margin: "20px 0" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lon]}>
        <Popup>{city}</Popup>
      </Marker>
    </MapContainer>
  );
}

export default Map;
