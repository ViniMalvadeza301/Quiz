function resultado() {
    let pontuacao = 0;
    const gabarito = {
        q1: "B", q2: "B", q3: "A", q4: "B", q5: "B", q6: "C", q7: "C", q8: "C", q9: "D", q10: "B" 
    };

    for (let i = 1; i <= 10; i++) {
        let input = document.querySelector(`input[name="q${i}"]:checked`);

        if (input && input.value === gabarito[`q${i}`]) {
            pontuacao++;
        }
    }//console.log(pontuacao); //certo
    sessionStorage.setItem("keyPontuacao",pontuacao);
}

function login() {
    const dados = [{login: "vinicius", senha: 123}];

    let loginInput = document.getElementById("login").value;
    let senhaInput = document.getElementById("senha").value;

    // converte a senha para número
    senhaInput = Number(senhaInput);

    for (let i = 0; i < dados.length; i++) {
        if (loginInput === dados[i].login && senhaInput === dados[i].senha) {
            alert("Acesso aprovado.");
            window.location.href="index.html";
            return; // encerra a função se encontrar
        } else {
            alert("Tente novamente");
            return;
        }
    }

    console.log("Login ou senha incorretos.");
}
