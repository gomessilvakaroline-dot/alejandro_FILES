const btnSalvar = document.querySelector("#btnSalvar");

btnSalvar.addEventListener("click", () => {
   //1.coletar os valores dos campos
  const nome = document.getElementById("conteudo1").value;
  const email = document.getElementById("conteudo2").value;
  const senha = document.getElementById("conteudo3").value;
  const nascimento = document.getElementById("conteudo4").value;
 
  //2.para o rádio (gênero), verificar qual está marcado
  const generoMasc = document.getElementById("conteudo5").checked ? "Masculino" : "";
 const generoFem = document.getElementById("conteudo5").checked ? "Masculino" : "";


btnSalvar.addEventListener("click", () => {
   //1.coletar os valores dos campos
  const nome = document.getElementById("conteudo1").value;
  const email = document.getElementById("conteudo2").value;
  const senha = document.getElementById("conteudo3").value;
  const nascimento = document.getElementById("conteudo4").value;
 
  //2.para o rádio (gênero), verificar qual está marcado
  const generoMasc = document.getElementById("conteudo5").checked ? "Masculino" : "";
  const generoFem = document.getElementById("conteudo6").checked ? " Feminino": "";
  const genero = generoMasc || generoFam || "não informado";
 
  const mensagem = document.getElementById("conteudo7").value;
 
  //2.Formata o texto que irá dentro do arquivo
  const textoFinal =`Nome: ${nome}
  E-mail: ${email}
  Senha: ${senha}
  Nacimento: ${nascimento}
  Gênero: ${genero}
  --------------------------
  Mensagem adicional:
  ${mensagem}
  `.trim();
 
  //3.Cria o arquivo (Blob) e dispara o download
  const blob = new Blob([textoFinal], {type: "text/plain"});
  const link = document.createElement("a");
 
  link.href = URL.createObjectURL(blob)
  link.download = "cadastro.txt"; // nome do arquivo que será baixado
  link.click();
 
  //limpa o link da memória
  URL.revokeObject(link.href);
});ntById("conteudo6").checked ? " Feminino": "";
  const genero = generoMasc || generoFam || "não informado";
 
  const mensagem = document.getElementById("conteudo7").value;
 
  //2.Formata o texto que irá dentro do arquivo
  const textoFinal =`Nome: ${nome}
  E-mail: ${email}
  Senha: ${senha}
  Nacimento: ${nascimento}
  Gênero: ${genero}
  --------------------------
  Mensagem adicional:
  ${mensagem}
  `.trim();
 
  //3.Cria o arquivo (Blob) e dispara o download
  const blob = new Blob([textoFinal], {type: "text/plain"});
  const link = document.createElement("a");
 
  link.href = URL.createObjectURL(blob)
  link.download = "cadastro.txt"; // nome do arquivo que será baixado
  link.click();
 
  //limpa o link da memória
  URL.revokeObject(link.href);
});