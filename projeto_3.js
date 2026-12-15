//Dá uma função ao clique do butão 
function gerarUtilizador() {
	//Caixa de texto onde transformas 
    let primeiro = prompt("Escreve o teu primeiro nome:");
    //Cancelar o prompt( sem isto ao cancelar ativava o alert("Não deixar nada por escrever!");
	if (primeiro === null) return;
	// Confirma se o utilizador chegou a escrever alguma coisa
    if (primeiro === "") {
        alert("Não deixar nada por escrever!");
		//Confirma se o utilizador apenas usou letras
    } else if (primeiro.includes(" ") ||  /[^a-zA-ZÀ-ÿ]/.test(primeiro)) {
        alert("USAR APENAS LETRAS!");
    } else {
        
		let ultimo = prompt("Escreve o teu último nome:");
        //Serve para repetir o promp anterior( clicar em "cancelar"/usar tecla "esc"
		if (ultimo === null) {
            gerarUtilizador();
            return;
        }
		// O mesmo que acontece no primeiro, confirma se tá tudo como deve ser
        if (ultimo === "") {
            alert("Não deixar nada por escrever");
        } else if (ultimo.includes(" ") || /[^a-zA-ZÀ-ÿ]/.test(ultimo)) {
            alert("USAR APENAS LETRAS!");
        } else {
            //Junta o primeiro e o ultimo nome com um "." no meio
			let nome = `${primeiro}.${ultimo}`; 
			//calcula o número de caracteres presentes
            let tamanho = `${primeiro}${ultimo}`.length; 

            //Cria o teu utilizadorem minusculas
			alert(`O teu nome de utilizador é: ${nome.toLowerCase()}`);
            //Escreve o número de carácteres no teu nome e sobrenome
			alert(`Tamanho: ${tamanho}`);
			//Só por causa do tema
            alert(`Parabéns ${nome.toLowerCase()}, agora você faz parte da Nery business`);
        }
    }
}