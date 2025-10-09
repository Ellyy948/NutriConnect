<template>
    <div class="map-wrapper">
        <div id="map" ref="mapContainer" class="map"></div>

        <div class="controls">
            <!-- Mode switch -->
            <button @click="toggleMode">
                {{ mode === 'search' ? 'Switch to Navigation Mode' : 'Switch to Place Search Mode' }}
            </button>

            <!-- Place Search Mode -->
            <div v-if="mode === 'search'" class="search-box">
                <input v-model="poiQuery" type="text" placeholder="Search places..." @input="searchPOI" />
                <ul v-if="poiSuggestions.length" class="suggestions-list">
                    <li v-for="(item, index) in poiSuggestions" :key="index" @click="selectPOI(item)">
                        {{ item.place_name }}
                    </li>
                </ul>
                <button @click="clearPOI">Clear Places</button>
                <p>Input the Road and Country to search.</p>
            </div>

            <!-- Navigation Mode -->
            <div v-else class="navigation-box">
                <div class="search-box">
                    <input v-model="startQuery" type="text" placeholder="Start location..."
                        @input="searchStartPlaces" />
                    <ul v-if="startSuggestions.length" class="suggestions-list">
                        <li v-for="(item, index) in startSuggestions" :key="index" @click="selectStartPlace(item)">
                            {{ item.place_name }}
                        </li>
                    </ul>
                </div>

                <div class="search-box">
                    <input v-model="endQuery" type="text" placeholder="Destination..." @input="searchEndPlaces" />
                    <ul v-if="endSuggestions.length" class="suggestions-list">
                        <li v-for="(item, index) in endSuggestions" :key="index" @click="selectEndPlace(item)">
                            {{ item.place_name }}
                        </li>
                    </ul>
                </div>

                <button @click="drawRoute" :disabled="!startCoords || !endCoords">Show Route</button>
                <button @click="clearRoute">Clear Route</button>
                <p>Click on the map to select Start (green) and End (red) points.</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import mapboxgl from 'mapbox-gl'
import axios from 'axios'

const mapContainer = ref(null)
let map = null
let routeLayerId = 'routeLayer'
let startMarker = null
let endMarker = null
let poiMarkers = []

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const mode = ref('search')

// Place Search
const poiQuery = ref('')
const poiSuggestions = ref([])

// Navigation
const startQuery = ref('')
const endQuery = ref('')
const startSuggestions = ref([])
const endSuggestions = ref([])
const startCoords = ref(null)
const endCoords = ref(null)

// Initialize map
onMounted(() => {
    map = new mapboxgl.Map({
        container: mapContainer.value,
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [144.9631, -37.8136],
        zoom: 12
    })

    map.on('click', (e) => {
        const coords = [e.lngLat.lng, e.lngLat.lat]

        if (mode.value === 'search') {
            const popup = new mapboxgl.Popup({ offset: 25 }).setText(`Lat: ${coords[1].toFixed(5)}, Lng: ${coords[0].toFixed(5)}`)
            // Add POI marker
            const marker = new mapboxgl.Marker({ color: 'blue' })
                .setLngLat(coords)
                .setPopup(popup)
                .addTo(map)
            popup.addTo(map) //open pop up
            poiMarkers.push(marker)
            map.flyTo({ center: coords, zoom: 15 })
        } else {
            // Navigation mode: set start/end points sequentially
            if (!startCoords.value) {
                startCoords.value = coords
                startQuery.value = `Lat: ${coords[1].toFixed(5)}, Lng: ${coords[0].toFixed(5)}`
                if (startMarker) startMarker.remove()
                startMarker = new mapboxgl.Marker({ color: 'green' }).setLngLat(coords).addTo(map)
                const popup = new mapboxgl.Popup({ offset: 25 }).setText('Start Point')
                startMarker.setPopup(popup)
                popup.addTo(map) //open pop up
                map.flyTo({ center: coords, zoom: 15 })
            } else if (!endCoords.value) {
                endCoords.value = coords
                endQuery.value = `Lat: ${coords[1].toFixed(5)}, Lng: ${coords[0].toFixed(5)}`
                if (endMarker) endMarker.remove()
                endMarker = new mapboxgl.Marker({ color: 'red' }).setLngLat(coords).addTo(map)
                const popup = new mapboxgl.Popup({ offset: 25 }).setText('End Point')
                endMarker.setPopup(popup)
                popup.addTo(map) //open pop up
                map.flyTo({ center: coords, zoom: 15 })
            } else {
                // Reset start if both set
                startCoords.value = coords
                endCoords.value = null
                startQuery.value = `Lat: ${coords[1].toFixed(5)}, Lng: ${coords[0].toFixed(5)}`
                endQuery.value = ''
                if (startMarker) startMarker.remove()
                if (endMarker) endMarker.remove()
                startMarker = new mapboxgl.Marker({ color: 'green' }).setLngLat(coords).addTo(map)
                const popup = new mapboxgl.Popup({ offset: 25 }).setText('Start Point')
                startMarker.setPopup(popup)
                endMarker = null

                if (map.getLayer(routeLayerId)) {
                    map.removeLayer(routeLayerId)
                    map.removeSource(routeLayerId)
                }
            }
        }
    })
})

