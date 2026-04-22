let cadastro = false;

document.getElementById("toggle").onclick = () => {

    cadastro = !cadastro;

<<<<<<< HEAD
    document.getElementById("titulo").innerText = cadastro ? "Cadastro" : "Login";
    document.querySelector("button").innerText = cadastro ? "Cadastrar" : "Entrar";
    document.getElementById("toggle").innerText = cadastro ? "Já tem uma conta? Faça login" : "Não tem uma conta? Cadastre-se";
=======
    //if simplificado
    // se cadastro "?" for verdadeiro se não Login
    document.getElementById("titulo"). innerText = cadastro ? "Cadastro" : "Login";
    document.querySelector("button").innerText = cadastro ? "Cadastrar" : "Entrar"; 

    document.getElementById("toggle").innerText = cadastro 
    ? "Já tem conta? Faça Login!" 
     : "Não tem conta? Cadastra-se!"; 

>>>>>>> 0a12df59ec6eccc79e9c6cdac5a85ab923f4d5ad
    document.getElementById("mensagem").innerHTML = "";

}

<<<<<<< HEAD
=======
//todos os campos do formulário estão impedidos de zerar, prevenindo os campos de ir vazio. Pode ser qualquer letra usamos "e".

>>>>>>> 0a12df59ec6eccc79e9c6cdac5a85ab923f4d5ad
document.getElementById("form-login").onsubmit = (e) => {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = "";

<<<<<<< HEAD
    if (!email.includes("@") || !email.includes(".")) {
        mensagem.innerHTML = "<div class ='erro' ><p> Email inválido! </p> </div>";
        return;
    }

    if (senha.length < 4) {
        mensagem.innerHTML = "<div class ='erro' ><p> Senha deve conter no mínimo 4 caracteres! </p> </div>";
        return;
    }
    if (cadastro) {

        loacalStprage.setItem(email, senha);
        mensagem.innerHTML = "<div class ='sucesso' ><p> Cadastro realizado com sucesso! </p> </div>";
    } else {
        let salva = localStorage.getItem(email);

        if (salva === senha) {
            mensagem.innerHTML = "<div class ='sucesso' ><p> Login realizado com sucesso! </p> </div>";
        } else {
            mensagem.innerHTML = "<div class ='erro' ><p> Email ou senha incorretos! </p> </div>";
        }
    }
    document.getElementById("from").reset();
=======
    if(!email.includes("@") || !email.includes(".")){
        mensagem.innerHTML = "<div class = 'erro' <p> Email inválido! </p> </div>";
        return;
    }

    if(senha.length < 4 ) {
        mensagem.innerHTML = "<div class = 'erro' <p> Senha muito curta! </p> </div>";
        return;
    }

    if(cadastro){

     localStorage.setItem(email,senha);
     mensagem.innerHTML = "<div class = 'sucesso' <p> Cadastrado Com Sucesso </p> </div>";

    }else{

        let salva = localStorage.getItem(email);

        if(salva === senha){
            mensagem.innerHTML = "<div class = 'sucesso' <p> Login feito com Sucesso! </p> </div>";

        } else{
            mensagem.innerHTML = "<div class = 'erro' <p> Dados Incorretos! </p> </div>";
        }
    }

    document.getElementById("form-login").reset();

>>>>>>> 0a12df59ec6eccc79e9c6cdac5a85ab923f4d5ad
}