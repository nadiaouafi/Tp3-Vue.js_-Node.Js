<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full relative">
      <button
        @click="$emit('fermer')"
        class="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
      >
        ✖
      </button>
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "Modal",
  emits: ["fermer"],
};
</script>
