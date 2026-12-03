<template>
  <v-snackbar
      :model-value="show"
      :timeout="2000"
      @update:model-value="$emit('close')"
  >
    {{ mesaj }}

    <template #actions>
      <v-btn
          color="pink"
          variant="text"
          @click="$emit('close')"
      >
        Close
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">

const emit = defineEmits(['close'])


const props = defineProps({
  mesaj: {
    required: true,
  },
  show: {
    required: true,
    default: false,
  }
})


</script>

<style scoped>

</style>