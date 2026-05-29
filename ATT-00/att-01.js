let nomes = ["João", "Maria", "Lucas", "Fernanda", "Paulo"];

console.log(nomes[0]);

console.log(nomes[nomes.length - 1]);

nomes.push("Carlos");

nomes.unshift("Ana");

nomes.pop();

nomes.shift();

nomes.splice(2, 1);

nomes.splice(1, 0, "Pedro");

nomes[0] = "Luiz";

for (let i = 0; i < nomes.length; i++) {
    console.log(nomes[i]);
}

console.log(nomes.length);

console.log(nomes.includes("Maria"));

console.log(nomes.indexOf("Pedro"));

nomes.sort();

nomes.reverse();

console.log(nomes.join(", "));