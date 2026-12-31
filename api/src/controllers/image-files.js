const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');
const { baseUrl } = require('../config/env');
const { HttpError } = require('../middleware/errors');

const publicDir = path.join(__dirname, '../../public');
const extensions = { 'image/png': 'png', 'image/jpg': 'jpg', 'image/jpeg': 'jpg', 'image/webp': 'webp' };

// recebe a imagem em base64, grava em public/uploads e devolve o caminho relativo
async function saveImage({ type, content }) {
  if (typeof content !== 'string' || !content) throw new HttpError(400, 'Imagem sem conteúdo');
  if (/^https?:\/\//.test(content)) {
    return content.startsWith(`${baseUrl}/`) ? content.slice(baseUrl.length + 1) : content;
  }

  const [, dataType, data] = content.match(/^data:([^;]+);base64,(.+)$/s) || [null, type, content];
  const extension = extensions[dataType];
  if (!extension) throw new HttpError(400, 'Use imagens PNG, JPG ou WebP');
  if (!/^[A-Za-z0-9+/\s]+=*\s*$/.test(data)) throw new HttpError(400, 'A imagem deve estar em base64');

  const file = `uploads/${crypto.randomUUID()}.${extension}`;
  await fs.mkdir(path.join(publicDir, 'uploads'), { recursive: true });
  await fs.writeFile(path.join(publicDir, file), Buffer.from(data, 'base64'));
  return file;
}

async function removeImage(file) {
  if (file.startsWith('uploads/')) await fs.rm(path.join(publicDir, 'uploads', path.basename(file)), { force: true });
}

const imageUrl = (file) => (/^https?:\/\//.test(file) ? file : `${baseUrl}/${file}`);

module.exports = { publicDir, saveImage, removeImage, imageUrl };
