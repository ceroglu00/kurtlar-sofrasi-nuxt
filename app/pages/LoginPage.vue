<template>

  <v-container>
    <v-text-field v-model="userInfo.id" placeholder="Kullanıcı ID"></v-text-field>
    <v-text-field v-model="userInfo.password" placeholder="Şifre" type="password"></v-text-field>

    <v-btn @click="Login" :loading="isLoading" block class="bg-green">Login</v-btn>
    <v-btn @click="Register" :loading="isLoading" block class="bg-orange">Register</v-btn>

<!--    <v-btn @click="snackbar=true">snack</v-btn>-->

  </v-container>

  <Notification :show="snackbar" mesaj="Merhaba Dünya" @close="snackbar=false"></Notification>


</template>

<script setup lang="ts">
import axios from 'axios';
import Notification from "~/components/Notification.vue";

var isLoading = ref(false);
var router = useRouter();
var userId = ref();

var snackbar = ref(false);

const userStore = useUserStore();

const userInfo = ref({
  id: '',
  password: '',
})


async function Login() {
  isLoading.value = true;


  var result = userStore.Login(userInfo.value.id, userInfo.value.password);

  if (result==true){
    // Giriş Başarılı
    router.push("/");
  }

  isLoading.value = false;


}

async function Register() {
  isLoading.value = true;


  var result = userStore.Register(userInfo.value.id, userInfo.value.password);

  if (result==true){
    // Register Başarılı
    router.push("/");
  }

  isLoading.value = false;


}


function Sleep(ms) {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Uyku Süresi: ${ms}`)
    }, ms);
    return `ÇALIŞMIYOR BU`;
  })
}


</script>

<style scoped>

</style>