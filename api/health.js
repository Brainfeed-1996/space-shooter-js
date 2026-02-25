export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    repo: 'space-shooter-js',
    timestamp: new Date().toISOString()
  });
}
