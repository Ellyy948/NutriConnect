<template>
    <div class="container-fluid">
        <div class="row min-vh-100">
            <!-- Sidebar -->
            <nav class="col-md-3 col-lg-2 d-md-block bg-dark sidebar py-4">
                <div class="position-sticky">
                    <h2 class="text-light text-center mb-4">Admin Panel</h2>
                    <ul class="nav flex-column">
                        <li class="nav-item mb-2">
                            <router-link to="/admin" class="nav-link text-light">Dashboard</router-link>
                        </li>
                        <li class="nav-item mb-2">
                            <router-link to="/admin/users" class="nav-link text-light">Users</router-link>
                        </li>
                        <li class="nav-item mb-2">
                            <router-link to="/admin/events" class="nav-link text-light">Events</router-link>
                        </li>
                        <li class="nav-item mb-2">
                            <router-link to="/admin/reports" class="nav-link text-light">Reports</router-link>
                        </li>
                    </ul>
                </div>
            </nav>

            <!-- Main content -->
            <main class="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4 bg-light">
                <router-view />
            </main>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>
.sidebar {
    min-height: 100vh;
}

.nav-link.active,
.nav-link:hover {
    background-color: #495057;
    border-radius: 5px;
}
</style>
