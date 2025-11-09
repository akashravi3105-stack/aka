import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

declare global {
  interface Window {
    initMap: () => void;
    google: any;
  }
}

interface Position {
  lat: number;
  lng: number;
}

export const Map = () => {
  const [userPosition, setUserPosition] = useState<Position | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markers = useRef<any[]>([]);
  const navigate = useNavigate();

  // Clean up markers
  const clearMarkers = useCallback(() => {
    markers.current.forEach(marker => marker.setMap(null));
    markers.current = [];
  }, []);

  // Initialize Google Map
  const initMap = useCallback(() => {
    if (!window.google || !mapRef.current) return;

    // Default map center (Bangalore)
    const defaultPos: Position = { lat: 12.9716, lng: 77.5946 };

    // Create map
    mapInstance.current = new window.google.maps.Map(mapRef.current, {
      zoom: 14,
      center: userPosition || defaultPos,
    });

    // Add user marker if position is available
    if (userPosition) {
      new window.google.maps.Marker({
        position: userPosition,
        map: mapInstance.current,
        title: "You are here!",
      });
      
      // Search for nearby restaurants
      searchNearbyRestaurants(userPosition);
    }
  }, [userPosition]);

  // Search for nearby restaurants
  const searchNearbyRestaurants = useCallback((location: Position) => {
    if (!mapInstance.current || !window.google) return;
    
    clearMarkers();
    
    const service = new window.google.maps.places.PlacesService(mapInstance.current);
    service.nearbySearch({
      location: location,
      radius: 2000, // meters
      type: ['restaurant']
    }, (results: any[], status: string) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        results.forEach(place => {
          const marker = new window.google.maps.Marker({
            position: place.geometry.location,
            map: mapInstance.current,
            title: place.name,
          });
          
          markers.current.push(marker);
          
          // Add info window
          const infoWindow = new window.google.maps.InfoWindow({
            content: `<div><h3 class="font-bold">${place.name}</h3><p>${place.vicinity || ''}</p></div>`
          });
          
          marker.addListener("click", () => {
            infoWindow.open(mapInstance.current, marker);
          });
        });
      }
    });
  }, [clearMarkers]);

  // Get user location
  const getUserLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setMapError("Geolocation not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userPos: Position = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserPosition(userPos);
      },
      () => {
        setMapError("Location access denied. Showing default location.");
      }
    );
  }, []);

  // Load Google Maps script
  const loadGoogleMaps = useCallback(() => {
    if (window.google && window.google.maps) {
      initMap();
      return;
    }

    // Check if script is already loading
    if (document.querySelector('#google-maps-script')) {
      return;
    }

    // Use API key from environment variable
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY';
    
    const script = document.createElement('script');
    script.id = 'google-maps-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      setMapError("Failed to load Google Maps. Please check your API key.");
    };
    
    window.initMap = initMap;
    document.head.appendChild(script);
  }, [initMap]);

  useEffect(() => {
    getUserLocation();
  }, [getUserLocation]);

  useEffect(() => {
    if (userPosition || mapError) {
      loadGoogleMaps();
    }
  }, [userPosition, mapError, loadGoogleMaps]);

  const handleBackToHome = () => {
    navigate("/");
  };

  if (mapError) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-xl font-semibold text-red-500">Map Error</div>
          <div className="text-muted-foreground mt-2">{mapError}</div>
          <Button onClick={handleBackToHome} variant="outline" className="mt-4">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  if (!userPosition && !mapError) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="text-xl font-semibold">Detecting your location...</div>
          <div className="text-muted-foreground mt-2">Please allow location access to find nearby food shops</div>
          <Button onClick={handleBackToHome} variant="outline" className="mt-4">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen relative">
      <div className="absolute top-4 left-4 z-10">
        <Button onClick={handleBackToHome} variant="outline">
          Back to Home
        </Button>
      </div>
      
      <div 
        id="map" 
        ref={mapRef}
        style={{ height: "100%", width: "100%" }}
      />
    </div>
  );
};