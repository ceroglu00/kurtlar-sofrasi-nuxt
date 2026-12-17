import {Select, Insert} from "./dbConnection.ts"

const table = "users";

async function GetUserById(id) {

    return await Select(
        table,
        'username',
        {column: 'id', value: id});
}

async function GetUserByUsername(username) {

    return await Select(
        table,
        'id,username,password',
        {column: 'username', value: username});
}

async function GetUsers() {
    return await Select(
        table,
        'id,username',
    );
}

async function RegisterUser(username, password) {
    return await Insert(table, {username, password})
}



export {
    GetUserById,
    GetUserByUsername,
    GetUsers,
    RegisterUser
}



