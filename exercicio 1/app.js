const express=require("express");
const app = express();
const PORT=8081;
//começamos com o professor a fazer a soma
app.get("/calculadora/soma/:num1/:num2",(req, res) => {
    try {
        const{num1, num2}=req.params;
        let resultado=parseFloat(num1)+parseFloat(num2);
        res.send(`o resultado dessa soma é: ${resultado}`)

    } catch (error) { //serve pra tratar erros
        res.send( error)

    }
    
})
//agora subtração, o simbolo é o traço -
app.get("/calculadora/subtracao/:num1/:num2",(req, res) => { //eu tenho que trocar o nome e N U N C A usar acentuação pq dá errado
    try {
        const{num1, num2}=req.params;
        let resultado=parseFloat(num1)-parseFloat(num2);
        res.send(`o resultado dessa subtração é: ${resultado}`) //aqui pode escrever certinho pq ta tipo falando pro usuario ner

    } catch (error) { //serve pra tratar erros
        res.send( error)

    }
    
})
//agora divisão, o simbolo é a barra /
app.get("/calculadora/divisao/:num1/:num2",(req, res) => { //eu tenho que trocar o nome e N U N C A usar acentuação pq dá errado
    try {
        const{num1, num2}=req.params;
        let resultado=parseFloat(num1)/parseFloat(num2);
        res.send(`o resultado dessa divisão é: ${resultado}`) //aqui pode escrever certinho pq ta tipo falando pro usuario ner

    } catch (error) { //serve pra tratar erros
        res.send( error)

    }
    
})
//agora fui pra multiplicação e o simbolo *
app.get("/calculadora/multiplicacao/:num1/:num2",(req, res) => { //eu tenho que trocar o nome e N U N C A usar acentuação pq dá errado
    try {
        const{num1, num2}=req.params;
        let resultado=parseFloat(num1)*parseFloat(num2);
        res.send(`o resultado dessa multiplicação é: ${resultado}`) //aqui pode escrever certinho pq ta tipo falando pro usuario ner

    } catch (error) { //serve pra tratar erros
        res.send( error)

    }
    
})

app.listen(PORT, () => { //função de seta () é uma função, função de seta =>
    console.log(`Servidor rodando em http://localhost:${PORT}/calculadora`);

    })

   