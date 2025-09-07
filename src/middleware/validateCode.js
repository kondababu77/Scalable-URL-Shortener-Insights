export default function validateCode(req, res, next) {
  const code = req.params.code || req.body.customCode || req.body.code;
  if (code && !/^[0-9A-Za-z_-]{3,64}$/.test(code)) {
    return res.status(400).json({ error: 'invalid code format' });
  }
  next();
}
