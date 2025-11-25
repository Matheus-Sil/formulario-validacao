const email = document.querySelector('#email')
const senha = document.querySelector('#senha')
const senhaConfirmada = document.querySelector('#confirme-senha')
const form = document.querySelector('form')
const btnConfirma = document.querySelector(".btn-confirma")
const boxConfirmeSenha = document.querySelector(".box--confirme--senha");
const confirmacao = document.querySelector(".aviso--cadastro");
const svg = document.querySelector('svg')

const dados = []

form.addEventListener('submit', (e) =>{
    e.preventDefault()

    if(senha.value != senhaConfirmada.value) {
        const textErro = document.createElement('span');
        textErro.textContent = "Por favor, verifique a senha e confirme corretamente";
        boxConfirmeSenha.appendChild(textErro)
    } else {
        confirmacao.style.display = 'block';
        dados.push({
            email: email.value,
            senha: senha.value
        })
        email.value = '';
        senha.value = '';
        senhaConfirmada.value = '';
    }

    console.log(dados)

})

svg.addEventListener('click', () => {
     confirmacao.style.display = 'none';
})