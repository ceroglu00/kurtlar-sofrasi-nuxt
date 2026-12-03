<template>
  <v-snackbar
      v-model="snackbar"
  >
    {{ mesaj }}

    <template #actions>
      <v-btn
          color="pink"
          variant="text"
          @click="closeSelf=true"
      >
        Close
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">

var closeSelf = ref(false);

const snackbar = computed(() => {

  if (closeSelf.value == true) {
    return false;
  }
  if (props.show == true) {
    setTimeout(() => {
      closeSelf.value = true;
    }, 3000)
    return true;
  }
  return false;
});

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