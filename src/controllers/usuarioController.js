var usuarioModel = require("../models/usuarioModel");
var aquarioModel = require("../models/aquarioModel");

function autenticar(req, res) {
    var email = req.body.email;
    var senha = req.body.senha;

    if (!email || !senha) {
        return res.status(400).json({
            mensagem: "Informe o e-mail e a senha!"
        });
    }

    usuarioModel.autenticar(email, senha)
        .then(function (resultado) {

            if (resultado.length === 1) {
                return res.status(200).json({
                    id: resultado[0].id,
                    nome: resultado[0].nome,
                    email: resultado[0].email
                });
            }

            return res.status(403).json({
                mensagem: "E-mail e/ou senha inválidos!"
            });

        })
        .catch(function (erro) {
            console.log("Erro ao realizar login:", erro);

            return res.status(500).json({
                mensagem: "Erro interno ao realizar login."
            });
        });
}

function cadastrar(req, res) {

    var nome = req.body.nome;
    var email = req.body.email;
    var senha = req.body.senha;
    var confirmarSenha = req.body.confirmarSenha;

    if (nome == undefined || nome.trim() === "") {
        return res.status(400).json({
            mensagem: "Nome não informado!"
        });

    } else if (email == undefined || email.trim() === "") {
        return res.status(400).json({
            mensagem: "E-mail não informado!"
        });

    } else if (senha == undefined || senha === "") {
        return res.status(400).json({
            mensagem: "Senha não informada!"
        });

    } else if (confirmarSenha == undefined || confirmarSenha === "") {
        return res.status(400).json({
            mensagem: "Confirme sua senha!"
        });

    } else if (senha !== confirmarSenha) {
        return res.status(400).json({
            mensagem: "As senhas não coincidem!"
        });
    }

    usuarioModel.cadastrar(nome, email, senha)
        .then(function (resultado) {

            return res.status(201).json({
                id: resultado.insertId,
                nome: nome,
                email: email,
                mensagem: "Cadastro realizado com sucesso!"
            });

        })
        .catch(function (erro) {

            console.log("Erro ao realizar cadastro:", erro);

            return res.status(500).json({
                mensagem: "Erro interno ao realizar cadastro."
            });

        });
}

module.exports = {
    autenticar,
    cadastrar
}