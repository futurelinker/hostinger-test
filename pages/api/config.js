export default function handler(req, res) {
  res.status(200).json({
    message: 'Server-side environment variables',
    secretKeyExists: !!process.env.SECRET_API_KEY,
    secretKeyPreview: process.env.SECRET_API_KEY 
      ? process.env.SECRET_API_KEY.substring(0, 4) + '****' 
      : 'not set',
    nodeEnv: process.env.NODE_ENV
  });
}
