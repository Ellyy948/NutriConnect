<template>
    <div class="container mt-5">
        <h2 class="mb-4">Search Results for "{{ route.query.q }}"</h2>

        <div v-if="results.length">
            <ul class="list-group">
                <li v-for="(item, index) in results" :key="index" class="list-group-item">
                    <strong>{{ item.title }}</strong> — {{ item.type }}
                </li>
            </ul>
        </div>
        <div v-else>
            <p>No results found.</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const route = useRoute();
const results = ref([]);

const db = getFirestore();

// dummy data — replace with your real collections later (e.g. Firestore queries)
// const data = [
//     { title: 'Healthy Breakfast Smoothie', type: 'Recipe' },
//     { title: 'Monash Wellness Workshop', type: 'Event' },
//     { title: 'Low-Carb Dinner Ideas', type: 'Recipe' },
// ];

// const performSearch = () => {
//     const query = route.query.q?.toString().toLowerCase() || '';
//     results.value = data.filter(item =>
//         item.title.toLowerCase().includes(query)
//     );
// };

const performSearch = async () => {
    const query = (route.query.q?.toString().toLowerCase() || '').trim();
    const resultsArr: any[] = [];

    try {
        // Search recipes
        const recipesSnapshot = await getDocs(collection(db, 'Recipes'));
        recipesSnapshot.forEach((doc) => {
            const data = doc.data();
            const name = data?.name?.toString().toLowerCase() || '';
            if (name.includes(query)) {
                resultsArr.push({
                    title: data.name || 'Untitled Recipe',
                    type: 'Recipe',
                    id: doc.id,
                });
            }
        });

        // Search events
        const eventsSnapshot = await getDocs(collection(db, 'Events'));
        eventsSnapshot.forEach((doc) => {
            const data = doc.data();
            const title = data?.title?.toString().toLowerCase() || '';
            if (title.includes(query)) {
                resultsArr.push({
                    title: data.title || 'Untitled Event',
                    type: 'Event',
                    id: doc.id,
                });
            }
        });

        results.value = resultsArr;
    } catch (error) {
        console.error('Search error:', error);
        results.value = [];
    }
};

onMounted(performSearch);
watch(() => route.query.q, performSearch);
</script>
