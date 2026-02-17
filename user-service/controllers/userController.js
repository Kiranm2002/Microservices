import User from "../models/User.js";
import axios from "axios";

export const registerUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    // call media service
    const mediaResponse = await axios.post(
      "http://media-service:5000/api/media/upload",
      { image: req.body.image }
    );

    const user = await User.create({
      name,
      email,
      profilePic: mediaResponse.data.imageUrl
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
