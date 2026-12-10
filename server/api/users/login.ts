import {Login} from "#server/domain/Auth.ts";


export default defineEventHandler(async (event) => {

    // const body = await readBody(event)

    const query = getQuery(event);
    console.log(query);
    var loginResult = await Login(query.username, query.password);

    if (loginResult) {
        return "Giriş Başarılı"
    } else {
        return "Hatalı kullanıcı adı veya şifre"
    }


})