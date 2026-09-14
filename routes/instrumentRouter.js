const { Router } = require("express");
const ic = require("../controllers/instrumentController");

const instrumentRouter = Router();

instrumentRouter.get("/", ic.instrumentHomeGet);

instrumentRouter.get("/new", ic.instrumentNewGet);
// instrumentRouter.post("/", ic.instrumentNewPost);

instrumentRouter.get("/:id/edit", ic.instrumentEditGet);
instrumentRouter.post("/:id/edit", ic.instrumentEditPost);

instrumentRouter.get("/:id/delete", ic.instrumentDeleteGet);
instrumentRouter.post("/:id/delete", ic.instrumentDeletePost);

module.exports = instrumentRouter;
