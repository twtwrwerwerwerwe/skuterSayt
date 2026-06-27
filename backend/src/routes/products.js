import express from 'express';
import prisma from '../config/prisma.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all products (public)
router.get('/', async (req, res) => {
  try {
    const { search, sort, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {};
    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }

    let orderBy = { createdAt: 'desc' };
    if (sort === 'price_asc') orderBy = { price: 'asc' };
    if (sort === 'price_desc') orderBy = { price: 'desc' };
    if (sort === 'popular') orderBy = { sold: 'desc' };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: parseInt(limit),
        include: { installmentPlans: true }
      }),
      prisma.product.count({ where })
    ]);

    res.json({ success: true, products, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await prisma.product.findFirst({
      where: {
        OR: [{ id: req.params.id }, { slug: req.params.id }]
      },
      include: {
        installmentPlans: true,
        reviews: { orderBy: { createdAt: 'desc' } }
      }
    });

    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    // Get similar products
    const similar = await prisma.product.findMany({
      where: { id: { not: product.id } },
      take: 4,
      orderBy: { sold: 'desc' },
      include: { installmentPlans: true }
    });

    res.json({ success: true, product, similar });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create product (admin)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const {
      name, description, price, quantity, images,
      enginePower, country, maxSpeed, tireSize,
      paymentMethods, installmentPlans
    } = req.body;

    const slug = name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      + '-' + Date.now();

    const product = await prisma.product.create({
      data: {
        name, slug, description,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        images: images || [],
        enginePower, country, maxSpeed, tireSize,
        paymentMethods: paymentMethods || ['cash', 'card'],
        installmentPlans: installmentPlans ? {
          create: installmentPlans.map(p => ({
            months: parseInt(p.months),
            monthly: parseFloat(p.monthly)
          }))
        } : undefined
      },
      include: { installmentPlans: true }
    });

    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update product (admin)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const { installmentPlans, ...data } = req.body;

    if (data.price) data.price = parseFloat(data.price);
    if (data.quantity) data.quantity = parseInt(data.quantity);

    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        ...data,
        installmentPlans: installmentPlans ? {
          deleteMany: {},
          create: installmentPlans.map(p => ({
            months: parseInt(p.months),
            monthly: parseFloat(p.monthly)
          }))
        } : undefined
      },
      include: { installmentPlans: true }
    });

    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Delete product (admin)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update inventory
router.patch('/:id/inventory', authenticate, isAdmin, async (req, res) => {
  try {
    const { delta } = req.body; // +1 or -1
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: { quantity: { increment: delta } }
    });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Create/update promotion
router.post('/:id/promotion', authenticate, isAdmin, async (req, res) => {
  try {
    const { newPrice, bonusItem, bonusImage, expiresAt } = req.body;

    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        isPromotion: true,
        promoPrice: parseFloat(newPrice),
        promoBonus: bonusItem || null,
        promoBonusImage: bonusImage || null,
        promoExpiresAt: new Date(expiresAt)
      }
    });

    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Remove promotion
router.delete('/:id/promotion', authenticate, isAdmin, async (req, res) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        isPromotion: false,
        promoPrice: null,
        promoBonus: null,
        promoBonusImage: null,
        promoExpiresAt: null
      }
    });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
