<template>
  <div class="mx-auto max-w-screen-md px-4 py-16">
    <a-result
      status="info"
      title="人工派单"
      sub-title="该模块正在建设中：配送点管理员查看待派单订单、选择配送员并通知配送员端。"
    >
      <template #extra>
        <a-space>
          <a-button type="primary" @click="navigateTo('/delivery')">返回配送管理</a-button>
          <a-button @click="navigateTo('/')">返回首页</a-button>
        </a-space>
      </template>
    </a-result>
  </div>
</template>

<script setup lang="ts">
import { usePageSeo } from '@/composables/usePageSeo'

usePageSeo({
  title: '人工派单',
  description: '配送点管理员派单与通知配送员端（建设中）。',
  path: '/delivery/dispatch'
})
</script>

