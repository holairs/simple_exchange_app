const { Pool } = require('pg');

const pool = new Pool({
    user: 'holairs',
    host: 'localhost',
    database: 'test_express',
    password: 'Panic!',
    port: 5432,
});

module.exports = pool;
