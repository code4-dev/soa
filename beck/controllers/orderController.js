import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const { Types } = mongoose;

const sanitizeString = (value) => (typeof value === 'string' ? value.trim() : '');

const normalizePaymentMethod = (method) =>
  method === 'cash_on_delivery' ? 'cash_on_delivery' : 'card';

export const createOrder = async (req, res) => {
  try {
    const { items, paymentMethod, contact, shippingAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Le panier est vide.' });
    }

    if (!contact || !contact.name || !contact.email || !contact.phone) {
      return res.status(400).json({ message: 'Les informations de contact sont incomplètes.' });
    }

    if (
      !shippingAddress ||
      !shippingAddress.line1 ||
      !shippingAddress.city ||
      !shippingAddress.postalCode ||
      !shippingAddress.country
    ) {
      return res.status(400).json({ message: 'Les informations de livraison sont incomplètes.' });
    }

    const orderItems = [];
    const inventoryUpdates = [];
    let computedTotal = 0;

    for (const item of items) {
      const quantity = Number(item?.quantity ?? 0);
      if (!Number.isFinite(quantity) || quantity <= 0) {
        return res.status(400).json({ message: 'Article de panier invalide.' });
      }

      let productDoc = null;

      if (item?.productId && Types.ObjectId.isValid(item.productId)) {
        productDoc = await Product.findById(item.productId).select(
          'name price stock imageUrl'
        );
      }

      if (productDoc) {
        if (productDoc.stock < quantity) {
          return res
            .status(400)
            .json({ message: `Stock insuffisant pour ${productDoc.name}.` });
        }

        orderItems.push({
          product: productDoc._id,
          name: productDoc.name,
          price: productDoc.price,
          quantity,
          imageUrl: productDoc.imageUrl,
        });

        inventoryUpdates.push({ id: productDoc._id, quantity });
        computedTotal += productDoc.price * quantity;
        continue;
      }

      const fallbackName = sanitizeString(item?.name ?? '');
      const fallbackPrice = Number(item?.price ?? 0);
      const fallbackImage = sanitizeString(item?.imageUrl ?? '');

      if (!fallbackName || !Number.isFinite(fallbackPrice) || fallbackPrice < 0) {
        return res.status(400).json({ message: 'Article de panier invalide.' });
      }

      orderItems.push({
        product: null,
        name: fallbackName,
        price: fallbackPrice,
        quantity,
        imageUrl: fallbackImage,
      });

      computedTotal += fallbackPrice * quantity;
    }

    const method = normalizePaymentMethod(paymentMethod);
    const paymentStatus = method === 'card' ? 'paid' : 'pending';

    const order = await Order.create({
      user: req.user?._id ?? null,
      items: orderItems,
      totalAmount: computedTotal,
      payment: {
        method,
        status: paymentStatus,
        transactionId: sanitizeString(req.body?.payment?.transactionId ?? ''),
      },
      contact: {
        name: sanitizeString(contact.name),
        email: sanitizeString(contact.email),
        phone: sanitizeString(contact.phone),
      },
      shippingAddress: {
        line1: sanitizeString(shippingAddress.line1),
        line2: sanitizeString(shippingAddress.line2 ?? ''),
        city: sanitizeString(shippingAddress.city),
        postalCode: sanitizeString(shippingAddress.postalCode),
        country: sanitizeString(shippingAddress.country),
      },
    });

    if (inventoryUpdates.length > 0) {
      await Promise.all(
        inventoryUpdates.map(({ id, quantity }) =>
          Product.findByIdAndUpdate(id, { $inc: { stock: -quantity } })
        )
      );
    }

    return res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    return res
      .status(500)
      .json({ message: 'Erreur lors de la création de la commande.' });
  }
};

export const getOrders = async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    return res
      .status(500)
      .json({ message: 'Erreur lors de la récupération des commandes.' });
  }
};
