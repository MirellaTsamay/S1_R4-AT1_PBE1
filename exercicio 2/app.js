
const express = require("express"); //S E M P R E E E E E INSTALAR O EXPRESSSSSS!!!!!! npm install express
const app = express();
const PORT = 8081;

app.get("/calculadora/soma/:num1/:num2", (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = parseFloat(num1)+parseFloat(num2);

        if (isNaN(resultado)) {
            return res.status(400).send("Errado num1 e num2 são inválidos"); //400 é pq o erro é da pessoa e nao do servidor e talss
        }

        res.status(200).send(`O resultado da soma é: ${resultado}`);// 200 é um numero bom, quer dizer que deu certo, .send é tipo a mensagem, ele vai enviar a mensagem :)
    } catch (error) {
        console.error(`erro ao processar requisição:${error}`);
        res.status(500).send(error);
    }
});

app.get("/calculadora/multiplicacao/:num1/:num2", (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = parseFloat(num1)*parseFloat(num2);

        if (isNaN(resultado)) {
            return res.status(400).send("Errado num1 e num2 são inválidos"); //400 é pq o erro é da pessoa e nao do servidor e talss
        }

        res.status(200).send(`O resultado da multiplicação é: ${resultado}`);// 200 é um numero bom, quer dizer que deu certo, .send é tipo a mensagem, ele vai enviar a mensagem :)
    } catch (error) {
        console.error(`erro ao processar requisição:${error}`);
        res.status(500).send(error);
    }
});

app.get("/calculadora/subtracao/:num1/:num2", (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = parseFloat(num1)-parseFloat(num2);

        if (isNaN(resultado)) {
            return res.status(400).send("Errado num1 e num2 são inválidos"); //400 é pq o erro é da pessoa e nao do servidor e talss
        }

        res.status(200).send(`O resultado da subtração é: ${resultado}`);// 200 é um numero bom, quer dizer que deu certo, .send é tipo a mensagem, ele vai enviar a mensagem :)
    } catch (error) {
        console.error(`erro ao processar requisição:${error}`);
        res.status(500).send(error);
    }
});
app.get("/calculadora/divisao/:num1/:num2", (req, res) => {
    try {
        const { num1, num2 } = req.params;
        const resultado = parseFloat(num1)/parseFloat(num2);

        if (isNaN(resultado)) {
            return res.status(400).send("Errado num1 e num2 são inválidos"); //400 é pq o erro é da pessoa e nao do servidor e talss
        }

        res.status(200).send(`O resultado da divisão é: ${resultado}`);// 200 é um numero bom, quer dizer que deu certo, .send é tipo a mensagem, ele vai enviar a mensagem 
    } catch (error) {
        console.error(`erro ao processar requisição:${error}`);
        res.status(500).send(error);
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});