// Search helper
const searchPlaces = async (query) => {
    if (!query) return []
    try {
        const res = await axios.get(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json`,
            {
                params: {
                    access_token: mapboxgl.accessToken,
                    autocomplete: true,
                    limit: 5,
                    country: 'au',
                    proximity: '144.9631,-37.8136'
                }
            }
        )
        return res.data.features
    } catch (err) {
        console.error('Search error:', err)
        return []
    }
}

const getPlaceNameFromCoords = async (lng, lat) => {
    try {
        const res = await axios.get(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json`,
            {
                params: {
                    access_token: mapboxgl.accessToken,
                    limit: 1,
                    country: 'au'
                }
            }
        )
        // Return the place_name of the most relevant feature
        return res.data.features[0]?.place_name || `Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`
    } catch (err) {
        console.error('Reverse geocode error:', err)
        return `Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`
    }
}

// Place Search Functions
const searchPOI = async () => {
    poiSuggestions.value = await searchPlaces(poiQuery.value)
}

const selectPOI = (place) => {
    const popup = new mapboxgl.Popup({ offset: 25 }).setText(place.place_name)

    const marker = new mapboxgl.Marker({ color: 'blue' }).setLngLat(place.center).setPopup(popup).addTo(map)
    poiMarkers.push(marker)
    popup.addTo(map) //open pop up
    map.flyTo({ center: place.center, zoom: 15 })
    poiQuery.value = ''
    poiSuggestions.value = []
}

const clearPOI = () => {
    poiMarkers.forEach((m) => m.remove())
    poiMarkers = []
}

// Navigation Functions
const searchStartPlaces = async () => {
    startSuggestions.value = await searchPlaces(startQuery.value)
}

const searchEndPlaces = async () => {
    endSuggestions.value = await searchPlaces(endQuery.value)
}

const selectStartPlace = (place) => {
    startQuery.value = place.place_name
    startCoords.value = place.center
    startSuggestions.value = []
    if (startMarker) startMarker.remove()
    startMarker = new mapboxgl.Marker({ color: 'green' }).setLngLat(place.center).addTo(map)
    map.flyTo({ center: place.center, zoom: 15 })
}

const selectEndPlace = (place) => {
    endQuery.value = place.place_name
    endCoords.value = place.center
    endSuggestions.value = []
    if (endMarker) endMarker.remove()
    endMarker = new mapboxgl.Marker({ color: 'red' }).setLngLat(place.center).addTo(map)
    map.flyTo({ center: place.center, zoom: 15 })
}

const drawRoute = async () => {
    if (!startCoords.value || !endCoords.value) return
    try {
        const res = await axios.get(
            `https://api.mapbox.com/directions/v5/mapbox/driving/${startCoords.value[0]},${startCoords.value[1]};${endCoords.value[0]},${endCoords.value[1]}`,
            { params: { geometries: 'geojson', access_token: mapboxgl.accessToken } }
        )
        const route = res.data.routes[0].geometry

        if (map.getLayer(routeLayerId)) {
            map.removeLayer(routeLayerId)
            map.removeSource(routeLayerId)
        }

        map.addSource(routeLayerId, { type: 'geojson', data: { type: 'Feature', geometry: route } })
        map.addLayer({
            id: routeLayerId,
            type: 'line',
            source: routeLayerId,
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#ff0000', 'line-width': 4 }
        })

        const bounds = route.coordinates.reduce(
            (b, c) => b.extend(c),
            new mapboxgl.LngLatBounds(route.coordinates[0], route.coordinates[0])
        )
        map.fitBounds(bounds, { padding: 50 })
    } catch (err) {
        console.error('Error drawing route:', err)
    }
}

const clearRoute = () => {
    if (map.getLayer(routeLayerId)) { map.removeLayer(routeLayerId); map.removeSource(routeLayerId) }
    if (startMarker) { startMarker.remove(); startMarker = null }
    if (endMarker) { endMarker.remove(); endMarker = null }
    startQuery.value = ''
    endQuery.value = ''
    startCoords.value = null
    endCoords.value = null
}

// Toggle mode
const toggleMode = () => {
    // Remove markers
    if (startMarker) { startMarker.remove(); startMarker = null }
    if (endMarker) { endMarker.remove(); endMarker = null }
    poiMarkers.forEach(m => m.remove())
    poiMarkers = []

    // Remove route
    if (map.getLayer(routeLayerId)) { map.removeLayer(routeLayerId); map.removeSource(routeLayerId) }

    // Reset coordinates
    startCoords.value = null
    endCoords.value = null

    // Switch mode
    mode.value = mode.value === 'search' ? 'navigation' : 'search'
}
</script>

<style scoped>
.map-wrapper {
    position: relative;
    width: 100%;
    height: 600px;
}

.map {
    width: 100%;
    height: 100%;
}

.controls {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 10;
    background: rgba(255, 255, 255, 0.95);
    padding: 10px;
    border-radius: 5px;
}

.search-box {
    margin-bottom: 10px;
    position: relative;
}

.search-box input {
    width: 250px;
    padding: 5px 10px;
}

.suggestions-list {
    position: absolute;
    top: 30px;
    width: 250px;
    background: white;
    border: 1px solid #ccc;
    max-height: 150px;
    overflow-y: auto;
    z-index: 20;
    padding: 0;
    margin: 0;
    list-style: none;
}

.suggestions-list li {
    padding: 5px 10px;
    cursor: pointer;
}

.suggestions-list li:hover {
    background-color: #eee;
}

button {
    margin-top: 5px;
    padding: 5px 10px;
    cursor: pointer;
}
</style>
