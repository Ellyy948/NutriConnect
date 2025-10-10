<template>
    <div>
        <h2>Admin Dashboard</h2>
        <canvas id="myChart"></canvas>
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Chart from 'chart.js/auto'

onMounted(() => {
    const ctx = document.getElementById('myChart')
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            datasets: [{
                label: 'Weekly Visits',
                data: [15339, 21345, 18483, 24003, 23489, 24092, 12034],
                borderColor: '#007bff',
                backgroundColor: 'transparent',
                borderWidth: 3,
                pointBackgroundColor: '#007bff'
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: false } }
        }
    })
})
</script>
