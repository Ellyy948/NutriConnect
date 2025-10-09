<template>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 offset-md-2 text-center">
                <h1 class="text-center">Welcome to Admin Dashboard</h1>
                <p class="text-center">Admin can manage user information here.</p>
            </div>
        </div>

        <div>
            <!-- Global Search -->
            <div class="flex justify-end mb-3">
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" class="p-inputtext-sm" />
            </div>

            <DataTable v-model:filters="filters" :value="users" paginator :rows="10" filterDisplay="row" dataKey="id"
                :globalFilterFields="['id', 'firstName', 'lastName', 'email', 'state', 'postcode']"
                class="p-datatable-gridlines" responsiveLayout="scroll">

                <Column field="id" header="ID" class="col-id" sortable filter filterField="id">
                    <template #body="{ data }">{{ data.id }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()" placeholder="Search by ID" />
                    </template>
                </Column>

                <Column field="firstName" header="First Name" class="col-firstName" sortable filter
                    filterField="firstName">
                    <template #body="{ data }">{{ data.firstName }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()"
                            placeholder="Search by First Name" />
                    </template>
                </Column>

                <Column field="lastName" header="Last Name" class="col-lastName" sortable filter filterField="lastName">
                    <template #body="{ data }">{{ data.lastName }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()"
                            placeholder="Search by Last Name" />
                    </template>
                </Column>

                <Column field="email" header="Email" class="col-email" sortable filter filterField="email">
                    <template #body="{ data }">{{ data.email }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()"
                            placeholder="Search by Email" />
                    </template>
                </Column>

                <Column field="state" header="State" class="col-state" sortable filter filterField="state">
                    <template #body="{ data }">{{ data.state }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()"
                            placeholder="Search by State" />
                    </template>
                </Column>

                <Column field="postcode" header="Postcode" class="col-postcode" sortable filter filterField="postcode">
                    <template #body="{ data }">{{ data.postcode }}</template>
                    <template #filter="{ filterModel, filterCallback }">
                        <InputText v-model="filterModel.value" @input="filterCallback()"
                            placeholder="Search by Postcode" />
                    </template>
                </Column>

                <!-- Actions Column -->
                <Column header="Actions" style="min-width: 10rem">
                    <template #body="{ data }">
                        <Button icon="pi pi-pencil" class="p-button-sm p-mr-2" @click="editUser(data)" />
                        <Button icon="pi pi-trash" class="p-button-sm p-button-danger" @click="deleteUser(data)" />
                    </template>
                </Column>

                <Dialog v-model:visible="displayEditDialog" header="Edit User" :modal="true" :closable="true">
                    <div class="p-fluid">
                        <div class="p-field">
                            <label for="firstName">First Name</label>
                            <InputText id="firstName" v-model="editedFirstName" />
                        </div>
                        <div class="p-field">
                            <label for="lastName">Last Name</label>
                            <InputText id="lastName" v-model="editedLastName" />
                        </div>
                        <div class="p-field">
                            <label for="email">Email</label>
                            <InputText id="email" v-model="editedEmail" />
                        </div>
                    </div>

                    <template #footer>
                        <Button label="Cancel" icon="pi pi-times" class="p-button-text"
                            @click="displayEditDialog = false" />
                        <Button label="Save" icon="pi pi-check" class="p-button-text" @click="saveUserEdits" />
                    </template>
                </Dialog>
            </DataTable>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/init.js'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import users_mock_data from '@/assets/mock_data/users_mock_data.json'
import InputText from 'primevue/inputtext';
import Dialog from 'primevue/dialog';

const users = ref([])

// Filters for row-based filtering + global filter
const filters = ref({
    global: { value: null, matchMode: 'contains' },
    id: { value: null, matchMode: 'contains' },
    firstName: { value: null, matchMode: 'contains' },
    lastName: { value: null, matchMode: 'contains' },
    email: { value: null, matchMode: 'contains' },
    state: { value: null, matchMode: 'contains' },
    postcode: { value: null, matchMode: 'contains' }
});

// Fetch Firestore users and combine with mock users
const fetchUsers = async () => {
    try {
        const usersSnap = await getDocs(collection(db, 'users'));
        const usersFirestore = usersSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        users.value = [...users_mock_data, ...usersFirestore]; // Combine mock + Firestore
    } catch (err) {
        console.error('Error fetching users:', err);
    }
};

onMounted(fetchUsers);

// Delete user from Firestore
const deleteUser = async (user) => {
    if (!user.id) {
        alert("Cannot delete mock user");
        return;
    }
    if (confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
        try {
            await deleteDoc(doc(db, 'users', user.id));
            users.value = users.value.filter(u => u.id !== user.id);
        } catch (err) {
            console.error('Error deleting user:', err);
        }
    }
};

const displayEditDialog = ref(false);
const editingUser = ref(null);
const editedFirstName = ref('');
const editedLastName = ref('');
const editedEmail = ref('');

const editUser = (user) => {
    if (!user.id) {
        alert("Cannot edit mock user");
        return;
    }
    editingUser.value = user;
    editedFirstName.value = user.firstName;
    editedLastName.value = user.lastName;
    editedEmail.value = user.email;
    displayEditDialog.value = true; // open dialog
};

const saveUserEdits = async () => {
    if (!editingUser.value?.id) return;

    try {
        const userRef = doc(db, 'users', editingUser.value.id);
        await updateDoc(userRef, {
            firstName: editedFirstName.value,
            lastName: editedLastName.value,
            email: editedEmail.value
        });

        // Update local users array
        editingUser.value.firstName = editedFirstName.value;
        editingUser.value.lastName = editedLastName.value;
        editingUser.value.email = editedEmail.value;

        displayEditDialog.value = false; // close dialog
        editingUser.value = null;
    } catch (err) {
        console.error('Error updating user:', err);
    }
};

// Edit user info
// const editUser = async (user) => {
//     if (!user.id) {
//         alert("Cannot edit mock user");
//         return;
//     }
//     // Example: open a prompt to edit first name
//     const newFirstName = prompt("Edit First Name:", user.firstName);
//     if (newFirstName !== null) {
//         try {
//             const userRef = doc(db, 'users', user.id);
//             await updateDoc(userRef, { firstName: newFirstName });
//             user.firstName = newFirstName; // update local table
//         } catch (err) {
//             console.error('Error updating user:', err);
//         }
//     }
// };

const clearUsers = () => {
    localStorage.removeItem("userInformation")
    users.value = []
    alert('All users have been cleared!')
}
</script>
