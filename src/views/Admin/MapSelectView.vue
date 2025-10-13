<template>
    <div class="container mt-4">
        <h3 class="mb-3">Select Event Location</h3>

        <input type="text" v-model="searchQuery" class="form-control mb-2" placeholder="Search for a place..."
            @input="debouncedSearch" />
        <ul v-if="suggestions.length" class="suggestions-list">
            <li v-for="(s, i) in suggestions" :key="i" @click="selectPlace(s)">
                {{ s.place_name }}
            </li>
        </ul>

        <div id="map" ref="mapContainer" class="map"></div>

        <div class="mt-3">
            <h6>Selected Location:</h6>
            <p v-if="selected.place_name">
                {{ selected.place_name }} <br />
                <strong>Street:</strong> {{ selected.street }} <br />
                <strong>Suburb:</strong> {{ selected.suburb }} <br />
                <strong>Postcode:</strong> {{ selected.postcode }} <br />
                <strong>Country:</strong> {{ selected.country }} <br />
                <strong>Lat:</strong> {{ selected.lat }} |
                <strong>Lng:</strong> {{ selected.lng }}
            </p>
        </div>

        <div class="mt-3 d-flex gap-2">
            <button class="btn btn-secondary" @click="router.back()">Cancel</button>
            <button class="btn btn-success" @click="confirmSelection" :disabled="!selected.lat">
                ✅ Confirm Location
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
const router = useRouter();
const route = useRoute();

const mapContainer = ref(null);
let map = null;
let marker = null;
const searchQuery = ref("");
const suggestions = ref([]);
const selected = ref({
    place_name: "",
    street: "",
    suburb: "",
    postcode: "",
    country: "",
    lat: "",
    lng: "",
});

// Debounce search
let timer = null;
const debouncedSearch = () => {
    clearTimeout(timer);
    timer = setTimeout(searchPlaces, 300);
};

// Forward geocoding
async function searchPlaces() {
    if (!searchQuery.value) return (suggestions.value = []);
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
        searchQuery.value
    )}.json?access_token=${mapboxgl.accessToken}&autocomplete=true&country=au&limit=5`;
    const res = await fetch(url);
    const data = await res.json();
    suggestions.value = data.features || [];
}

function selectPlace(place) {
    const coords = place.center;
    setMarker(coords);
    parsePlaceData(place);
    map.flyTo({ center: coords, zoom: 15 });
    suggestions.value = [];
    searchQuery.value = "";
}

// Handle map clicks (reverse geocode)
async function handleMapClick(e) {
    const lng = e.lngLat.lng;
    const lat = e.lngLat.lat;
    setMarker([lng, lat]);
    await reverseGeocode(lng, lat);
}

function setMarker(coords) {
    if (marker) marker.remove();
    marker = new mapboxgl.Marker({ color: "red" }).setLngLat(coords).addTo(map);
}

async function reverseGeocode(lng, lat) {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${mapboxgl.accessToken}&limit=1`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.features?.[0]) parsePlaceData(data.features[0]);
}

function parsePlaceData(place) {
    const context = place.context || [];
    const street = place.text || "";
    const suburb = context.find((c) => c.id.includes("locality"))?.text || "";
    const postcode = context.find((c) => c.id.includes("postcode"))?.text || "";
    const country = context.find((c) => c.id.includes("country"))?.text || "";
    selected.value = {
        place_name: place.place_name,
        street,
        suburb,
        postcode,
        country,
        lat: place.center[1].toFixed(6),
        lng: place.center[0].toFixed(6),
    };
}

onMounted(() => {
    const initCenter =
        route.query.lat && route.query.lng
            ? [parseFloat(route.query.lng), parseFloat(route.query.lat)]
            : [144.9631, -37.8136];

    map = new mapboxgl.Map({
        container: mapContainer.value,
        style: "mapbox://styles/mapbox/streets-v12",
        center: initCenter,
        zoom: 12,
    });
    map.on("click", handleMapClick);
});

function confirmSelection() {
    // Save selection in sessionStorage
    sessionStorage.setItem("selectedLocation", JSON.stringify(selected.value));
    router.push({ name: "AddEvent" });
}
</script>

<style scoped>
.map {
    width: 100%;
    height: 400px;
    border-radius: 8px;
    border: 1px solid #ccc;
}

.suggestions-list {
    background: #fff;
    border: 1px solid #ccc;
    list-style: none;
    margin-bottom: 8px;
    padding: 0;
    max-height: 150px;
    overflow-y: auto;
}

.suggestions-list li {
    padding: 6px 10px;
    cursor: pointer;
}

.suggestions-list li:hover {
    background: #eee;
}
</style>
