import { useEffect, useRef } from 'react';

interface CenterMapData {
  id: string;
  name: string;
  village: string;
  gramPanchayat: string;
  district?: string;
  state?: string;
  latitude: number;
  longitude: number;
  totalBeneficiaries: number;
  children: number;
  pregnantWomen: number;
  highRiskCount: number;
  centerPerformanceScore: number;
}

interface MapComponentProps {
  centers: CenterMapData[];
}

export default function MapComponent({ centers }: MapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const L = (window as any).L;

    if (!L) {
      console.warn('Leaflet JS library not loaded yet');
      return;
    }

    if (!mapInstanceRef.current) {
      // Default view centered around India (20.5937° N, 78.9629° E)
      const map = L.map(mapRef.current).setView([20.5937, 78.9629], 5);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear existing markers if any
    map.eachLayer((layer: any) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add pins for all nationwide Anganwadi Centres
    const bounds = L.latLngBounds([]);

    centers.forEach(c => {
      const lat = Number(c.latitude) || 22.7196;
      const lng = Number(c.longitude) || 88.4847;
      bounds.extend([lat, lng]);

      const isHighRisk = c.highRiskCount > 0;
      const markerColor = isHighRisk ? '#dc2626' : '#0d9488';

      const customIcon = L.divIcon({
        className: 'custom-map-icon',
        html: `
          <div style="
            background-color: ${markerColor};
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.35);
            display: grid;
            place-items: center;
            color: white;
            font-weight: 700;
            font-size: 12px;
            cursor: pointer;
          ">
            ${c.highRiskCount ? '⚠️' : '✓'}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);

      const popupContent = `
        <div style="font-family: 'DM Sans', sans-serif; padding: 6px; color: #142e2b; min-width: 220px;">
          <div style="font-size: 10px; font-weight: 700; color: #0d9488; text-transform: uppercase; letter-spacing: 0.05em;">
            ${c.state || 'India'} • ${c.district || 'District'}
          </div>
          <h4 style="margin: 2px 0 4px; font-weight: 700; color: #0f3834; font-size: 15px;">${c.name}</h4>
          <p style="margin: 0 0 10px; font-size: 12px; color: #5e7370;">Village: <b>${c.village}</b> • GP: <b>${c.gramPanchayat}</b></p>
          <div style="font-size: 12px; display: grid; gap: 4px; border-top: 1px solid #e2e8f0; padding-top: 6px;">
            <div style="display: flex; justify-content: space-between;"><span>Total Beneficiaries:</span> <b>${c.totalBeneficiaries}</b></div>
            <div style="display: flex; justify-content: space-between;"><span>Children (0-6y):</span> <b>${c.children}</b></div>
            <div style="display: flex; justify-content: space-between;"><span>Pregnant Women:</span> <b>${c.pregnantWomen}</b></div>
            <div style="display: flex; justify-content: space-between;"><span>High Risk Flagged:</span> <b style="color: ${c.highRiskCount ? '#dc2626' : '#16a34a'};">${c.highRiskCount}</b></div>
            <div style="display: flex; justify-content: space-between; border-top: 1px dashed #e2e8f0; padding-top: 4px; margin-top: 2px;">
              <span>Center Score:</span> <b style="color: #0d9488;">${c.centerPerformanceScore}/100</b>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    if (centers.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }

    setTimeout(() => {
      map.invalidateSize();
    }, 200);
  }, [centers]);

  return (
    <div
      ref={mapRef}
      className="map-container"
      style={{
        width: '100%',
        height: '540px',
        minHeight: '540px',
        borderRadius: '12px',
        backgroundColor: '#e2e8f0',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 1
      }}
    />
  );
}
