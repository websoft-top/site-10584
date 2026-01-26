<template>
  <div class="space-y-4">
    <a-page-header title="优惠券" sub-title="可用优惠与使用记录" />

    <a-card :bordered="false" class="card">
      <a-empty description="待接入：优惠券列表" />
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

