import express from 'express';
import prisma from '../config/prisma.js';
import { authenticate, isAdmin } from '../middleware/auth.js';
import { sendOrderToTelegram } from '../utils/telegram.js';

const router = express.Router();

// Create order (public)
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, phone, address, items } = req.body;

    if (!firstName || !lastName || !phone || !address || !items?.length) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    // Get product details
    const productIds = items.map(i => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } }
    });

    const orderItems = items.map(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.isPromotion && product.promoPrice ? product.promoPrice : product.price
      };
    });

    const totalPrice = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    // Increment cart count for products
    await Promise.all(items.map(item =>
      prisma.product.update({
        where: { id: item.productId },
        data: { cartCount: { increment: 1 } }
      })
    ));

    const order = await prisma.order.create({
      data: {
        firstName, lastName, phone, address, totalPrice,
        items: { create: orderItems }
      },
      include: { items: { include: { product: true } } }
    });

    // Send to Telegram
    const msgId = await sendOrderToTelegram(order, order.items);
    if (msgId) {
      await prisma.order.update({
        where: { id: order.id },
        data: { telegramMsgId: msgId }
      });
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Get all orders (admin)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const where = status ? { status } : {};

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit)
      }),
      prisma.order.count({ where })
    ]);

    res.json({ success: true, orders, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Update order status (admin)
router.put('/:id/status', authenticate, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: { items: { include: { product: true } } }
    });

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (status === 'ACCEPTED' && order.status !== 'ACCEPTED') {
      // Decrease stock
      for (const item of order.items) {
        await prisma.product.update({
          where: { id: item.productId },
          data: {
            quantity: { decrement: item.quantity },
            sold: { increment: item.quantity }
          }
        });
      }
    }

    const updated = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
      include: { items: { include: { product: true } } }
    });

    res.json({ success: true, order: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
