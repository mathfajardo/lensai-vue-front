<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'
import LoadingBar from './components/LoadingBar.vue'
</script>

<template>
  <LoadingBar />
  <RouterView />
  <ConfirmDialog />
  <ToastContainer />
</template>
