import React from "react";
import L from "leaflet";
function Layers() {
  var littleton = L.marker([39.61, -105.02]).bindPopup(
    "This is Littleton, CO.",
  );
  var denver = L.marker([39.74, -104.99]).bindPopup("This is Denver, CO.");
  var aurora = L.marker([39.73, -104.8]).bindPopup("This is Aurora, CO.");
  var golden = L.marker([39.77, -105.23]).bindPopup("This is Golden, CO.");

  var cities = L.layerGroup([littleton, denver, aurora, golden]);

  var osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
  });

  var osmHOT = L.tileLayer(
    "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution:
        "© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France",
    },
  );

  var Map = L.map("map", {
    center: [39.73, -104.99],
    zoom: 10,
    layers: [osm, cities],
  });

  var baseMaps = {
    OpenStreetMap: osm,
    "OpenStreetMap.HOT": osmHOT,
  };

  var overlayMaps = {
    Cities: cities,
  };

  var layerControl = L.control.layers(baseMaps, overlayMaps).addTo(Map);
  var crownHill = L.marker([39.75, -105.09]).bindPopup(
      "This is Crown Hill Park.",
    ),
    rubyHill = L.marker([39.68, -105.0]).bindPopup("This is Ruby Hill Park.");

  var parks = L.layerGroup([crownHill, rubyHill]);
  var openTopoMap = L.tileLayer(
    "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution:
        "Map data: © OpenStreetMap contributors, SRTM | Map style: © OpenTopoMap (CC-BY-SA)",
    },
  );

  layerControl.addBaseLayer(openTopoMap, "OpenTopoMap");
  layerControl.addOverlay(parks, "Parks");

  return <div></div>;
}

export default Layers;
