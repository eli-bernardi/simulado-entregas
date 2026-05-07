let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e) => {
    e.preventDefault()
    // const id = document.getElementById('id').value

    fetch(`http://localhost:3000/entrega/${id}`)
        .then(res => res.json())
        .then(dados => {
            resposta.innerHTML = ''
            resposta.innerHTML += `<p>Carga: ${dado.carga}</p>`
            resposta.innerHTML += `<p>Descrição da Carfa: ${dado.descricao_carga}</p>`
            resposta.innerHTML += `<p>Peso: ${dado.peso}</p>`
            resposta.innerHTML += `<p>Distância: ${dado.distancia}</p>`
            resposta.innerHTML += `<p>Prioridade: ${dado.prioridade}</p>`
            document.querySelector('form').reset()
        })
        .catch((err) => {
            console.error('Erro ao consultar os dados', err)
        })
})