export interface GeocodingFeature {
  geometry?: { coordinates?: number[] };
  properties?: {
    id?: string;
    label?: string;
    name?: string;
    street?: string;
    postcode?: string;
    city?: string;
    depcode?: string;
    context?: string;
  };
}

export interface GeocodedAddress {
  label: string;
  address: string;
  city: string;
  postalCode: string;
  department: string;
  longitude?: number;
  latitude?: number;
}

interface GeocodingResponse {
  features?: GeocodingFeature[];
}

const GEOCODING_API = "https://data.geopf.fr/geocodage";

async function fetchFeatures(url: URL, signal?: AbortSignal): Promise<GeocodingFeature[]> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Le service de géocodage a échoué.");

  const data = (await response.json()) as GeocodingResponse;
  return data.features ?? [];
}

export function searchAddresses(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingFeature[]> {
  const url = new URL(`${GEOCODING_API}/search`);
  url.search = new URLSearchParams({
    q: query.trim(),
    index: "address",
    limit: "5",
  }).toString();
  return fetchFeatures(url, signal);
}

export function reverseGeocode(
  longitude: number,
  latitude: number,
  signal?: AbortSignal,
): Promise<GeocodingFeature[]> {
  const url = new URL(`${GEOCODING_API}/reverse`);
  url.search = new URLSearchParams({
    lon: String(longitude),
    lat: String(latitude),
    index: "address",
  }).toString();
  return fetchFeatures(url, signal);
}

export function normalizeGeocodedAddress(feature: GeocodingFeature): GeocodedAddress {
  const properties = feature.properties;
  const label = properties?.label?.trim();
  if (!properties || !label) {
    throw new Error("Le service n’a pas retourné une adresse exploitable.");
  }

  const coordinates = feature.geometry?.coordinates;
  const departmentFromContext = properties.context?.match(/^([0-9A-Z]{2,3})\s*,/i)?.[1];

  return {
    label,
    address: properties.name ?? properties.street ?? label,
    city: properties.city ?? "",
    postalCode: properties.postcode ?? "",
    department:
      properties.depcode ?? departmentFromContext ?? properties.postcode?.slice(0, 2) ?? "",
    longitude: coordinates?.[0],
    latitude: coordinates?.[1],
  };
}