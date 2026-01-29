<template>
  <div class="mx-auto max-w-screen-md px-4 py-16">
    <a-result
      status="info"
      title="配送设置"
      sub-title="该模块正在建设中：自动确认收货时长、工资规则（按桶/按金额）、第三方配送点开关等。"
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
  title: '配送设置',
  description: '自动确认收货时长、工资规则、第三方配送点开关（建设中）。',
  path: '/delivery/settings'
})
</script>

