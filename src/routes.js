const router = express.Router();

router.get('/health', (req, res) => {
  // Validate request body
  if (!req.body.email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name is required' });
  }