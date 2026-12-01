import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin, Pencil, Check} from 'lucide-react';
import {AGENCY_INFO} from '../config/agencyConfig';

interface MapLocationSectionProps {
  addressLabel: string;
  onUpdateAddressLabel: (nextAddress: string) => void;
  quotaExceeded: boolean;
}

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  location: LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function HosurMapInner({
  searchQuery,
  addressLabel,
}: {
  searchQuery: string;
  addressLabel: string;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  useEffect(() => {
    if (!placesLib || !map) return;
    let cancelled = false;

    const lookupLocation = async () => {
      setSearchError(null);
      try {
        const {places} = await placesLib.Place.searchByText({
          textQuery: searchQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          region: 'in',
          language: 'en',
          maxResultCount: 1,
        });

        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          const latLng: LatLngLiteral = {
            lat: first.location.lat(),
            lng: first.location.lng(),
          };
          setResolvedPlace({
            location: latLng,
            displayName: first.displayName || AGENCY_INFO.name,
            formattedAddress: first.formattedAddress || AGENCY_INFO.locationSummary,
          });
          if (first.viewport) {
            map.fitBounds(first.viewport);
          } else {
            map.setCenter(latLng);
            map.setZoom(14);
          }
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('429') ||
          msg.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setSearchError('Unable to resolve exact map pin; centered on regional view.');
      }
    };

    void lookupLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, searchQuery]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      {resolvedPlace?.location && (
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          onClick={handleMarkerClick}
          title={AGENCY_INFO.name}
        >
          <Pin background="#0B1A33" borderColor="#E5C158" glyphColor="#E5C158" scale={1.15} />
        </AdvancedMarker>
      )}

      {infoOpen && resolvedPlace?.location && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900">
            <p className="text-xs font-bold text-[#0B1A33]">{AGENCY_INFO.name}</p>
            <p className="text-xs text-slate-600 mt-0.5">{addressLabel}</p>
            <p className="text-[11px] text-slate-500 mt-1">
              Map area: {resolvedPlace.formattedAddress}
            </p>
          </div>
        </InfoWindow>
      )}

      {searchError && (
        <div className="sr-only" role="status">
          {searchError}
        </div>
      )}
    </>
  );
}

export function MapLocationSection({
  addressLabel,
  onUpdateAddressLabel,
  quotaExceeded,
}: MapLocationSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [searchQuery, setSearchQuery] = useState(AGENCY_INFO.defaultMapSearchQuery);
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [draftAddress, setDraftAddress] = useState(addressLabel);
  const [draftMapQuery, setDraftMapQuery] = useState('Hosur, Tamil Nadu, India');

  const handleSaveAddress = () => {
    const cleanedAddress = draftAddress.trim() || AGENCY_INFO.defaultAddressPlaceholder;
    const cleanedQuery = draftMapQuery.trim() || AGENCY_INFO.defaultMapSearchQuery;
    onUpdateAddressLabel(cleanedAddress);
    setSearchQuery(cleanedQuery);
    setIsEditingAddress(false);
  };

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    searchQuery
  )}`;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
      {/* Header & Editable Exact-Address Placeholder Bar */}
      <div className="p-5 sm:p-6 border-b border-slate-200 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#8A6218] mb-1">
              Office Location · Google Maps
            </p>
            <h3 className="font-display text-xl font-semibold text-[#0B1A33]">
              Visit Us in Hosur, Tamil Nadu
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditingAddress((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1A33] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isEditingAddress ? 'Close Editor' : 'Edit Address Placeholder'}</span>
            </button>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-sm text-slate-700">
          <MapPin className="w-4 h-4 text-[#8A6218] mt-0.5 shrink-0" aria-hidden="true" />
          <p className="leading-snug">{addressLabel}</p>
        </div>

        {isEditingAddress && (
          <div className="pt-3 border-t border-slate-200 space-y-3">
            <div>
              <label
                htmlFor="editable-address-text"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Exact Office Address (Display Text)
              </label>
              <input
                id="editable-address-text"
                type="text"
                value={draftAddress}
                onChange={(e) => setDraftAddress(e.target.value)}
                placeholder="Door No., Street Name, Landmark, Hosur, Tamil Nadu – 635109"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
              />
            </div>
            <div>
              <label
                htmlFor="editable-map-query"
                className="block text-xs font-medium text-slate-700 mb-1"
              >
                Google Maps Search Locality (Updates Map Pin)
              </label>
              <input
                id="editable-map-query"
                type="text"
                value={draftMapQuery}
                onChange={(e) => setDraftMapQuery(e.target.value)}
                placeholder="e.g., Bagalur Road, Hosur, Tamil Nadu, India"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0B1A33]"
              />
            </div>
            <button
              type="button"
              onClick={handleSaveAddress}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1A33] hover:bg-[#13294D] rounded-md transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Update Address &amp; Map Pin</span>
            </button>
          </div>
        )}
      </div>

      {/* Explicit Sized Map Container (CF2 Compliance) */}
      <div className="w-full h-[340px] sm:h-[380px] relative bg-slate-100">
        {apiKey && !quotaExceeded ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker', 'places']}
            language="en"
            region="IN"
          >
            <GoogleMapView
              mapId="DEMO_MAP_ID"
              defaultCenter={{lat: 12.7409, lng: 77.8253}}
              defaultZoom={12}
              gestureHandling="cooperative"
              disableDefaultUI={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{width: '100%', height: '100%'}}
            >
              <HosurMapInner searchQuery={searchQuery} addressLabel={addressLabel} />
            </GoogleMapView>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
            <MapPin className="w-10 h-10 text-[#0B1A33] mb-3" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-[#0B1A33]">
              {AGENCY_INFO.name}
            </p>
            <p className="text-sm text-slate-600 mt-1 max-w-sm">{addressLabel}</p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1A33] rounded-md hover:bg-[#13294D]"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
