CREATE DATABASE ficha_tormenta;
USE ficha_tormenta;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha VARCHAR(150),
  dt_criacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE eixos (
  id TINYINT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  nome VARCHAR(40) NOT NULL,
  no_radar BOOLEAN NOT NULL
);

CREATE TABLE perguntas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fk_eixo TINYINT NOT NULL,
  texto VARCHAR(500) NOT NULL,
  invertida BOOLEAN NOT NULL DEFAULT FALSE,
  ativa BOOLEAN NOT NULL DEFAULT TRUE,
  FOREIGN KEY (fk_eixo) REFERENCES eixos(id)
);

CREATE TABLE tentativas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fk_usuario INT NOT NULL UNIQUE,
  dt_criacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (fk_usuario) REFERENCES usuarios(id)
);

CREATE TABLE respostas (
  tentativa_id INT NOT NULL,
  pergunta_id INT NOT NULL,
  valor TINYINT NOT NULL,
  PRIMARY KEY (tentativa_id, pergunta_id),
  CONSTRAINT ck_valor CHECK (valor BETWEEN 1 AND 5),
  FOREIGN KEY (tentativa_id) REFERENCES tentativas(id),
  FOREIGN KEY (pergunta_id) REFERENCES perguntas(id)
);

DELETE FROM respostas 
	WHERE tentativa_id = (SELECT id FROM tentativas WHERE fk_usuario = 1);

DELETE FROM tentativas
	WHERE fk_usuario = 1;

SELECT 
    e.id AS eixo_id,
    e.codigo,
    e.nome,
    e.no_radar,
    ROUND(AVG(
        CASE 
            WHEN p.invertida = TRUE THEN (6 - r.valor)
            ELSE r.valor
        END
    ), 2) AS media_pontuacao
FROM tentativas t
JOIN respostas r ON r.tentativa_id = t.id
JOIN perguntas p ON p.id = r.pergunta_id
JOIN eixos e ON e.id = p.fk_eixo
WHERE t.fk_usuario = 1
GROUP BY e.id, e.codigo, e.nome, e.no_radar
ORDER BY e.id;