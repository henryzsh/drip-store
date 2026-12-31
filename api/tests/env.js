const os = require('os');
const path = require('path');

require('dotenv').config({ quiet: true });

// Um banco por processo do Jest: os arquivos rodam em paralelo.
process.env.DB_NAME = `drip_store_test_${process.env.JEST_WORKER_ID}`;
process.env.UPLOAD_DIR = path.join(os.tmpdir(), process.env.DB_NAME);
process.env.KEY_TOKEN = 'chave-so-dos-testes';
