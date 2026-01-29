<template>
  <div class="mx-auto max-w-screen-md px-4 py-16">
    <a-result status="info" title="配送范围（地图划区）" sub-title="该模块正在建设中：配送点范围绘制/编辑/保存与地址落点校验。">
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
  title: '配送范围（地图划区）',
  description: '配送点范围绘制/编辑/保存与地址落点校验（建设中）。',
  path: '/delivery/areas'
})
</script>

