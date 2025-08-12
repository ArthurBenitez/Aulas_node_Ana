const http = require("http"); // importando Módulo interno do node
const fs = require("fs") //Importando módulo interno do Node chamado File System
const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-type": "text/plain" }); //defino o cabeçalho aqui
    res.write("Olá, servidor em Node.js está funcionando") //Corpo
    res.end() //Finalizar
})

server.listen(port, () => { //Servidor irá rodar na porta definida
    console.log(`Servidor rodando na porta ${port}`)
})

//Lendo arquivos

fs.readFile('dados.txt', 'utf-8', (err, data) => { //chamando o método par ler meu arquivo
    if (err) //Se der erro, vaia aparecer no console
        console.log("Erro: ", err);

    console.log(data); //Nesse linha irá mostrar os dados do meu arquivo "dados.txt"
});

//ESCREVENDO NO ARQUIVO
fs.writeFile('dados.txt', 'olá pessoal \n', (erro) => {
    if (erro)
        console.log("Houve um erro: " + erro)
    console.log("Arquivo salvo com sucesso");
});

fs.appendFile('dados.txt', "Linha acrescentada aqui", (err) =>{
    if(err)
        console.log("Erro: ", err);

    console.log("Linha adicionada com sucesso")
});

