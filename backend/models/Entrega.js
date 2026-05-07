const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Entrega = db.define('entrega', {
    codigo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    carga: {
        type: DataTypes.STRING(100),
        autoIncrement: false
    },
    descricao_carga: {
        type: DataTypes.STRING(100),
        autoIncrement: false
    },
    peso: {
        type: DataTypes.FLOAT,
        autoIncrement: false
    },
    distancia: {
        type: DataTypes.FLOAT,
        autoIncrement: false
    },
    prioridade: {
        type: DataTypes.STRING,
        autoIncrement: false
    }
}, {
    timestamps: false
}
)

module.exports = Entrega