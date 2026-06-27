import express from 'express';
import prisma from '../config/prisma.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Dashboard stats
router.get('/stats', authenticate, isAdmin, async (req, res) => {
  try {
    const [totalProducts, totalOrders, pendingOrders, acceptedOrders, lowStock] = await Promise.all([
      prisma.product.count(),
      prisma.order.count(),
      prisma.order.count({ where: { status: 'PENDING' } }),
      prisma.order.count({ where: { status: 'ACCEPTED' } }),
      prisma.product.findMany({
        where: { quantity: { lte: 3 } },
        select: { id: true, name: true, quantity: true }
      })
    ]);

    const revenue = await prisma.order.aggregate({
      where: { status: 'ACCEPTED' },
      _sum: { totalPrice: true }
    });

    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: { items: { include: { product: true } } }
    });

    const topProducts = await prisma.product.findMany({
      orderBy: { sold: 'desc' },
      take: 5,
      select: { id: true, name: true, sold: true, images: true, price: true }
    });

    res.json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        pendingOrders,
        acceptedOrders,
        revenue: revenue._sum.totalPrice || 0,
        lowStock,
        recentOrders,
        topProducts
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
