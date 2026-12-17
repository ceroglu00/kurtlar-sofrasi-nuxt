import {createClient} from '@supabase/supabase-js'


const supabase = createClient('https://xioudbjcdjmjmukfaspl.supabase.co', 'sb_publishable_txg8ep9yUK3f9EjrkANlUg_POmBfOPT')

/**
 * Supabaseden Select komutu çalıştırır
 * @param table Supabasedeki tablo ismi
 * @param columns Filtremiz. Ör: ('id, name,cities (id, name )')
 * @constructor
 * @returns Kullanıcı arrayi döndürür
 */
async function Select(table, columns = null, eq = {column: null, value: null}) {
    // var result = supabase.from(table).select(columns)
    // var data = result.data;
    // var error = result.error;

    console.log("table",table)
    console.log("columns",columns)
    console.log("eq",eq)


    const {data, error} = await supabase.from(table).select(columns).eq(eq.column, eq.value);

    if (error) {
        console.log(error);
        return [];
    }


    return data;

}


/**
 * Veri ekle
 * @param table
 * @param data Obje şeklinde { id: 1, name: 'Mordor' }
 * @constructor
 */
async function Insert(table, data) {
    const {error} = await supabase.from(table).insert(data)

    if (error) {
        console.log(error);
        return false;
    }

    return true;
}


export {
    Select,
    Insert
}