import {GetUserByUsername} from "#server/domain/dbUser.ts";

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


export {
    Login,
}