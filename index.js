import {Telegraf} from 'telegraf';
const token=process.env.BOT_TOKEN;
if(!token){console.log('BOT_TOKEN missing: bot disabled');process.exit(0)}
const bot=new Telegraf(token);
bot.start(ctx=>ctx.reply('🐍 Добро пожаловать в SNAKE ONLINE!',{reply_markup:{inline_keyboard:[[{text:'Играть',web_app:{url:process.env.WEBAPP_URL}}]]}}));
bot.command('shop',ctx=>ctx.reply('Магазин скинов открой в игре. Оплата косметических предметов Stars подключается через серверный invoice flow.'));
bot.launch();console.log('SNAKE ONLINE bot started');
process.once('SIGINT',()=>bot.stop('SIGINT'));process.once('SIGTERM',()=>bot.stop('SIGTERM'));
