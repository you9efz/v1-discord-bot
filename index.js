const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('ready', () => {
  console.log(`✅ Bot is ready as ${client.user.tag}`);
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  if (message.content.trim() === 'ص') {
    message.reply('اللهم صل على سيدنا محمد ﷺ');
  }

  if (message.content.trim() === '!v1') {
    message.reply('حياك يالشيخ انا بوت');
  }

  if (message.content.trim() === '!startup') {
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle('مرحبا بك في سيرفر V1')
      .setDescription('شكرًا لانضمامك في سيرفر V1 الرسمي\nيمكنك مشاهدة جميع القوانين والأنظمة')
      .setImage('https://cdn.discordapp.com/attachments/1398025604934270976/1401531908420276275/9a83813b-38bf-4184-9394-4596416fb964.jpg')
      .setThumbnail('https://cdn.discordapp.com/attachments/1398025604934270976/1401531920654929920/LogoAnimation-ezgif.com-video-to-gif-converter_1.gif')
      .setFooter({ text: 'صنع بواسطة فريق V1' });

    await message.channel.send({ embeds: [embed] });
  }

  if (message.content.trim() === '!socials') {
    const embed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle('تابعنا على وسائل التواصل الاجتماعي')
      .setDescription('📱 روابط التواصل الرسمية لفريق V1')
      .setThumbnail('https://cdn.discordapp.com/attachments/1398025604934270976/1401519414339436544/LogoAnimation-ezgif.com-video-to-gif-converter_1.gif');

    const buttons = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel('Instagram')
        .setStyle(ButtonStyle.Link)
        .setEmoji('📸')
        .setURL('https://instagram.com/V1store_q8'),

      new ButtonBuilder()
        .setLabel('Twitter')
        .setStyle(ButtonStyle.Link)
        .setEmoji('🐦')
        .setURL('https://twitter.com/v1_kwt'),

      new ButtonBuilder()
        .setLabel('TikTok')
        .setStyle(ButtonStyle.Link)
        .setEmoji('🎵')
        .setURL('https://tiktok.com/@v1.kwt'),

      new ButtonBuilder()
        .setLabel('WhatsApp')
        .setStyle(ButtonStyle.Link)
        .setEmoji('🟢')
        .setURL('https://whatsapp.com/channel/0029VatMsFIIt5rzzeZQ2D0j')
    );

    await message.channel.send({
      embeds: [embed],
      components: [buttons]
    });
  }

  if (message.content.trim() === '!rules') {
    const rulesEmbed = new EmbedBuilder()
      .setColor(0x8000ff)
      .setTitle('📜 قوانين السيرفر')
      .setDescription(`
**1.** احترام جميع الأعضاء والآراء  
**2.** يمنع النشر لأي شيء خارجي (سيرفرات، قنوات، حسابات ...)  
**3.** يمنع السب أو التحريض على المشاكل  
**4.** يمنع مضايقة الآخرين حتى لو على سبيل المزاح  
**5.** يمنع نشر تحذيرات الإدارة أو محتوى التذاكر  
**6.** عدم إزعاج الإدارة إلا للضرورة  
**7.** يمنع التطرق لمواضيع خارجة عن الآداب  
**8.** يمنع طلب المال أو أي شيء مشابه  
**9.** يمنع النقاش في السياسة، الدين، أو العرق  
**10.** يمنع وضع صورة أو اسم غير لائق  
**11.** يمنع إعطاء حسابك لغيرك  
**12.** يمنع البيع والشراء أو الترويج  
**13.** يمنع السبام بجميع أشكاله  
**14.** يمنع التشفير أو الإهانات المبطنة (مثل: عمك، طفل...)  

**ملاحظات**:  
- لسنا مسؤولين عن مشاكل خارج السيرفر  
- لسنا مسؤولين عن من لم يقرأ القوانين
      `)
      .setFooter({ text: 'إدارة V1' });

    await message.channel.send({ embeds: [rulesEmbed] });

    await message.channel.send({ content: '```diff\n+ ما يَلفِظُ مِن قَولٍ إِلَّا لَدَيهِ رَقِيبٌ عَتِيدٌ\n```' });
  }
});

client.login(process.env.TOKEN);
