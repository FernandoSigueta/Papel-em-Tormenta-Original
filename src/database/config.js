var mysql = require("mysql2");

var mySqlConfig = {
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

var pool = mysql.createPool(mySqlConfig);

function executar(instrucao, params) {
    return new Promise(function (resolve, reject) {
        pool.query(instrucao, params, function (erro, resultados) {
            if (erro) {
                console.log("Erro no banco:", erro.code, erro.sqlMessage);
                return reject(erro);
            }
            resolve(resultados);
        });
    });
}

module.exports = {
    executar
};