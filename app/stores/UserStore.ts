// Utilities
import {defineStore} from 'pinia'

export const useUserStore = defineStore('userStore', {
    state: () => ({
        username: '',
        isLoggedIn: false,
    }),
    actions: {
        Login(id, password) {
            // Login işlemi yapılacak


            console.log("Login işlemi başlatılyor");

            if (id == 'admin' && password == 123) {
                //Login başarılı
                this.username = 'admin'
                this.isLoggedIn = true;
                localStorage.setItem('c-username', this.username);
                localStorage.setItem('c-isLoggedIn', this.isLoggedIn);

                return true;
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
        AutoLogin(){
            var username = localStorage.getItem("c-username");
            this.Login(username,hash)

            // qkwhdqwuduqwyd8qwdjopqwkdqwıd0qw


            // api.cagri.com/login?token=qkwhdqwuduqwyd8qwdjopqwkdqwıd0qw&crsf='dqwdqwdqwdqw'

            // OBFUSCATE
        }
    }
})
