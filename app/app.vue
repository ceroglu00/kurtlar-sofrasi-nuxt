<template>
  <v-app>
    <v-main>
      <Header></Header>
      <nuxt-page />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>

const userStore = useUserStore();


onBeforeMount(()=>{
  AutoLogin();
})



function AutoLogin(){
  userStore.Login();
}

</script>
