<template>

  <v-container>
    <v-text-field placeholder="Kullanıcı ID"></v-text-field>
    <v-text-field placeholder="Şifre"></v-text-field>

    <v-btn @click="Login" :loading="isLoading" block class="bg-green">Login</v-btn>

    <v-btn @click="snackbar=true">snack</v-btn>

    <br>
    <br>
    <br>
    <v-text-field v-model="userId" placeholder="UserID"></v-text-field>
    <v-btn @click="Test" :loading="isLoading" block class="bg-orange">Kullanıcı Ara</v-btn>


  </v-container>

  <v-container>

    <v-img v-if="user.avatar" :src="user.avatar" height="150" width="150"></v-img>

    <p>name: {{ user.first_name }}</p>
    <p>email: {{ user.email }}</p>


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

// var user = ref({
//   name: null,
//   email: null,
//   avatar:null,
// });

var user = reactive({
  first_name: null,
  email: null,
  avatar: null
})

async function Login() {
  isLoading.value = true;

  // AĞIR İŞLEM
  await Sleep(2000);

  isLoading.value = false;

  router.push("/");

}


function Sleep(ms) {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(`Uyku Süresi: ${ms}`)
    }, ms);
    return `ÇALIŞMIYOR BU`;
  })
}


async function Test() {

  try {
    isLoading.value = true;
    var result = await axios.get(`https://reqres.in/api/users/${userId.value}`);
    isLoading.value = false;


    Object.assign(user, result.data.data);
  } catch (error) {
    console.log(error)
  }

  isLoading.value = false;

}


</script>

<style scoped>

</style>