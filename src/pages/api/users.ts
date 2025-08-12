import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';
import { connectToDatabase } from '../../utils/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        const userId = verifyToken(req);
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ id: userId });

        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json({ user });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    case 'POST':
      try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
          return res.status(400).json({ error: 'All fields are required' });
        }

        const db = await connectToDatabase();
        const existingUser = await db.collection('users').findOne({ email });

        if (existingUser) {
          return res.status(409).json({ error: 'User already exists' });
        }

        const password_hash = await bcrypt.hash(password, 10);
        const result = await db.collection('users').insertOne({ username, email, password_hash });

        res.status(201).json({ userId: result.insertedId });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}