import crypto from 'crypto';

// ── キーワード自動応答マップ ──────────────────────────────
const KEYWORD_REPLIES = {
  予約:    '🗓️ ご予約はこちらから！\nhttps://your-booking-url.com\n\nご不明点はお気軽にメッセージください✨',
  よやく:  '🗓️ ご予約はこちらから！\nhttps://your-booking-url.com\n\nご不明点はお気軽にメッセージください✨',
  料金:    '💇 料金のご案内です！\n\n✂️ カット ¥5,500〜\n🎨 カラー ¥8,800〜\n✨ トリートメント ¥3,300〜\n💫 カット＋カラー ¥13,200〜\n\n詳細はこちら👉 https://your-menu-url.com',
  りょうきん: '💇 料金のご案内です！\n\n✂️ カット ¥5,500〜\n🎨 カラー ¥8,800〜\n✨ トリートメント ¥3,300〜\n💫 カット＋カラー ¥13,200〜\n\n詳細はこちら👉 https://your-menu-url.com',
  値段:    '💇 料金のご案内です！\n\n✂️ カット ¥5,500〜\n🎨 カラー ¥8,800〜\n✨ トリートメント ¥3,300〜\n💫 カット＋カラー ¥13,200〜\n\n詳細はこちら👉 https://your-menu-url.com',
  メニュー: '✂️ Bella Salonのメニューはこちら！\nカット / カラー / パーマ / トリートメント\n\n👉 https://your-menu-url.com',
  クーポン: '🎁 お得なクーポンをプレゼント！\n\n【初回限定】カット20%OFF\nクーポンコード：BELLA2024\n\nご予約時にこのメッセージをご提示ください✨\n有効期限：1ヶ月',
  coupon:  '🎁 お得なクーポンをプレゼント！\n\n【初回限定】カット20%OFF\nクーポンコード：BELLA2024\n\nご予約時にこのメッセージをご提示ください✨\n有効期限：1ヶ月',
  営業時間: '🕐 営業時間のご案内\n\n月〜土：10:00〜20:00\n日・祝：10:00〜18:00\n定休日：毎週月曜日\n\nご予約はこちら👉 https://your-booking-url.com',
  時間:    '🕐 営業時間のご案内\n\n月〜土：10:00〜20:00\n日・祝：10:00〜18:00\n定休日：毎週月曜日\n\nご予約はこちら👉 https://your-booking-url.com',
  場所:    '📍 Bella Salonへのアクセス\n\n〒XXX-XXXX\n東京都〇〇区〇〇1-2-3\n〇〇駅 徒歩3分\n\nGoogleマップ👉 https://maps.google.com',
  アクセス: '📍 Bella Salonへのアクセス\n\n〒XXX-XXXX\n東京都〇〇区〇〇1-2-3\n〇〇駅 徒歩3分\n\nGoogleマップ👉 https://maps.google.com',
  住所:    '📍 Bella Salonへのアクセス\n\n〒XXX-XXXX\n東京都〇〇区〇〇1-2-3\n〇〇駅 徒歩3分\n\nGoogleマップ👉 https://maps.google.com',
  スタイリスト: '👩‍💼 スタイリスト紹介はこちら✨\n\n各スタッフのプロフィール・得意スタイルをご確認いただけます。\nご指名予約もお受けしています！\n\n👉 https://your-stylist-url.com',
  担当:    '👩‍💼 スタイリスト紹介はこちら✨\n\n各スタッフのプロフィール・得意スタイルをご確認いただけます。\nご指名予約もお受けしています！\n\n👉 https://your-stylist-url.com',
  キャンセル: '📩 ご予約のキャンセル・変更について\n\nご予約日の前日17時までにご連絡ください。\n\nこのトークへメッセージいただくか、\nお電話でもご対応可能です。\n📞 03-XXXX-XXXX',
  ポイント: '💳 ポイント残高の確認はこちら\n\n来店1回につき100ポイント付与！\n1,000ポイントで500円分の割引に使えます✨\n\n👉 https://your-member-url.com',
};

// デフォルト返信（キーワード未一致）
const DEFAULT_REPLY = '😊 メッセージありがとうございます！\n\nスタッフが確認次第、営業時間内（1時間以内）にご返信いたします。\n\nお急ぎの場合はお電話を📞\n03-XXXX-XXXX';

// ウェルカムメッセージ（友だち追加時）
const WELCOME_MESSAGE = `✨ Bella Salon 公式LINEへようこそ！✨

はじめましての方に【初回限定クーポン】をプレゼント🎁
クーポンコード：BELLA2024
カット20%OFFでご利用いただけます！

下のメニューからご予約・各種ご案内をご確認ください👇`;

// ── 署名検証 ──────────────────────────────────────────────
function verifySignature(body, signature) {
  const secret = process.env.LINE_CHANNEL_SECRET;
  const hash = crypto
    .createHmac('SHA256', secret)
    .update(body)
    .digest('base64');
  return hash === signature;
}

// ── LINEへ返信 ────────────────────────────────────────────
async function replyMessage(replyToken, text) {
  await fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [{ type: 'text', text }],
    }),
  });
}

// ── キーワード判定 ────────────────────────────────────────
function getReply(text) {
  for (const [keyword, reply] of Object.entries(KEYWORD_REPLIES)) {
    if (text.includes(keyword)) return reply;
  }
  return DEFAULT_REPLY;
}

// ── メインハンドラ ────────────────────────────────────────
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('Bella Salon LINE Bot is running!');
  }

  // 生のbodyを取得して署名検証
  const rawBody = JSON.stringify(req.body);
  const signature = req.headers['x-line-signature'];
  if (!verifySignature(rawBody, signature)) {
    return res.status(401).send('Invalid signature');
  }

  const events = req.body.events || [];

  for (const event of events) {
    // 友だち追加イベント
    if (event.type === 'follow') {
      await replyMessage(event.replyToken, WELCOME_MESSAGE);
      continue;
    }

    // テキストメッセージイベント
    if (event.type === 'message' && event.message.type === 'text') {
      const userText = event.message.text;
      const reply = getReply(userText);
      await replyMessage(event.replyToken, reply);
    }
  }

  return res.status(200).send('OK');
}
