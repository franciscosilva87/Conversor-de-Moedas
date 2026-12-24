
const convertButton = document.querySelector('.convert-Button')
const selectMoeda = document.querySelector("#select-currency")

function convertMoeda() {
    const inputValor = document.querySelector(".input-value").value
    const ValorReal = document.querySelector('.currency-value')// pega o valor em real
    const ValorMoeda = document.querySelector('.MoedaConvertida') //Transforma em Dolar


    //console.log(selectMoeda.value)

    const dolarToday = 5.2 // valor do Dolar no dia
    const euroToday = 6.2 // Valor do Euro no dia
    const libraToday = 7.43 //Valor do Libra
    const bitcoinToday = 254263.65 //Valor do Bitcoin

    const valorConvert = inputValor / dolarToday // Divide o valor Real por Dolar

    if (selectMoeda.value == "dolar") {
        //Valor Convertido para Dolar
        ValorMoeda.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency", currency: "USD"
        }).format(inputValor / dolarToday)

    }

    if (selectMoeda.value == "euro") {
        ValorMoeda.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency", currency: "EUR"
        }).format(inputValor / euroToday)

    }

    if (selectMoeda.value == 'libra') {
        ValorMoeda.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency", currency: "GBP"
        }).format(inputValor / libraToday)
    }


    if (selectMoeda.value == 'bitcoin') {
        ValorMoeda.innerHTML = new Intl.NumberFormat('en-US', {
            style: "currency",
            currency: "USD", maximumFractionDigits: 6
        }).format(inputValor / bitcoinToday) .replace("$", "₿ ");
    }

    //Valor Digitado no input em real
    ValorReal.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency", currency: "BRL"
    }).format(inputValor)

}
//Evento após clicar no botão converter
const convertMoney = document.addEventListener("click", convertMoeda)

//Trocar imagem da moeda jundo com a moeda convertida
function changeMoeda() {
    const currencyMoeda = document.getElementById('currency-moeda')
    const imagemMoeda = document.getElementById('imagem-moeda')

    if (selectMoeda.value == 'dolar') {
        currencyMoeda.innerHTML = 'Dolar Americano'
        imagemMoeda.src = './assets/usa.png'
    }

    if (selectMoeda.value == 'euro') {
        currencyMoeda.innerHTML = 'Euro'

        imagemMoeda.src = './assets/euro.png'
    }

    if (selectMoeda.value == 'libra') {
        currencyMoeda.innerHTML = 'Libra'
        imagemMoeda.src = './assets/libra.png'
    }

    if (selectMoeda.value == 'bitcoin') {
        currencyMoeda.innerHTML = 'Bitcoin'
        imagemMoeda.src = './assets/bitcoin.png'
    }

    convertMoeda()

}
selectMoeda.addEventListener('change', changeMoeda)

