const Entrega = require('../models/Entrega')

const cadastrar = async (req, res) => {
    const { codigo, carga, descricao_carga, peso, distancia, prioridade } = req.body
    let custoEntrega = 0.0
    if (prioridade === 'Normal') {
        custoEntrega = (peso * distancia * 0.05) + 50
    } if (prioridade === 'Rápida') {
        custoEntrega = (peso * distancia * 0.07) + 100
    } if (prioridade === 'Imediata') {
        custoEntrega = (peso * distancia * 0.12) + 200
    }

    const valores = { codigo, carga, descricao_carga, peso, distancia, prioridade, custoEntrega }
    console.log(valores)

    try {
        await Entrega.create(valores)
        res.status(201).json({ message: 'Dados da entrega cadastrados com sucesso!x' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Erro ao cadastrar dados da entrega!' })
    }
}

const listar = async (req, res) => {
    try {
        const entrega = await Entrega.findAll()
        res.status(201).json(entrega)
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar dados da entrega!' })
    }
}

const consultar = async (req, res) => {
    const id = req.params.id
    console.log(id)
    try {
        const dado = await Entrega.findOne({ where: { codigo: id } })
        if (!dado) {
            res.status(404).json({ message: 'Entrega não encontrada' })
        } else {
            res.status(200).json(dado)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar dados da entrega!' })
    }
}

const apagar = async (req, res) => {
    const id = req.params.id
    console.log(id)
    try {
        const dado = await Entrega.findOne({ where: { codigo: id } })
        if (!dado) {
            res.status(404).json({ message: 'Entrega não encontrada' })
        } else {
            await Entrega.destroy({ where: { codigo: id } })
            res.status(200).json({ message: 'Dados da entrega excluídos com sucesso' })
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar dados da entrega!' })
    }
}

module.exports = { cadastrar, listar, consultar, apagar }