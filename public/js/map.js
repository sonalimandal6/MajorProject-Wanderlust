
     async function initMap() {

        // Temporary/random location
        const location = {
            lat: 28.2096,
            lng: 83.9856
        };

        // Load Google Maps
        const { Map } = await google.maps.importLibrary("maps");

        // Load marker
        const { AdvancedMarkerElement } =
            await google.maps.importLibrary("marker");

        // Create map
        const map = new Map(document.getElementById("map"), {
            center: location,
            zoom: 12,
            mapId: "DEMO_MAP_ID"
        });

        // Add marker
        new AdvancedMarkerElement({
            map: map,
            position: location
        });
    }
