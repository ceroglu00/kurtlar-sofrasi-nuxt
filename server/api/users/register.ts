import {Login, Register} from "#server/domain/Auth.ts";


export default defineEventHandler(async (event) => {

    // const body = await readBody(event)

    const query = getQuery(event);
    console.log(query);
    var loginResult = await Register(query.username, query.password);

    return loginResult;

})