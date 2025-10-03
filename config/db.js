
import { MongoClient } from "mongodb";


export default class DataBase {
    constructor() {
        this.uri = 'mongodb://127.0.0.1:27017',
        this.options = {},
        this.client = new MongoClient(this.uri, this.options)
    }

    async conectar(){
        try {
            await this.client.connect()
            console.log('Conexion exitosa a MongoDB')
        } catch (error) {
            throw error
        }
    }

    async desconectar(){
        try {
            this.client.close()
            console.log('Desconexion exitosa')
        } catch (error) {
            throw error
        }
    }

    async obtenerColeccion(nombre){
        return this.client.db().collection(nombre)
    }
}