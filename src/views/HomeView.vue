<script setup>
import { ref, onMounted } from 'vue'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'

const users = ref([])

onMounted(() => {
  const storedUsers = JSON.parse(localStorage.getItem("userInformation")) || []
  users.value = storedUsers
})
const clearUsers = () => {
  localStorage.removeItem("userInformation")
  users.value = []
  alert('All users have been cleared!')
}
</script>

<template>
    <h1>Welcome to NutriConnect</h1>

        <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 offset-md-2">
                <h2>Registered Users</h2>
                <div v-if="users.length > 0">
                    <DataTable :value="users" class="p-datatable-gridlines">
                        <Column field="firstName" header="First Name"></Column>
                        <Column field="lastName" header="Last Name"></Column>
                        <Column field="email" header="Email"></Column>
                        <Column field="state" header="State"></Column>
                        <Column field="postcode" header="Postcode"></Column>
                    </DataTable>
                </div>
                <div v-else>
                    <p>No users registered yet.</p>
                </div>
                <p></p>
                <div class="text-right">
                  <button class="btn btn-primary me-2" @click="clearUsers">Clear all Users</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
h1 {
  text-align: center;
  margin-top: 2rem;
  color: #333;
}
</style>