import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "patient_docs",
  password: "samplepassword",
  port: 5432
});

export default pool;
