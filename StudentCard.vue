<template>
  <div class="card">
    <div class="info">
      <p>{{ student.name }}</p>
      <p>{{ student.age }} years old</p>
    </div>
    <button class="remove-btn" @click="$emit('remove')">✖</button>
  </div>
</template>

<script setup>
defineProps({
  student: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  padding: 14px 20px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: transform 0.2s;
  margin-bottom: 10px;
}
.card:hover {
  transform: scale(1.02);
}

.info p {
  margin: 0;
}

.remove-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 20px;
  cursor: pointer;
  transition: color 0.2s;
}
.remove-btn:hover {
  color: #b91c1c;
}
</style>
