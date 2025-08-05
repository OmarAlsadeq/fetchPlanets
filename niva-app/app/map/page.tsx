'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  useJsApiLoader,
  GoogleMap,
  Marker,
  InfoWindow,
} from '@react-google-maps/api';
import axios from 'axios';

const DEFAULT_CENTER = { lat: 39.0997, lng: -94.5786 }; // Kansas City, MO
const WEED_ICON = '/icons/weed_icon.png';

type SelectedDispensary =
  | { type: 'niva'; data: any }
  | { type: 'google'; data: google.maps.places.PlaceResult };

export default function MapPage() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!,
    libraries: ['places'],
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [dispensaries, setDispensaries] = useState<any[]>([]);
  const [googlePlaces, setGooglePlaces] = useState<google.maps.places.PlaceResult[]>([]);
  const [selectedDispensary, setSelectedDispensary] = useState<SelectedDispensary | null>(null);
  const [deals, setDeals] = useState<any[]>([]);
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [userLocation, setUserLocation] = useState(DEFAULT_CENTER);

  const getDistanceInMiles = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 3958.8;
    const toRad = (val: number) => (val * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const fetchDispensaries = useCallback(async () => {
    try {
      const res = await axios.get('/api/dispensaries');
      setDispensaries(res.data);
    } catch (err) {
      console.error('Error fetching dispensaries:', err);
    }
  }, []);

  const fetchDealsForDispensary = useCallback(async (dispensaryId: string) => {
    try {
      const res = await axios.get(`/api/deals?dispensaryId=${dispensaryId}`);
      setDeals(res.data);
    } catch (err) {
      console.error('Error fetching deals:', err);
      setDeals([]);
    }
  }, []);

  const fetchNearbyGooglePlaces = (mapInstance: google.maps.Map, location: google.maps.LatLngLiteral) => {
    const service = new google.maps.places.PlacesService(mapInstance);
    service.nearbySearch(
      {
        location,
        radius: 5000,
        keyword: 'cannabis dispensary',
      },
      (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          setGooglePlaces(results);
        }
      }
    );
  };

  useEffect(() => {
    fetchDispensaries();
  }, [fetchDispensaries]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          const loc = { lat: coords.latitude, lng: coords.longitude };
          setUserLocation(loc);
          setCenter(loc);
        },
        () => {}
      );
    }
  }, []);

  const onMapLoad = useCallback((mapInstance: google.maps.Map) => {
    setMap(mapInstance);
    fetchNearbyGooglePlaces(mapInstance, center);
  }, [center]);

  const onMapIdle = () => {
    if (map) {
      const newCenter = map.getCenter();
      if (newCenter) {
        const updated = { lat: newCenter.lat(), lng: newCenter.lng() };
        setCenter(updated);
        fetchNearbyGooglePlaces(map, updated);
      }
    }
  };

  const recenterToUser = () => {
    if (map && userLocation) {
      map.panTo(userLocation);
      setCenter(userLocation);
    }
  };

  const handleMarkerClick = (dispensary: any, type: 'niva' | 'google') => {
    if (type === 'niva') {
      setSelectedDispensary({ type: 'niva', data: dispensary });
      fetchDealsForDispensary(dispensary.id);
    } else {
      setSelectedDispensary({ type: 'google', data: dispensary });
    }
  };

  if (loadError) return <p className="p-4">Error loading Google Maps</p>;
  if (!isLoaded) return <p className="p-4">Loading map…</p>;

  return (
    <div className="min-h-screen bg-white relative">
      <div className="p-4 flex justify-end z-10 bg-white shadow-sm">
        <button
          onClick={recenterToUser}
          className="bg-white border shadow px-4 py-2 rounded-full text-sm hover:bg-gray-100"
        >
          Recenter to My Location
        </button>
      </div>

      <div className="h-[calc(100vh-96px)]">
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          center={center}
          zoom={13}
          onLoad={onMapLoad}
          onIdle={onMapIdle}
        >
          {/* Niva Dispensaries */}
          {dispensaries.map((disp) =>
            disp.location ? (
              <Marker
                key={disp.id}
                position={disp.location}
                title={disp.name}
                icon={{ url: WEED_ICON, scaledSize: new google.maps.Size(32, 32) }}
                onClick={() => handleMarkerClick(disp, 'niva')}
              />
            ) : null
          )}

          {/* Google Dispensaries */}
          {googlePlaces.map((place) =>
            place.geometry?.location ? (
              <Marker
                key={place.place_id}
                position={place.geometry.location.toJSON()}
                title={place.name}
                onClick={() => handleMarkerClick(place, 'google')}
              />
            ) : null
          )}

          {/* InfoWindow */}
          {selectedDispensary && (
            <InfoWindow
              position={
                selectedDispensary.type === 'niva'
                  ? selectedDispensary.data.location
                  : selectedDispensary.data.geometry?.location
                    ? selectedDispensary.data.geometry.location.toJSON()
                    : undefined
              }
              onCloseClick={() => setSelectedDispensary(null)}
            >
              <div>
                <p className="font-semibold">{selectedDispensary.data.name}</p>
                {selectedDispensary.type === 'google' && selectedDispensary.data.vicinity && (
                  <p className="text-sm text-gray-600">{selectedDispensary.data.vicinity}</p>
                )}
                {selectedDispensary.type === 'google' && selectedDispensary.data.rating && (
                  <p className="text-xs text-yellow-600 mt-1">
                    ⭐ {selectedDispensary.data.rating}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  📍 {getDistanceInMiles(
                    userLocation.lat,
                    userLocation.lng,
                    selectedDispensary.type === 'niva'
                      ? selectedDispensary.data.location.lat
                      : selectedDispensary.data.geometry?.location?.lat?.() ?? 0,
                    selectedDispensary.type === 'niva'
                      ? selectedDispensary.data.location.lng
                      : selectedDispensary.data.geometry?.location?.lng?.() ?? 0
                  )} mi away
                </p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      {/* 🔽 Niva Dispensary Drawer */}
      {selectedDispensary?.type === 'niva' && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t shadow-lg z-20 p-4 max-h-[50vh] overflow-y-auto">
          <p className="font-bold text-lg mb-2">{selectedDispensary.data.name}</p>

          {deals.length > 0 ? (
            <ul className="space-y-2">
              {deals.map((deal) => (
                <li key={deal.id} className="border rounded p-2">
                  <p className="font-semibold">{deal.title}</p>
                  <p className="text-sm text-gray-500">{deal.description}</p>
                  <p className="text-sm text-green-600 font-medium mt-1">${deal.price}</p>
                  {deal.tags?.length > 0 && (
                    <p className="text-xs mt-1 text-gray-400">
                      Tags: {deal.tags.join(', ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No active deals for this dispensary.</p>
          )}
          <a
            href={`/dispensaries/${selectedDispensary.data.id}`}
            className="mt-4 inline-block text-sm text-blue-600 underline"
          >
            View Full Menu →
          </a>

          
        </div>
      )}
    </div>
  );
}
