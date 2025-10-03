import db from './config/db.js'
import userDAO from './dao/userDAO.js'

(async function () {
    
    let dbs = new db()
    let userdao = new userDAO()
    
    await dbs.conectar()

    // creamnos usuario
    const result = await userdao.crear({Username: 'luismario53', email: 'luismariosandoval44@gmail.com'})
    console.log(result)

    await userdao.crear({Username: 'luismario54', email: 'luismariosandoval45@gmail.com'})
    await userdao.crear({Username: 'luismario55', email: 'luismariosandoval46@gmail.com'})
    await userdao.crear({Username: 'luismario56', email: 'luismariosandoval47@gmail.com'})

    console.log(result)

    const eliminar = await userdao.eliminar(result)
    console.log(eliminar)

    await dbs.desconectar()


})()