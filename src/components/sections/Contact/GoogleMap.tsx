import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
interface GoogleMapProps {
  latitude: number;
  longitude: number;
  apiKey: string  
}

export function GoogleMap({
  latitude,
  longitude,
  apiKey

}: GoogleMapProps) {
  
  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={{
          lat: latitude,
          lng: longitude,
        }}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        style={{
          width: '100%',
          height: '400px',
        }}
      >
        <AdvancedMarker
          position={{
            lat: latitude,
            lng: longitude,
          }}
        />
      </Map>
    </APIProvider>
  );
}