<template>
  <div class="mx-auto max-w-screen-md px-4 py-16">
    <a-result
      status="info"
      title="接单台"
      sub-title="该模块正在建设中：可接订单列表、超时标签、按日期筛选与接单操作。"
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
  title: '接单台',
  description: '可接订单列表、超时标签、按日期筛选与接单操作（建设中）。',
  path: '/delivery/board'
})
</script>

