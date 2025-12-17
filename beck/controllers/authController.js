import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

const sanitizeUser = (userDocument) => {
  if (!userDocument) {
    return null;
  }

  if (typeof userDocument.toSafeObject === 'function') {
    const safe = userDocument.toSafeObject();
    return { ...safe, role: safe.role ?? 'user' };
  }

  const { password, __v, ...rest } = userDocument;
  return { ...rest, role: rest.role ?? 'user' };
};

export const register = async (req, res) => {
  try {
    const {
      firstName: rawFirstName,
      lastName: rawLastName,
      phone: rawPhone,
      email: rawEmail,
      password,
      role,
    } = req.body;

    const firstName = rawFirstName?.trim();
    const lastName = rawLastName?.trim();
    const phone = rawPhone?.trim();
    const email = rawEmail?.trim().toLowerCase();

    if (!firstName || !lastName || !phone || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const name = `${firstName} ${lastName}`.trim();
    const assignedRole = role === 'admin' ? 'admin' : 'user';

    const user = await User.create({
      firstName,
      lastName,
      name,
      phone,
      email,
      role: assignedRole,
      password: hashedPassword,
    });

    const token = createToken(user._id);
    const safeUser = sanitizeUser(user);

    return res.status(201).json({
      message: 'Utilisateur inscrit avec succès.',
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ message: "Erreur serveur lors de l'inscription." });
  }
};

export const login = async (req, res) => {
  try {
    const rawEmail = req.body.email;
    const { password } = req.body;
    const email = rawEmail?.trim().toLowerCase();

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe sont requis.' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ message: 'Identifiants invalides.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Identifiants invalides.' });
    }

    const token = createToken(user._id);
    const safeUser = sanitizeUser(user);

    return res.json({
      message: 'Connexion réussie.',
      token,
      user: safeUser,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
};
