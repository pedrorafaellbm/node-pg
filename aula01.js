import pg from 'pg'
const { Pool, Client } = pg

const dbConfig = {
  user: 'seu_usuario', // troque pelo seu usuário
  host: 'localhost',  // troque se não for localhost
  database: 'seu_banco', // troque pelo nome do seu banco
  password: 'sua_senha', // troque pela sua senha
  port: 5432, // troque se sua porta for diferente
}

async function main() {
  // pools usando configurações explícitas
  const pool = new Pool(dbConfig)
  const poolRes = await pool.query('SELECT NOW()')
  console.log('Pool result:', poolRes.rows)
  await pool.end()

  // client usando configurações explícitas
  const client = new Client(dbConfig)
  await client.connect()
  const clientRes = await client.query('SELECT NOW()')
  console.log('Client result:', clientRes.rows)
  await client.end()
}

main().catch(console.error)