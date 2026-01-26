<template>
  <div class="space-y-4">
    <a-page-header title="已购产品" sub-title="订阅与授权信息" />

    <a-card :bordered="false" class="card">
      <a-empty description="待接入：已购产品列表" />
    </a-card>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'console' })
</script>

<style scoped>
.card {
  border-radius: 12px;
}
</style>

