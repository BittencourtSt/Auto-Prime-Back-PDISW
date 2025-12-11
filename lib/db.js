import 'dotenv/config';
import sql from 'mssql';

const config = {
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT, 10),
    
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD, 
    
    options: {
        encrypt: false,               
        trustServerCertificate: true 
    },
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('Conectado ao MSSQL!');
        return pool;
    })
    .catch(err => {
        console.error('ERRO FATAL NA CONEXÃO MSSQL:', err.message);
        return null; 
    });

export async function executeQuery(query, params = {}) {
    try {
        const pool = await poolPromise;
        
        if (!pool) {
            throw new Error("O pool de conexão com o banco de dados não foi inicializado.");
        }
        
        const request = pool.request();

        for (const key in params) {
            request.input(key, params[key]);
        }

        const result = await request.query(query);
        return result.recordset; 
    } catch (err) {
        throw new Error(`Erro ao executar query: ${err.message}`);
    }
}