
const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload image' });
  }

  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.status(201).json({ url: fileUrl, filename: req.file.filename });
};

module.exports = { uploadImage };
