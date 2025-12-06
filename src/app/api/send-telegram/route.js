import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone } = body;

    const transporter = nodemailer.createTransport({
      host: 'smtp.yandex.ru',
      port: 465,
      secure: true,
      auth: {
        user: 'alfaprojectAP2@yandex.ru',
        pass: 'bzjyittdqrnxlmfj', // НЕ обычный пароль!
      },
    });

    const mailOptions = {
      from: '"Заявка с сайта" <alfaprojectAP2@yandex.ru>',
      to: 'alfaprojectAP2@yandex.ru',
      subject: 'Новая заявка с сайта',
      text: `Имя: ${name}\nТелефон: ${phone}`,
      html: `
        <h2>📌 Новая заявка с сайта</h2>
        <p><b>Имя:</b> ${name}</p>
        <p><b>Телефон:</b> ${phone}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: 'Заявка отправлена!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Ошибка отправки:', error);
    return new Response(JSON.stringify({ success: false, message: 'Ошибка при отправке заявки' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}