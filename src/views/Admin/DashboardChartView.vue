<!-- src/views/Admin/DashboardChartView.vue -->
<template>
    <div class="bg-white p-4 rounded shadow-sm">
        <h1 class="h4 mb-4 fw-bold">Dashboard Overview</h1>
        <div class="chart-container" style="position: relative; height:60vh; width:100%">
            <canvas id="adminChart"></canvas>
        </div>
    </div>
</template>

<script setup>
import { onMounted } from "vue"
import Chart from "chart.js/auto"

onMounted(() => {
    const ctx = document.getElementById("adminChart")
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Users", "Events", "Reports"],
            datasets: [
                {
                    label: "Activity Summary",
                    data: [120, 80, 30],
                    backgroundColor: "rgba(54, 162, 235, 0.5)",
                    borderColor: "rgb(54, 162, 235)",
                    borderWidth: 1
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true },
            },
        },
    })
})
</script>
