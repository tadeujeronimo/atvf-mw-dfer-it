function buscaCep(el) {
    //console.log(el.id);
    let cep = null;
    if(el.id == "cep-btn"){
        cep = document.querySelector("#cep-input").value;
        document.querySelector("#cep-input-modal").value = cep;
    }
    if(el.id == "cep-btn-modal"){
        cep = document.querySelector("#cep-input-modal").value;
        document.querySelector("#cep-input").value = cep;
    }
    if(cep.length != 9){
        alert("CEP INVÁLIDO, o CEP precisa ter obrigatoriamente 8 números ou estar no formato 00000-000");
        return;
    }

    let url = `https://viacep.com.br/ws/${cep}/json/`;
    fetch(url).then(function(response){
        response.json().then(function(data){
            //console.log(data);
            let nomeLocalizacao = document.querySelector("#cep-span");
            if(data.erro){
                nomeLocalizacao.innerHTML = "CEP NÃO ENCONTRADO";
            }else{
                nomeLocalizacao.innerHTML = data.localidade;
                if(el.id == "cep-btn-modal"){
                    var genericModalEl = document.querySelector('#modalConsultaCep');
                    var modal = bootstrap.Modal.getInstance(genericModalEl);
                    modal.hide();
                }
            }
        });
    });
}

function consultaCep() {
    let cep = document.querySelector("#cep").value;
    if (cep.length != 9) {
        alert("CEP INVÁLIDO, o CEP precisa ter obrigatoriamente 8 números ou estar no formato 00000-000");
        return;
    }

    let url = `https://viacep.com.br/ws/${cep}/json/`;
    fetch(url).then(function(response){
        response.json().then(function(data){
            mostrarEndereco(data);
        });
    });
}

function mostrarEndereco(dados) {
    let cepFeedback = document.querySelector("#cep-feedback");
    let logradouro = document.querySelector("#logradouro");
    let complemento = document.querySelector("#complemento");
    let bairro = document.querySelector("#bairro");
    let cidade = document.querySelector("#cidade");
    let uf = document.querySelectorAll("#uf option");
    if (dados.erro) {
        //console.log("CEP NÃO ENCONTRADO");
        cepFeedback.innerHTML = "CEP NÃO ENCONTRADO";
        cepFeedback.classList.remove('valid-feedback');
        cepFeedback.classList.add('invalid-feedback', 'd-block');

    } else {
        logradouro.value = dados.logradouro;
        complemento.value = dados.complemento;
        bairro.value = dados.bairro;
        cidade.value = dados.localidade;
        uf.forEach(option => {
            if (option.value == dados.uf) {
                option.selected = true;
            }
        });
        cepFeedback.innerHTML = "CEP ENCONTRADO";
        cepFeedback.classList.remove('invalid-feedback');
        cepFeedback.classList.add('valid-feedback', 'd-block');
    }
}

function formatarCEP(input) {
    // Remove qualquer caractere que não seja número
    let cep = input.value.replace(/\D/g, '');

    // Adiciona a máscara de CEP
    if (cep.length > 5) {
        cep = cep.replace(/^(\d{5})(\d)/, '$1-$2');
    }

    // Atualiza o valor do campo de entrada
    input.value = cep;
}


function carregarEstados() {
    let uf = document.querySelector("#uf");
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        data.forEach(function(estado) {
            uf.innerHTML += `<option value="${estado.sigla}">${estado.nome}</option>`
        });
    });
}