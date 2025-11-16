const express = require("express");
const router = express.Router();
const teamController = require("../controllers/team.controller");

// Create team
router.post("/", teamController.createTeam);

// Get all teams
router.get("/", teamController.getTeams);

// Add member to team
router.post("/:id/members", teamController.addMember);

//Get team by Id
router.get("/:id", teamController.getTeamById);

module.exports = router;
