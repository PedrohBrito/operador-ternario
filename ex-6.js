const usuarios = [
{ nome: "Ana", ativo: true },
{ nome: "Carlos", ativo: false },
{ nome: "Bruna", ativo: true }
];
const statusUsuarios = usuarios.map(u => 
  `${u.nome} - ${u.ativo ? "Ativo" : "Inativo"}`
);
console.log(statusUsuarios);