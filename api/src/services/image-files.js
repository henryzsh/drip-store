const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const { UPLOAD_DIR } = require('../config/uploads');
const { HttpError } = require('../middleware/errors');

const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;
const enderecoDaImagem = (caminho) => `${BASE_URL}/${caminho}`;

function extensaoPelosBytes(b) {
  if (b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return 'png';
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
}

async function salvar(content) {
  const bytes = Buffer.from(typeof content === 'string' ? content.replace(/^data:[^,]*,/, '') : '', 'base64');
  const ext = extensaoPelosBytes(bytes);
  if (!ext) throw new HttpError(400, 'A imagem deve ser PNG, JPG ou WEBP em base64');
  const nome = `${crypto.randomUUID()}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, nome), bytes);
  return `uploads/${nome}`;
}

const apagar = (caminhos) =>
  Promise.all(caminhos.map((c) =>
    fs.rm(path.join(UPLOAD_DIR, path.basename(c)), { force: true })
      .catch((erro) => console.error('Não foi possível apagar a imagem', c, erro.message))));

module.exports = { salvar, apagar, enderecoDaImagem };
