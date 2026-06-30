export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Метод запрещен');

  const { service, carModel, carVin, date, time } = req.body;
  const botToken = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  const message = `🔔 *Новая заявка с сайта!*\n\n🛠 Услуга: ${service}\n🚗 Авто: ${carModel}\n🔢 Госномер/VIN: ${carVin || 'Не указан'}\n📅 Дата: ${date}\n⏰ Время: ${time || 'Не указано'}`;

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'Markdown' })
    });
    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'Ошибка' });
  }
}