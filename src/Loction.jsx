import { useState } from "react";
import { Marker } from "react-leaflet";
import { useMapEvents } from "react-leaflet/hooks";

function LocationMarker() {
  const [position, setPosition] = useState([]);

  const Map = useMapEvents({
    click(e) {
      console.log(e.latlng.lat);
      console.log(e.latlng.lng);

      setPosition([...position, [e.latlng.lat, e.latlng.lng]]);
    },
  });

  return position.map((item) => {
    return <Marker position={item}></Marker>;
  });
}

export default LocationMarker;
