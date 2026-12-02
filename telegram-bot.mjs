import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

const require = createRequire(import.meta.url);
globalThis.window = {};
require('./agents.js');
const search = window.actAgentSearch.search;
const roles = {developers:'developers', helpers:'helpers', jobs:'jobs', projects:'projects'};
const usage = 'Введите команду и город. После вертикальной черты можно добавить специальность.\n/developers Душанбе | Python\n/helpers Москва\n/jobs Казань | плиточник\n/projects Москва';

export async function reply(message) {
  const [command, ...rest] = String(message).trim().split(/\s+/);
  const role = roles[command.slice(1).split('@')[0]];
  if (typeof role !== 'string') return usage;
  const [city, trade = ''] = rest.join(' ').split('|').map(x => x.trim());
  if (!city || city.length > 80 || trade.length > 120) return usage;
  const result = await search(role, city, trade, AbortSignal.timeout(23000), 'ru');
  if (!result.location) return 'Город не найден. Уточните название.';
  const lines = [result.location.name];
  for (const item of result.items.slice(0, 7)) lines.push(item.title + '\n' + item.href);
  if (result.unavailable) lines.push('Источник временно недоступен.');
  if (!result.items.length && result.source && !result.unavailable) lines.push('Совпадений по запросу нет.');
  for (const link of result.links) lines.push(link.name + '\n' + link.href);
  if (result.source === 'github') lines.push('Город указан в профиле. Готовность к работе уточните у исполнителя.');
  return lines.length > 1 ? lines.join('\n\n').slice(0,4000) : 'Для этого города пока нет подключённых источников.';
}

async function run() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const state = process.env.ACT_BOT_CURSOR;
  if (!token || !state) throw new Error('Set TELEGRAM_BOT_TOKEN and ACT_BOT_CURSOR (private writable file path).');
  async function api(method, body) {
    const response = await fetch('https://api.telegram.org/bot' + token + '/' + method, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body), signal:AbortSignal.timeout(45000)
    });
    if (!response.ok) throw new Error('Telegram HTTP ' + response.status);
    const data = await response.json();
    if (!data.ok) throw new Error('Telegram request failed');
    return data.result;
  }
  let offset = 0;
  try { offset = Number(await fs.readFile(state, 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (!Number.isSafeInteger(offset) || offset < 0) throw new Error('Invalid bot cursor');
  await api('getMe', {});
  for (;;) {
    try {
      const updates = await api('getUpdates', {offset,timeout:30,allowed_updates:['message']});
      for (const update of updates) {
        const message = update.message;
        if (message?.chat.type === 'private' && message.text?.startsWith('/')) {
          let answer;
          try { answer = await reply(message.text); } catch { answer = 'Сервис поиска временно недоступен.'; }
          try { await api('sendMessage',{chat_id:message.chat.id,text:answer,link_preview_options:{is_disabled:true}}); }
          catch (error) { if (error.message !== 'Telegram HTTP 403') throw error; }
        }
        const next = update.update_id + 1;
        await fs.writeFile(state + '.tmp', String(next), {mode:0o600});
        await fs.rename(state + '.tmp', state);
        offset = next;
      }
    } catch { await new Promise(resolve => setTimeout(resolve, 5000)); }
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run().catch(error => { console.error(error.message); process.exitCode = 1; });
}
