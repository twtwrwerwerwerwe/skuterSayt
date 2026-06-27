import TelegramBot from 'node-telegram-bot-api';
import prisma from '../config/prisma.js';

let bot = null;

export const initBot = () => {
  if (!process.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN === 'your-telegram-bot-token') {
    console.log('⚠️  Telegram bot token not configured, skipping bot initialization');
    return;
  }

  bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });

  bot.on('callback_query', async (query) => {
    const { data, message } = query;
    const [action, orderId] = data.split(':');

    try {
      const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { items: { include: { product: true } } }
      });

      if (!order) {
        await bot.answerCallbackQuery(query.id, { text: 'Order not found' });
        return;
      }

      if (action === 'accept') {
        await prisma.order.update({
          where: { id: orderId },
          data: { status: 'ACCEPTED' }
        });

        // Decrease stock
        for (const item of order.items) {
          await prisma.product.update({
            where: { id: item.productId },
            data: {
              quantity: { decrement: item.quantity },
              sold: { increment: item.quantity }
            }
          });

          // Check if out of stock
          const updated = await prisma.product.findUnique({ where: { id: item.productId } });
          if (updated.quantity <= 0) {
            const chatId = process.env.TELEGRAM_CHAT_ID;
            if (chatId) {
              await bot.sendMessage(chatId, `⚠️ "${updated.name}" mahsuloti tugadi!`);
            }
          }
        }

        // Update bestseller status
        await updateBestsellers();

        await bot.editMessageText(
          `${message.text}\n\n✅ Buyurtma qabul qilindi`,
          { chat_id: message.chat.id, message_id: message.message_id }
        );
        await bot.answerCallbackQuery(query.id, { text: '✅ Buyurtma qabul qilindi!' });

      } else if (action === 'reject') {
        await prisma.order.update({
          where: { id: orderId },
          data: { status: 'REJECTED' }
        });

        await bot.editMessageText(
          `${message.text}\n\n❌ Buyurtma rad etildi`,
          { chat_id: message.chat.id, message_id: message.message_id }
        );
        await bot.answerCallbackQuery(query.id, { text: '❌ Buyurtma rad etildi!' });
      }
    } catch (err) {
      console.error('Telegram callback error:', err);
      await bot.answerCallbackQuery(query.id, { text: 'Error processing order' });
    }
  });

  console.log('🤖 Telegram bot initialized');
  return bot;
};

export const sendOrderToTelegram = async (order, items) => {
  if (!bot || !process.env.TELEGRAM_CHAT_ID) return null;

  const chatId = process.env.TELEGRAM_CHAT_ID;

  let text = `🏍️ *YANGI BUYURTMA* 🏍️\n\n`;
  text += `👤 *Mijoz:* ${order.firstName} ${order.lastName}\n`;
  text += `📞 *Telefon:* ${order.phone}\n`;
  text += `📍 *Manzil:* ${order.address}\n\n`;
  text += `📦 *Mahsulotlar:*\n`;

  for (const item of items) {
    text += `• ${item.product.name} x${item.quantity} — ${(item.price * item.quantity).toLocaleString()} so'm\n`;
  }

  text += `\n💰 *Jami:* ${order.totalPrice.toLocaleString()} so'm\n`;
  text += `🕐 *Vaqt:* ${new Date().toLocaleString('uz-UZ')}`;

  const keyboard = {
    inline_keyboard: [[
      { text: '✅ Qabul qilish', callback_data: `accept:${order.id}` },
      { text: '❌ Rad etish', callback_data: `reject:${order.id}` }
    ]]
  };

  try {
    // Send photo of first product if available
    const firstItem = items[0];
    if (firstItem?.product?.images?.[0]) {
      const imageUrl = firstItem.product.images[0];
      if (imageUrl.startsWith('http')) {
        const msg = await bot.sendPhoto(chatId, imageUrl, {
          caption: text,
          parse_mode: 'Markdown',
          reply_markup: keyboard
        });
        return msg.message_id;
      }
    }

    const msg = await bot.sendMessage(chatId, text, {
      parse_mode: 'Markdown',
      reply_markup: keyboard
    });
    return msg.message_id;
  } catch (err) {
    console.error('Telegram send error:', err);
    return null;
  }
};

const updateBestsellers = async () => {
  // Find top 3 by sold count
  const topProducts = await prisma.product.findMany({
    orderBy: { sold: 'desc' },
    take: 3,
    select: { id: true }
  });
  const topIds = topProducts.map(p => p.id);

  await prisma.product.updateMany({
    where: { id: { in: topIds } },
    data: { isBestseller: true }
  });

  await prisma.product.updateMany({
    where: { id: { notIn: topIds } },
    data: { isBestseller: false }
  });
};

export { bot };
