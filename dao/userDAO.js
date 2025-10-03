
import db from '../config/db.js'
import { ObjectId } from 'mongodb'

export default class userDAO {

    constructor() {
        this.db = new db()
        this.collection = this.db.obtenerColeccion('users')
    }

    async crear(usuario) {
        try {
            const result = (await this.collection).insertOne(usuario)
            return result.insertedId
        } catch (error) {
            throw error
        }
    }

    async obtenerTodos(filtro = '') {
        const usuarios = await this.collection.find({ username: {$eq: filtro}}).toArray()
        return usuarios
    }

    async obtenerPorId(id) {
        const usuario = await this.collection.findOne({ _id: new ObjectId(id)})
    }

    async actualizar(id, nuevoUsuario) {
        await this.collection.updateOne({ _id: new ObjectId(id)}, { $set: nuevoUsuario})
        return 'Usuario actualizado correctamente'
    }

    async eliminar(id) {
        const result = await this.collection.deleteOne({ _id: new ObjectId(id)})
        return result
    }
}