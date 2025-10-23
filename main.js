const key = "d6b51b8c33f1837d64fa84e337d5adbc"

function pesquisarcidade() {
    let cidade = document.getElementById("cidade").value
    console.log(cidade);
    dadosapi(cidade)

}

async function dadosapi(cidade) {
    let dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br`).then(Response => Response.json())
    console.log(dados)
    trocarDados(dados)
}

function trocarDados(dados) {
    document.getElementById("nome-cidade").innerHTML = "tempo em: " + dados.name
    document.getElementById("img-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`
    document.getElementById("temperatura").innerHTML = (dados.main.temp) + " c°"
    document.getElementById("umidade").innerHTML = "a umidade relativa é:" + dados.main.humidity
}


