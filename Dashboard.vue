<template>
  <div class="app">
    <h1>🎓 Student Dashboard</h1>

    <button class="add-btn" @click="toggleForm">
      {{ showForm ? 'Cancel' : 'Add Student' }}
    </button>

    <AddStudentForm v-if="showForm" @add-student="addStudent" />

    <div class="filters">
      <button @click="goTo('All')">All</button>
      <button @click="goTo('Under21')">Under 21</button>
      <button @click="goTo('Over21')">Over 21</button>
    </div>

    <StudentList :students="filteredStudents" @remove-student="removeStudent" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AddStudentForm from '../components/AddStudentForm.vue'
import StudentList from '../components/StudentList.vue'

defineProps({
  filter: { type: String, default: 'all' }
})

const students = ref([
  { id: 1, name: 'Alice', age: 21 },
  { id: 2, name: 'Michael', age: 22 },
  { id: 3, name: 'Bob', age: 19 },
])

const showForm = ref(false)
const toggleForm = () => showForm.value = !showForm.value

const addStudent = (student) => {
  students.value.push({ id: Date.now(), ...student })
  showForm.value = false
}

const removeStudent = (id) => {
  students.value = students.value.filter(s => s.id !== id)
}

const filteredStudents = computed(() => {
  if (filter === 'under21') return students.value.filter(s => s.age < 21)
  if (filter === 'over21') return students.value.filter(s => s.age >= 21)
  return students.value
})

const router = useRouter()
const goTo = (routeName) => router.push({ name: routeName })
</script>

<style scoped>
.app {
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background: #f9f9fb;
  border-radius: 12px;
  text-align: center;
}

.add-btn {
  padding: 10px 16px;
  margin-bottom: 20px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.filters {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 20px 0;
}

.filters button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: #10b981;
  color: white;
}

.filters button:hover {
  background: #059669;
}
</style>
