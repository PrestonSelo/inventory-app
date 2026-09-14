const pool = require("./pool");

// Instrument functions

async function getAllInstruments() {
	const { rows } = await pool.query(`
		SELECT instruments.*, families.family AS family
		FROM instruments
		JOIN families ON instruments.family_id = families.id
    `);
	return rows;
}

async function deleteInstrument(id) {
	const { rows } = await pool.query(
		`
		DELETE FROM instruments 
		WHERE id=$1
	`,
		[id],
	);

	return rows[0];
}

async function getInstrumentsByFamily(id) {
	const { rows } = await pool.query(
		`SELECT * FROM instruments
		WHERE family_id=$1`,
		[id],
	);

	return rows;
}

async function getInstrument(id) {
	const { rows } = await pool.query(
		`
		SELECT * FROM instruments 
		WHERE id=$1`,
		[id],
	);

	return rows[0];
}

async function editInstrument(name, family, price, quantity, id) {
	const { rows } = await pool.query(
		`UPDATE instruments
		SET instrument=$1, family_id=$2, price=$3, quantity=$4
		WHERE id=$5`,
		[name, family, price, quantity, id],
	);

	return rows[0];
}

// Family functions

async function getAllFamilies() {
	const { rows } = await pool.query(`
		SELECT * FROM families
	`);

	return rows;
}

async function addFamily(family) {
	const { rows } = await pool.query(
		`
		INSERT INTO families (family)
		VALUES ($1)
	`,
		[family],
	);

	return rows[0];
}

async function deleteFamily(id) {
	await pool.query("DELETE FROM instruments WHERE family_id = $1", [id]);

	const { rows } = await pool.query(
		`
		DELETE FROM families 
		WHERE id=$1
	`,
		[id],
	);

	return rows[0];
}

async function getFamily(id) {
	const { rows } = await pool.query(
		`
		SELECT * FROM families
		WHERE id=$1`,
		[id],
	);

	return rows[0];
}

module.exports = {
	getAllInstruments,
	deleteInstrument,
	getInstrumentsByFamily,
	getInstrument,
	editInstrument,
	getAllFamilies,
	addFamily,
	deleteFamily,
	getFamily,
};
