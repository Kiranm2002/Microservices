import { s3 } from "../config/s3.js";

export const uploadImage = async (req, res) => {
  const { image } = req.body;

  const buffer = Buffer.from(image, "base64");

  const params = {
    Bucket: "your-bucket-name",
    Key: Date.now().toString(),
    Body: buffer,
    ContentEncoding: "base64",
    ContentType: "image/jpeg"
  };

  try {
    const data = await s3.upload(params).promise();
    res.json({ imageUrl: data.Location });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
