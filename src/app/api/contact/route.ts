import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, menu, date, message } = await request.json();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    // ================================
    // 📩 1通目：サロンオーナー（あなた）宛て
    // ================================
    const toOwnerOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `【予約申込】${name}様より`,
      text: `
        新しい予約申し込みがありました！
        
        ■お名前: ${name}
        ■メールアドレス: ${email}
        ■ご希望メニュー: ${menu}
        ■ご希望日時: ${date}
        ■ご相談内容:
        ${message}
      `,
    };

    // ================================
    // 📩 2通目：お客様（予約した人）宛て
    // ================================
    const toCustomerOptions = {
      from: process.env.GMAIL_USER,
      to: email, // 👈 フォームに入力されたメールアドレスに送る！
      subject: "【Private Salon Ciel】ご予約のお申し込みありがとうございます",
      text: `
${name} 様

Private Salon Ciel（シエル）です。
この度は、ご予約のお申し込みをいただき誠にありがとうございます。

以下の内容で承りました。
内容を確認次第、スタッフより折り返しご連絡させていただきます。

--------------------------------------------------
■ご希望メニュー: ${menu}
■ご希望日時: ${date}
■ご相談内容:
${message}
--------------------------------------------------

※このメールは自動送信されています。
万が一、身に覚えのない場合はお手数ですが削除をお願いいたします。

━━━━━━━━━━━━━━━━━━━━━━━━━━
Private Salon Ciel
東京都渋谷区神宮前 1-2-3 メゾンCiel 301
Web: http://localhost:3000
━━━━━━━━━━━━━━━━━━━━━━━━━━
      `,
    };

    // 🚀 2通とも送信！
    await transporter.sendMail(toOwnerOptions);   // 自分へ
    await transporter.sendMail(toCustomerOptions); // お客様へ

    return NextResponse.json({ success: true, message: 'メール送信成功！' });
  } catch (error) {
    console.error('メール送信エラー:', error);
    return NextResponse.json({ success: false, message: 'メール送信に失敗しました' }, { status: 500 });
  }
}