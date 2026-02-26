import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
} from "react-leaflet";
import LocationMarker from "./Loction";
import { GeocodingControl } from "@maptiler/geocoding-control/leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import SearchField from "./SearchBar";
function Map() {
  return (
    <div>
      <MapContainer center={[31.70323474888463, 34.99188541338196]} zoom={13}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://www.google.cn/maps/vt?lyrs=m@189&gl=cn&x={x}&y={y}&z={z}"
        />
        <LayersControl>
          <LayersControl.Overlay>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
            />
          </LayersControl.Overlay>
        </LayersControl>
        <SearchField></SearchField>
        <LocationMarker></LocationMarker>
        <Marker position={[31.71266158890087, 34.99218661072737]}>
          <Popup>
            A crazy women <br /> Lives here
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;
