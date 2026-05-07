let resposta = document.getElementById('resposta')
let btn_listar = document.getElementById('btn_listar')

btn_listar.addEventListener('click', (e) => {
    e.preventDefault()

    fetch('http://localhost:3000/entregas')
        .then(res => res.json())
        .then(dados => {
            console.log(dados)
            resposta.innerHTML = ''
            resposta.innerHTML += `
            <table>
                ${thead()}
                ${tbody(dados)}
            </table>
        `
        })
        .catch((err) => {
            console.error('Erro ao listar as entregas', err)
        })
})


function thead() {
    let cabTabela = `
    <thead>
        <tr>
            <th>Código</th>
            <th>Carga</th>
            <th>Descrição da Carga</th>
            <th>Peso</th>
            <th>Distância</th>
            <th>Prioridade</th>
        </tr>
    </thead>    
    `
    return cabTabela
}

function tbody(dados) {
    let tabela = `<tbody>`
    dados.forEach(el => {
        tabela += `
        <tr>        
            <td>${el.codigo}</td>
            <td>${el.carga}</td>
            <td>${el.descricao_carga}</td>
            <td>${el.peso}</td>
            <td>${el.distancia}</td>
            <td>${el.prioridade}</td>
        </tr>
        `
    })
    tabela += `</tbody>`
    return tabela
}