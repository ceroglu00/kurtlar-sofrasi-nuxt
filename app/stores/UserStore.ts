// Utilities
import {defineStore} from 'pinia'
import axios from "axios";

axios.defaults.baseURL = "http://localhost:3000/api";

export const useUserStore = defineStore('userStore', {
    state: () => ({
        username: '',
        isLoggedIn: false,
    }),
    actions: {
        async Login(username, password) {
            // Login işlemi yapılacak


            console.log("Login işlemi başlatılyor");

            var result = await axios.get(`/users/login?username=${username}&password=${password}`)


            if (result.data.result == true) {
                //Login başarılı
                this.username = 'admin'
                this.isLoggedIn = true;
                localStorage.setItem('c-username', this.username);
                localStorage.setItem('c-isLoggedIn', this.isLoggedIn);

                return true


            } else {
                //Login başarısız
                this.Logout();

                return false;
            }
        },
        Logout() {
            this.isLoggedIn = false;
            this.username = '';

            localStorage.setItem('c-username', '');
            localStorage.setItem('c-isLoggedIn', false);
        },
        AutoLogin() {
            var username = localStorage.getItem("c-username");
            this.Login(username, hash)

            // qkwhdqwuduqwyd8qwdjopqwkdqwıd0qw


            // api.cagri.com/login?token=qkwhdqwuduqwyd8qwdjopqwkdqwıd0qw&crsf='dqwdqwdqwdqw'

            // OBFUSCATE
        },
        async Register(username,password){
            console.log("Register işlemi başlatılyor");

            var result = await axios.get(`/users/register?username=${username}&password=${password}`)

        }
    }
})
