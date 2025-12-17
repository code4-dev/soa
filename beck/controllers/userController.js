import User from '../models/User.js';

const sanitizeUser = (userDocument) => {
  if (!userDocument) {
    return null;
  }

  const { password, __v, ...rest } = userDocument.toObject();
  return { ...rest, role: rest.role ?? 'user' };
};

export const getUsers = async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    const safeUsers = users.map(sanitizeUser);
    return res.json(safeUsers);
  } catch (error) {
    console.error('Get users error:', error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des utilisateurs.' });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const allowedFields = ['firstName', 'lastName', 'name', 'email', 'phone', 'role'];

    const payload = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowedFields.includes(key))
    );

    if (payload.role && !['admin', 'user'].includes(payload.role)) {
      return res.status(400).json({ message: 'Rôle invalide.' });
    }

    if (payload.firstName || payload.lastName) {
      const firstName = payload.firstName ?? req.body.firstName;
      const lastName = payload.lastName ?? req.body.lastName;
      payload.name = `${firstName ?? ''} ${lastName ?? ''}`.trim();
    }

    const user = await User.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable.' });
    }

    return res.json(sanitizeUser(user));
  } catch (error) {
    console.error('Update user error:', error);
    return res.status(500).json({ message: "Erreur lors de la mise à jour de l'utilisateur." });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable.' });
    }

    return res.json({ message: 'Utilisateur supprimé.' });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({ message: "Erreur lors de la suppression de l'utilisateur." });
  }
};
