
"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

export type MapPlace = {
  id: string;
  name: string;
  address?: string;
  description?: string;
  time?: string;
  latitude: number;
  longitude: number;
  day: number;
  photoQuery?: string;
  mapsUrl?: string;
};

type TripMapProps = {
  places: MapPlace[];
  selectedPlace: string | null;
  onSelectPlace: (id: string) => void;
};

function createNumberedIcon(number: number, selected: boolean) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:34px;
        height:34px;
        border-radius:50%;
        background:${selected ? "#111827" : "#6366f1"};
        color:white;
        display:flex;
        align-items:center;
        justify-content:center;
        font-weight:700;
        border:3px solid white;
        box-shadow:0 3px 12px rgba(0,0,0,.3);
      ">${number}</div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
}

function MapUpdater({ places }: { places: MapPlace[] }) {
  const map = useMap();

  useEffect(() => {
    if (!places.length) return;

    if (places.length === 1) {
      map.setView(
        [places[0].latitude, places[0].longitude],
        14
      );
      return;
    }

    const bounds = L.latLngBounds(
      places.map((place) => [
        place.latitude,
        place.longitude,
      ])
    );

    map.fitBounds(bounds, { padding: [40, 40] });
  }, [places, map]);

  return null;
}

export default function TripMap({
  places,
  selectedPlace,
  onSelectPlace,
}: TripMapProps) {
  const validPlaces = places.filter(
    (place) =>
      Number.isFinite(place.latitude) &&
      Number.isFinite(place.longitude)
  );

  if (!validPlaces.length) {
    return (
      <div className="flex h-full min-h-[350px] flex-col items-center justify-center rounded-2xl border bg-muted/30 p-8 text-center">
        <p className="font-semibold">
          Map locations are not available yet
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Use the place navigation links to locate your stops.
          Coordinates will appear here when available.
        </p>
      </div>
    );
  }

  const center: [number, number] = [
    validPlaces[0].latitude,
    validPlaces[0].longitude,
  ];

  return (
    <div className="h-[420px] w-full overflow-hidden rounded-2xl border">
      <MapContainer
        center={center}
        zoom={12}
        scrollWheelZoom
        className="z-0 h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater places={validPlaces} />

        <Polyline
          positions={validPlaces.map((place) => [
            place.latitude,
            place.longitude,
          ])}
          pathOptions={{
            color: "#6366f1",
            weight: 4,
            opacity: 0.8,
          }}
        />

        {validPlaces.map((place, index) => (
          <Marker
            key={place.id}
            position={[place.latitude, place.longitude]}
            icon={createNumberedIcon(
              index + 1,
              selectedPlace === place.id
            )}
            eventHandlers={{
              click: () => onSelectPlace(place.id),
            }}
          >
            <Popup>
              <div className="min-w-[170px]">
                <strong>{place.name}</strong>
                <p>{place.time}</p>
                <p>{place.address}</p>
                {place.mapsUrl && (
                  <a
                    href={place.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
