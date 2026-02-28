<script setup lang="ts"></script>

<template>
  <div style="display: flex; flex-direction: column; gap: 1rem">
    <div class="flex flex-col gap-1">
      <h3>Code</h3>

      <slot name="code" />
    </div>
  </div>
</template>
