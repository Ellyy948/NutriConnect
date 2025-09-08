<template>
    <div class="container">
        <header class="d-flex justify-content-center py-3">
            <ul class="nav nav-pills">
                <li class="nav-item">
                    <router-link to="/" class="nav-link" active-class="active" aria-current="page"
                    >Home</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/about" class="nav-link" active-class="active">About Us</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/login" class="nav-link" active-class="active">Login</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/register" class="nav-link" active-class="active">Registration</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/fireregister" class="nav-link" active-class="active">Firebase Registration</router-link>
                </li>
                <li class="nav-item">
                    <router-link to="/firelogin" class="nav-link" active-class="active">Firebase Login</router-link>
                </li>
            </ul>
        </header>
    </div>
</template>

<style scoped>

</style>