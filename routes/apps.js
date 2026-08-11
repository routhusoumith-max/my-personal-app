const express = require("express");

const App = require("../models/App");
const auth = require("../middleware/auth");

const router = express.Router();

// Get all apps
router.get("/", auth, async (req, res) => {
  try {
    const apps = await App.find({
      user: req.userId,
    }).sort({
      createdAt: -1,
    });

    res.json(apps);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get apps",
    });
  }
});

// Add app
router.post("/", auth, async (req, res) => {
  try {
    const {
      name,
      description,
      url,
      githubUrl,
      icon,
      category,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "App name is required",
      });
    }

    const app = await App.create({
      user: req.userId,
      name,
      description,
      url,
      githubUrl,
      icon,
      category,
    });

    res.status(201).json(app);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create app",
    });
  }
});

// Update app
router.put("/:id", auth, async (req, res) => {
  try {
    const app = await App.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!app) {
      return res.status(404).json({
        message: "App not found",
      });
    }

    res.json(app);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update app",
    });
  }
});

// Delete app
router.delete("/:id", auth, async (req, res) => {
  try {
    const app = await App.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!app) {
      return res.status(404).json({
        message: "App not found",
      });
    }

    res.json({
      message: "App deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete app",
    });
  }
});

// Favorite
router.patch("/:id/favorite", auth, async (req, res) => {
  try {
    const app = await App.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!app) {
      return res.status(404).json({
        message: "App not found",
      });
    }

    app.favorite = !app.favorite;

    await app.save();

    res.json(app);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update favorite",
    });
  }
});

module.exports = router;