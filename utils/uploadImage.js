const cloudinary = require("../config/cloudinary");

const uploadImage = (buffer) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "jewelry-products",
          // Auto-optimize on upload so new images are smaller/faster to deliver.
          transformation: [
            { width: 1600, height: 1600, crop: "limit", fetch_format: "auto", quality: "auto:good" },
          ],
        },
        (err, result) => {
          if (err) return reject(err);
          resolve(result);
        }
      )
      .end(buffer);
  });
};

module.exports = uploadImage;
