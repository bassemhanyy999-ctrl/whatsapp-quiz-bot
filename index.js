const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const client = new Client({ authStrategy: new LocalAuth() });
let scores = {};
let currentQ = {};
const questions = [
  { q: "ما هي عاصمة مصر؟", options: "أ) القاهرة - ب) الجيزة - ج) أسوان", answer: "أ" },
  { q: "كم عدد لاعبي كرة القدم في الملعب؟", options: "أ) 9 - ب) 10 - ج) 11", answer: "ج" },
];
client.on('qr', qr => qrcode.generate(qr, {small: true}));
client.on('ready', () => console.log('البوت شغال ✅'));
client.on('message', async msg => {
  const text = msg.body.trim();
  const chatId = msg.from;
  const user = msg.author || msg.from;
  if (text === '!سؤال') {
    const q = questions[Math.floor(Math.random() * questions.length)];
    currentQ[chatId] = q;
    msg.reply(`📚 سؤال الدفعة:\n\n${q.q}\n${q.options}\n\nجاوب بـ: !جاوب أ`);
  }
  if (text.startsWith('!جاوب')) {
    const ans = text.split(' ')[1];
    const q = currentQ[chatId];
    if (!q) return msg.reply('اكتب !سؤال الأول');
    if (ans === q.answer) {
      scores[user] = (scores[user] || 0) + 1;
      msg.reply(`✅ صح يا وحش! نقاطك: ${scores[user]}`);
    } else { msg.reply(`❌ غلط، الصح: ${q.answer}`); }
    currentQ[chatId] = null;
  }
  if (text === '!نقاطي') msg.reply(`نقاطك: ${scores[user] || 0}`);
});
client.initialize();
