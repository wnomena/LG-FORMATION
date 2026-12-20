import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group";
import {
  normalizeGeocodedAddress,
  reverseGeocode,
  searchAddresses,
  type GeocodedAddress,
  type GeocodingFeature,
} from "../utils/geocoding";

interface AddressGeocoderProps {
  idPrefix: string;
  onAddressChange: (address: GeocodedAddress | null) => void;
}

export function AddressGeocoder({ idPrefix, onAddressChange }: AddressGeocoderProps) {
  const [mode, setMode] = useState<"address" | "coordinates">("address");
  const [query, setQuery] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [results, setResults] = useState<GeocodingFeature[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<GeocodedAddress | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const normalizedQuery = query.trim();
    if (mode !== "address" || selectedAddress || normalizedQuery.length < 3) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    const timeoutId = window.setTimeout(async () => {
      setError("");
      try {
        const features = await searchAddresses(normalizedQuery, controller.signal);
        if (!controller.signal.aborted) setResults(features);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Impossible de contacter le service de géocodage.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [mode, query, selectedAddress]);

  const invalidateSelection = () => {
    setSelectedAddress(null);
    setResults([]);
    setError("");
    onAddressChange(null);
  };

  const selectAddress = (feature: GeocodingFeature) => {
    try {
      const address = normalizeGeocodedAddress(feature);
      setSelectedAddress(address);
      setQuery(address.label);
      if (address.latitude !== undefined) setLatitude(String(address.latitude));
      if (address.longitude !== undefined) setLongitude(String(address.longitude));
      setResults([]);
      setError("");
      onAddressChange(address);
    } catch (selectionError) {
      setError(
        selectionError instanceof Error
          ? selectionError.message
          : "Le service n’a pas retourné une adresse exploitable.",
      );
    }
  };

  const handleReverseGeocoding = async () => {
    const latitudeValue = Number(latitude);
    const longitudeValue = Number(longitude);
    if (
      !latitude.trim() ||
      !longitude.trim() ||
      !Number.isFinite(latitudeValue) ||
      !Number.isFinite(longitudeValue)
    ) {
      setError("Saisissez une latitude et une longitude valides.");
      return;
    }

    setIsReverseGeocoding(true);
    setError("");
    setResults([]);
    invalidateSelection();
    try {
      const features = await reverseGeocode(longitudeValue, latitudeValue);
      if (features.length === 0) {
        setError("Aucune adresse française n’a été trouvée à ces coordonnées.");
      } else {
        setResults(features);
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Impossible de contacter le service de géocodage.",
      );
    } finally {
      setIsReverseGeocoding(false);
    }
  };

  return (
    <div className="space-y-3">
      <ToggleGroup
        type="single"
        variant="outline"
        value={mode}
        aria-label="Mode de saisie de l’adresse"
        className="grid w-full grid-cols-2"
        disabled={isReverseGeocoding}
        onValueChange={(value) => {
          if (value !== "address" && value !== "coordinates") return;
          setMode(value);
          invalidateSelection();
        }}
      >
        <ToggleGroupItem value="address">Adresse complète</ToggleGroupItem>
        <ToggleGroupItem value="coordinates">Latitude / longitude</ToggleGroupItem>
      </ToggleGroup>

      {mode === "address" ? (
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-query`}>Adresse complète en France *</Label>
          <Input
            id={`${idPrefix}-query`}
            placeholder="73 Avenue de Paris, Saint-Mandé"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              invalidateSelection();
            }}
            autoComplete="street-address"
            required
          />
          {isSearching && <p className="text-sm text-gray-500">Recherche des adresses…</p>}
          {!isSearching && query.trim().length >= 3 && results.length === 0 && !error && !selectedAddress && (
            <p className="text-sm text-gray-500">Aucune adresse trouvée. Vérifiez la saisie.</p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${idPrefix}-latitude`}>Latitude *</Label>
              <Input
                id={`${idPrefix}-latitude`}
                type="number"
                step="any"
                placeholder="48.835187"
                value={latitude}
                disabled={isReverseGeocoding}
                onChange={(event) => {
                  setLatitude(event.target.value);
                  invalidateSelection();
                }}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${idPrefix}-longitude`}>Longitude *</Label>
              <Input
                id={`${idPrefix}-longitude`}
                type="number"
                step="any"
                placeholder="2.327640"
                value={longitude}
                disabled={isReverseGeocoding}
                onChange={(event) => {
                  setLongitude(event.target.value);
                  invalidateSelection();
                }}
                required
              />
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={handleReverseGeocoding}
            disabled={isReverseGeocoding}
          >
            {isReverseGeocoding ? "Vérification…" : "Vérifier les coordonnées"}
          </Button>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">
            {mode === "address"
              ? "Sélectionnez l’adresse correspondante"
              : "Sélectionnez l’adresse la plus proche"}
          </p>
          {results.map((feature, index) => {
            const label = feature.properties?.label;
            if (!label) return null;

            return (
              <button
                key={feature.properties?.id ?? `${label}-${index}`}
                type="button"
                onClick={() => selectAddress(feature)}
                className="w-full rounded-md border border-gray-200 px-3 py-2 text-left text-sm hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
      {selectedAddress && (
        <p className="text-sm text-green-700" role="status">
          Adresse validée : {selectedAddress.label}
        </p>
      )}
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}