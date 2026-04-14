export default function adminAuth(req, res, next) {
  const email = req.headers["admin-email"];

  if (email !== "kanavverma6091@gmail.com") {
    return res.status(403).json({
      msg: "Access denied"
    });
  }

  next();
}