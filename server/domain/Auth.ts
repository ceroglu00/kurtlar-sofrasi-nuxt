import {GetUserByUsername, RegisterUser} from "#server/domain/dbUser.ts";

async function Login(username, password) {
    // Kullanıcı var mı yok mu?
    var user = await GetUserByUsername(username);
    console.log("user", user);
    if (user && user.length > 0 && user[0].password == password) {
        // KULLANICI MEVCUT
        return true;
    } else {
        // GİRİŞ BAŞARISIZ
        return false;
    }
}

async function Register(username, password) {
    // Kullanıcı var mı yok mu?
    var user = await RegisterUser(username,password);
    console.log("user", user);
    if (user) {
        // kayıt oldu
        return true;
    } else {
        // kayıt başarısız
        return false;
    }
}

export {
    Login,
    Register
}