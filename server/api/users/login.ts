import {Login} from "#server/domain/Auth.ts";


export default defineEventHandler(async (event) => {

    // const body = await readBody(event)

    const query = getQuery(event);
    console.log(query);
    var loginResult = await Login(query.username, query.password);
    console.log('login result', loginResult)
    if (loginResult) {
        return {
            result: true,
            message: "Giriş Başarılı"
        }
    } else {
        return {
            result: false,
            message: "Hatalı kullanıcı adı veya şifre"
        }
    }


})