mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  accessToken: mapToken,
  container: "map", // container ID
  center: coordinates, // [longitude, latitude]
  zoom: 9, // starting zoom
});

const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(`<p>Exact Location provided after booking</p>`)
      .setMaxWidth("300px"),
  )
  .addTo(map);
