const form = document.getElementById('form-agenda')
let linhas = ''
const numeros = []

form.addEventListener('submit', function(e) {
    e.preventDefault()

    adicionaLinha()
    atualizaAgenda()
})


function adicionaLinha() {
    const inputNomeCompleto = document.getElementById('nome-completo');
    const inputNumeroTelefone = document.getElementById('numero-telefone');

    if (numeros.includes(inputNumeroTelefone.value)) {
        alert(`O número telefónico: ${inputNumeroTelefone.value} já foi inserido`)
    } else {
    numeros.push(inputNumeroTelefone.value)

    let linha = '<tr>'
        linha += `<td>${inputNomeCompleto.value}</td>`
        linha += `<td>${inputNumeroTelefone.value}</td>`
        linha += '</tr>'

        linhas += linha
        }
        inputNomeCompleto.value = ''
        inputNumeroTelefone.value = ''
}

function atualizaAgenda() {
    const corpoAgenda = document.querySelector('tbody')
    corpoAgenda.innerHTML = linhas
}