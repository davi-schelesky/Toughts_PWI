const { Sequelize } = require('sequelize')

let sequelize;

if(process.env.DATABASE_URL) {
    sequelize = new Sequelize(process.env.DATABASE_URL, {
        dialect: 'postgres',
        protocol: 'prostgres',
        dialectOptions: {
            require: true,
            rejectUnauthorized: false
        },
        logging: false
    })

} else {
    sequelize = new Sequelize({
        host: 'localhost',
        dialect: 'sqlite',
        storage: '../storage/database.sqlite',
        logging: false
    })
}

try {
    sequelize.authenticate();
    console.log(`Conectado com sucesso ao Banco de Dados!`);
} catch (error) {
    console.log(`Não foi possível conectar, erro: ${error}`);
}

module.exports = sequelize;