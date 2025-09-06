const pool = require('../../db/config');

// Ahora la función recibe req y res como parámetros
export async function CrearUsuario(req, res) {
        try {
                // Se extraen solo los valores necesarios del cuerpo de la solicitud
                const { nombre, apellido, moneda, saldo } = req.body;

                const query = 'INSERT INTO usuarios (nombre, apellido, moneda, saldo) VALUES ($1, $2, $3, $4) RETURNING *';
                const values = [nombre, apellido, moneda, saldo];

                const result = await pool.query(query, values);

                res.status(201).json(result.rows[0]);

        } catch (error) {
                console.error(error);
                res.status(500).json({ error: 'Error del servidor' });
        }
}

export async function ObtenerUsuarios(req, res) {
        try {
                const query = 'SELECT nombre, apellido, moneda FROM usuarios';
                const result = await pool.query(query);

                res.status(200).json(result.rows);
        } catch (error) {
                console.error(error);
                res.status(500).json({ error: 'Error del servidor' });
        }
}

export async function Transaccion(req, res) {
    try {
        const query = 'SELECT numero_de_cuenta, saldo FROM usuarios';
        const result = await pool.query(query);
        const primerUsuario = result.rows[0];
        const saldoDelPrimerUsuario = primerUsuario.saldo;
        console.log(`El saldo del primer usuario es: ${saldoDelPrimerUsuario}`);

        result.rows.forEach(usuario => {
            console.log(`Número de cuenta: ${usuario.numero_de_cuenta}, Saldo: ${usuario.saldo}`);
        });

        res.status(200).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error del servidor' });
    }
}
