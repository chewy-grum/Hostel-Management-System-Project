const Visitor = require("../models/visitorModel");

// Get All Visitors
exports.getVisitors = (req, res) => {
    Visitor.getAllVisitors((err, result) => {

        if (err) {
            return res.status(500).json(err);
        }
        res.json(result);
    });
};


// Add Visitor
exports.addVisitor = (req, res) => {
    const visitorData = req.body;

    Visitor.addVisitor(visitorData, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Visitor added successfully",
            result,
        });
    });
};


// Update Exit Time
exports.updateExitTime = (req, res) => {
    const { id } = req.params;
    const { exitTime } = req.body;

    Visitor.updateExitTime(
        id,
        exitTime,
        (err, result) => {
            if (err) {

                return res.status(500).json({
                    error: "Failed to update exit time",
                });
            }

            res.json({
                message:
                    "Exit time updated successfully",
            });
        }
    );
};