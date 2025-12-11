import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Spot } from '../types';
import { Trash2 } from 'lucide-react';

// Fix for default Leaflet icons in webpack/react environments
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapViewProps {
  spots: Spot[];
  center: [number, number];
  zoom?: number;
  interactive?: boolean;
  onDeleteRequest?: (address: string) => void;
  onMarkerClick?: (spot: Spot) => void;
  selectedSpot?: Spot | null;
}

// Validation helper to prevent "Invalid LatLng object: (NaN, NaN)" errors
const isValidLatLng = (lat: any, lng: any): boolean => {
  return typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng);
};

const MapController = ({ center, zoom, selectedSpot }: { center: [number, number]; zoom: number; selectedSpot?: Spot | null }) => {
  const map = useMap();
  
  // Handle resize (e.g. when tab switches from hidden to visible) to fix rendering issues
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    
    const container = map.getContainer();
    if (container) {
      resizeObserver.observe(container);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [map]);

  // Handle View Updates
  useEffect(() => {
    if (selectedSpot && isValidLatLng(selectedSpot.lat, selectedSpot.lng)) {
      map.flyTo([selectedSpot.lat, selectedSpot.lng], 16, { duration: 1.5 });
    } else if (isValidLatLng(center[0], center[1])) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map, selectedSpot]);
  
  return null;
};

const MapView: React.FC<MapViewProps> = ({ 
  spots, 
  center, 
  zoom = 14, 
  interactive = true, 
  onDeleteRequest,
  onMarkerClick,
  selectedSpot
}) => {
  // Ensure center is valid, fallback to default safe coordinates if needed
  const validCenter: [number, number] = isValidLatLng(center[0], center[1]) ? center : [49.42, 11.06];

  return (
    <MapContainer
      center={validCenter}
      zoom={zoom}
      style={{ height: '100%', width: '100%', background: '#f0f0f0' }}
      zoomControl={false}
      dragging={interactive}
      scrollWheelZoom={interactive}
      doubleClickZoom={interactive}
      attributionControl={interactive}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        className={!interactive ? 'grayscale opacity-60' : ''}
      />
      
      {interactive && spots.map((spot) => {
        // Skip markers with invalid coordinates to prevent crashes
        if (!isValidLatLng(spot.lat, spot.lng)) return null;

        return (
          <Marker 
            key={spot.id} 
            position={[spot.lat, spot.lng]}
            eventHandlers={{
              click: () => onMarkerClick && onMarkerClick(spot),
            }}
          >
            <Popup>
              <div className="min-w-[200px]">
                <h3 className="font-bold text-[#003366] text-base mb-1">{spot.address}</h3>
                <p className="text-sm text-gray-600 mb-3">{spot.description}</p>
                {onDeleteRequest && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteRequest(spot.address);
                    }}
                    className="flex items-center gap-1 text-xs text-red-600 border border-red-200 bg-red-50 px-2 py-1 rounded hover:bg-red-100 transition-colors w-full justify-center"
                  >
                    <Trash2 size={12} />
                    Spot löschen
                  </button>
                )}
              </div>
            </Popup>
          </Marker>
        );
      })}

      <MapController center={validCenter} zoom={zoom} selectedSpot={selectedSpot} />
    </MapContainer>
  );
};

export default MapView;