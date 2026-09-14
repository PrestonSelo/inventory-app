const queries = require("../db/queries");

exports.instrumentHomeGet = async (req, res) => {
	const instruments = await queries.getAllInstruments();
	res.render("instrument", { title: "Instruments", instruments });
};

exports.instrumentNewGet = (req, res) => {
	res.render("instrument", { title: "Add" });
};

exports.instrumentEditGet = async (req, res) => {
	const instrument = await queries.getInstrument(req.params.id);
	const families = await queries.getAllFamilies();

	res.render("editInstrument", {
		title: "Edit",
		instrument,
		id: req.params.id,
		families,
	});
};

exports.instrumentEditPost = async (req, res) => {
	const {
		instrumentName,
		instrumentFamily,
		instrumentPrice,
		instrumentQuantity,
	} = req.body;

	const instrument = await queries.editInstrument(
		instrumentName,
		instrumentFamily,
		instrumentPrice,
		instrumentQuantity,
		req.params.id,
	);

	res.redirect("/instrument");
};

exports.instrumentDeleteGet = (req, res) => {
	res.render("deleteInstrument", { title: "Delete", id: req.params.id });
};

exports.instrumentDeletePost = async (req, res) => {
	const deleted = await queries.deleteInstrument(req.params.id);

	// Error handling to be added

	res.redirect("/instrument");
};
