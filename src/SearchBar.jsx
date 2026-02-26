import {
  GeoSearchControl,
  MapBoxProvider,
  OpenStreetMapProvider,
} from "leaflet-geosearch";
import { useMap } from "react-leaflet";
import "leaflet-geosearch/assets/css/leaflet.css";
import { useEffect } from "react";

const SearchField = () => {
  const searchControl = new GeoSearchControl({
    provider: new OpenStreetMapProvider(),
  });

  const map = useMap();
  useEffect(() => {
    map.addControl(searchControl);
    return () => map.removeControl(searchControl);
  }, []);

  return null;
};

export default SearchField;
