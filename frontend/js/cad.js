let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e) => {
    e.preventDefault()
    const carga = document.getElementById('carga').value
    const descricao_carga = document.getElementById('descricao_carga').value
    const peso = Number(document.getElementById('peso').value)
    const distancia = Number(document.getElementById('distancia').value)
    const prioridade = document.getElementById('prioridade').value

    const valores = {
        carga: carga,
        descricao_carga: descricao_carga,
        peso: peso,
        distancia: distancia,
        prioridade: prioridade,
    }
    console.log(valores)

    fetch('http://localhost:3000/entrega', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores)
    })
        .then(res => res.json())
        .then(dados => {
            resposta.innerHTML = ''
            resposta.innerHTML += `<p>${dados.message}</p>`
            document.querySelector('form').reset()
        })
        .catch((err) => {
            console.error('Erro ao cadastrar o carro', err)
        })
})