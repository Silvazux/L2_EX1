const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index",{ "listaErros": null, "resultado":null, "valores":{"idade":""}});
})

router.post("/classificar", 
     
     body("idade").isInt({ min: 5 }).withMessage("Idade deve ser um número inteiro maior ou igual a 5"),

     (req, res) => {

          const listaErros = validationResult(req);

          if (listaErros.isEmpty()) {
               // se os dados for validos
                    let idade = parseInt(req.body.idade);
                    let categoria = "Não classificado";

                    if (idade >= 5 && idade <= 7) {
                         categoria = "Infantil A";
                    } else if (idade >= 8 && idade <= 10) {
                         categoria = "Infantil B";
                    } else if (idade >= 11 && idade <= 13) {
                         categoria = "Juvenil A";
                    } else if (idade >= 14 && idade <= 17) {
                         categoria = "Juvenil B";
                    } else if (idade >= 18) {
                         categoria = "Senior";
                    }

                    let objJson = { "categoria": categoria }
                    res.render("pages/index", {"listaErros": null, "resultado": objJson, "valores":{"idade":req.body.idade}})
          } else {
               // dados inválidos
               console.log(listaErros);
               res.render("pages/index", { "listaErros": listaErros, "resultado": null, "valores": { "idade": req.body.idade} })
          }

})





module.exports = router;