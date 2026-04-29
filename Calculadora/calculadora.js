const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  readline.question('Digite o primeiro numero: ', n1 => {
    
    if (isNaN(n1)) {
        console.log("opa! Voce não digitou um número.");
        process.exit();
      }
   
  
    readline.question('Digite a operacao (+, -, *, /): ', operacao => {

        const operacoesValidas = ['+', '-', '*', '/'];

        if (!operacoesValidas.includes(operacao)) {
            console.log("Erro: Operação inválida! Use apenas +, -, * ou /.");
            process.exit();
        }

        
      readline.question('Digite o segundo numero: ', n2 => {
        
        if (isNaN(n2)) {
          console.log("opa! Você não digitou um número.");
          process.exit();
        }
  
        var conta = n1 + operacao + n2;
        var resultado = eval(conta);
        
        console.log("O resultado e: " + resultado);
        
        readline.close();
      });
    });
  });
  