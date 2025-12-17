import Product from '../models/Product.js';

export const getProducts = async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des produits.' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;

    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({ message: 'Nom, prix et stock sont obligatoires.' });
    }

    const product = await Product.create(req.body);
    return res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({ message: "Erreur lors de l'ajout du produit." });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: 'Produit introuvable.' });
    }

    return res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({ message: 'Erreur lors de la mise à jour du produit.' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: 'Produit introuvable.' });
    }

    return res.json({ message: 'Produit supprimé.' });
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({ message: 'Erreur lors de la suppression du produit.' });
  }
};
