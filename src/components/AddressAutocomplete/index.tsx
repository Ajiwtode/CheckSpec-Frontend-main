import React, { useEffect, useRef } from "react";

interface AddressComponents {
  street_number: string;
  route: string;
  locality: string;
  administrative_area_level_1: string;
  country: string;
  postal_code: string;
}

interface NormalizedPlace {
  formattedAddress: string;
  components: AddressComponents;
  location: { lat: number; lng: number } | null;
  placeId: string | null;
  rawPlace: google.maps.places.PlaceResult;
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  onSelect: (place: NormalizedPlace) => void;
  placeholder?: string;
  country?: string | string[];
  className?: string;
}

function parseAddressComponents(
  components: google.maps.GeocoderAddressComponent[] = []
): AddressComponents {
  const map: Record<string, string> = {};
  components.forEach((c) => {
    c.types.forEach((t) => {
      map[t] = c.long_name;
    });
  });
  return {
    street_number: map.street_number || "",
    route: map.route || "",
    locality: map.locality || map.sublocality || map.postal_town || "",
    administrative_area_level_1: map.administrative_area_level_1 || "",
    country: map.country || "",
    postal_code: map.postal_code || "",
  };
}

export default function AddressAutocomplete({
  value,
  onChange,
  onSelect,
  placeholder = "Enter site address",
  country,
  className = "",
}: AddressAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  useEffect(() => {
    if (!window.google || !window.google.maps || !window.google.maps.places) {
      console.error("Google Maps script not loaded");
      return;
    }

    if (!inputRef.current) return;

    const options: google.maps.places.AutocompleteOptions = {
      types: ["address"],
    };

    if (country) {
      if (Array.isArray(country)) options.componentRestrictions = { country };
      else options.componentRestrictions = { country };
    }

    autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, options);

    autocompleteRef.current.addListener("place_changed", () => {
      const place = autocompleteRef.current!.getPlace();
      if (!place || !place.address_components) {
        console.warn("No valid place selected", place);
        return;
      }
    
      const components = parseAddressComponents(place.address_components);
      const location =
        place.geometry?.location != null
          ? { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() }
          : null;
    
      const normalized: NormalizedPlace = {
        formattedAddress: place.formatted_address || inputRef.current?.value || "",
        components,
        location,
        placeId: place.place_id || null,
        rawPlace: place,
      };
    
      onSelect(normalized);
    });    

    return () => {
      // Optionally cleanup listeners if needed
    };
  }, [country, onSelect]);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`form-control ${className}`}
    />
  );
}
