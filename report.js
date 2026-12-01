(function () {
  'use strict';

  const day = 86400000;
  const stages = [
    ['lead', 'measure', 'estimate', 'order'],
    ['active', 'done', 'accepted', 'paid']
  ];
  const categories = ['materials', 'labor', 'transport', 'advertising', 'responses', 'other'];
  const strings = {
    report: ['Отчёт', 'Ҳисобот', 'Hisobot'],
    today: ['Сегодня', 'Имрӯз', 'Bugun'],
    week: ['Неделя', 'Ҳафта', 'Hafta'],
    month: ['Месяц', 'Моҳ', 'Oy'],
    custom: ['Свой период', 'Давраи дилхоҳ', 'Tanlangan davr'],
    filters: ['Фильтры', 'Полояндаҳо', 'Filtrlar'],
    team: ['Команда', 'Гурӯҳ', 'Jamoa'],
    country: ['Страна', 'Кишвар', 'Mamlakat'],
    city: ['Город', 'Шаҳр', 'Shahar'],
    object: ['Объект', 'Иншоот', 'Obyekt'],
    channel: ['Канал', 'Манбаъ', 'Kanal'],
    currency: ['Валюта', 'Асъор', 'Valyuta'],
    any: ['Все', 'Ҳама', 'Hammasi'],
    from: ['Начало периода', 'Оғози давра', 'Davr boshi'],
    to: ['Конец периода', 'Поёни давра', 'Davr oxiri'],
    previous: ['Предыдущий равный период', 'Давраи баробари пешина', 'Oldingi teng davr'],
    updated: ['Пересчитано', 'Аз нав ҳисоб шуд', 'Qayta hisoblandi'],
    income: ['Поступило', 'Ворид шуд', 'Tushum'],
    expenses: ['Расходы', 'Хароҷот', 'Xarajatlar'],
    debt: ['Осталось получить', 'Бақияи пардохт', 'Olinadigan qoldiq'],
    active: ['Объекты в работе', 'Иншооти фаъол', 'Faol obyektlar'],
    net: ['Денежный результат', 'Натиҷаи пулӣ', 'Pul natijasi'],
    excess: ['Переплата', 'Пардохти барзиёд', 'Ortiqcha to‘lov'],
    trend: ['Движение денег', 'Гардиши маблағ', 'Pul oqimi'],
    expenseMix: ['Расходы по категориям', 'Хароҷот аз рӯи гурӯҳ', 'Xarajatlar toifalar bo‘yicha'],
    plans: ['Факт и план', 'Натиҷа ва нақша', 'Natija va reja'],
    planIncome: ['План поступлений', 'Нақшаи воридот', 'Tushum rejasi'],
    planExpenses: ['План расходов', 'Нақшаи хароҷот', 'Xarajatlar rejasi'],
    noBase: ['Нет базы', 'Асоси ҳисоб нест', 'Hisoblash uchun asos yo‘q'],
    overBudget: ['Перерасход', 'Аз нақша зиёд', 'Rejadan ortiq'],
    leadFlow: ['От обращения до заказа', 'Аз муроҷиат то фармоиш', 'Murojaatdan buyurtmagacha'],
    workFlow: ['От работы до оплаты', 'Аз кор то пардохт', 'Ishdan to‘lovgacha'],
    lead: ['Обращение', 'Муроҷиат', 'Murojaat'],
    measure: ['Замер', 'Ченкунӣ', 'O‘lchov'],
    estimate: ['Смета согласована', 'Смета мувофиқа шуд', 'Smeta kelishildi'],
    order: ['Заказ подтверждён', 'Фармоиш тасдиқ шуд', 'Buyurtma tasdiqlandi'],
    done: ['Работа завершена', 'Кор анҷом ёфт', 'Ish yakunlandi'],
    accepted: ['Акт принят', 'Санад қабул шуд', 'Dalolatnoma qabul qilindi'],
    paid: ['Оплачено полностью', 'Пурра пардохт шуд', 'To‘liq to‘landi'],
    partial: ['Частичная оплата', 'Пардохти қисмӣ', 'Qisman to‘lov'],
    overdue: ['Просрочка', 'Таъхир', 'Kechikish'],
    cancelled: ['Отменено', 'Бекор шуд', 'Bekor qilindi'],
    hours: ['Часы работы', 'Соатҳои кор', 'Ish soatlari'],
    quantity: ['Выполненный объём', 'Ҳаҷми иҷрошуда', 'Bajarilgan hajm'],
    unit: ['Единица', 'Воҳид', 'Birlik'],
    teamReport: ['Работа команды', 'Кори гурӯҳ', 'Jamoa ishi'],
    channels: ['Эффективность каналов', 'Самаранокии манбаъҳо', 'Kanallar samarasi'],
    acquisition: ['Стоимость заказа', 'Арзиши ҷалби фармоиш', 'Buyurtma qiymati'],
    ai: ['Работа ИИ', 'Кори зеҳни сунъӣ', 'Sun’iy intellekt faoliyati'],
    checks: ['Последняя проверка источника', 'Санҷиши охирини манбаъ', 'Manbaning oxirgi tekshiruvi'],
    newItems: ['Новые вакансии', 'Ҷойҳои нави кор', 'Yangi ish o‘rinlari'],
    errors: ['Ошибки', 'Хатоҳо', 'Xatolar'],
    pending: ['В ожидании', 'Дар интизорӣ', 'Kutilmoqda'],
    journal: ['Журнал операций', 'Сабти амалиёт', 'Amallar jurnali'],
    add: ['Записать событие', 'Сабти рӯйдод', 'Hodisa qo‘shish'],
    type: ['Вид события', 'Навъи рӯйдод', 'Hodisa turi'],
    date: ['Дата', 'Сана', 'Sana'],
    amount: ['Сумма', 'Маблағ', 'Summa'],
    description: ['Описание', 'Шарҳ', 'Izoh'],
    category: ['Категория', 'Гурӯҳ', 'Toifa'],
    payment: ['Оплата от заказчика', 'Пардохти фармоишгар', 'Buyurtmachidan to‘lov'],
    refund: ['Возврат заказчику', 'Баргардонидани маблағ', 'Pulni qaytarish'],
    expense: ['Оплаченный расход', 'Хароҷоти пардохтшуда', 'To‘langan xarajat'],
    materials: ['Материалы', 'Масолеҳ', 'Materiallar'],
    labor: ['Оплата труда', 'Музди меҳнат', 'Mehnat haqi'],
    transport: ['Транспорт', 'Нақлиёт', 'Transport'],
    advertising: ['Реклама', 'Реклама', 'Reklama'],
    responses: ['Платные отклики', 'Ҷавобҳои пулакӣ', 'Pullik javoblar'],
    other: ['Прочее', 'Дигар', 'Boshqa'],
    save: ['Сохранить', 'Сабт кардан', 'Saqlash'],
    close: ['Закрыть', 'Пӯшидан', 'Yopish'],
    empty: ['За этот период пока нет записей.', 'Дар ин давра сабт нест.', 'Bu davrda yozuvlar yo‘q.'],
    invalid: ['Проверьте даты периода.', 'Санаҳои давраро санҷед.', 'Davr sanalarini tekshiring.'],
    failure: ['Не удалось сохранить запись.', 'Сабти рӯйдод муяссар нашуд.', 'Yozuvni saqlab bo‘lmadi.'],
    saved: ['Событие сохранено.', 'Рӯйдод сабт шуд.', 'Hodisa saqlandi.'],
    noObject: ['Без объекта', 'Бе иншоот', 'Obyektsiz'],
    newObject: ['Название нового объекта', 'Номи иншооти нав', 'Yangi obyekt nomi'],
    paymentHint: ['Оплаты учитываются по записям журнала. Для аванса укажите фактическую дату и сумму.', 'Пардохтҳо аз рӯи журнал ҳисоб мешаванд. Сана ва маблағи воқеии пешпардохтро сабт кунед.', 'To‘lovlar jurnal bo‘yicha hisoblanadi. Bo‘nakning haqiqiy sanasi va summasini kiriting.'],
    allOperations: ['Операции периода', 'Амалиёти давра', 'Davr amallari'],
    planValue: ['План', 'Нақша', 'Reja'],
    actual: ['Факт', 'Натиҷа', 'Natija'],
    noTeam: ['Без команды', 'Бе гурӯҳ', 'Jamoasiz'],
    noChannel: ['Без канала', 'Бе манбаъ', 'Kanalsiz'],
    noDate: ['Проверок ещё не было', 'Ҳанӯз санҷиш набуд', 'Tekshiruvlar hali bo‘lmadi']
  };
  const encode = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const iso = date => new Date(date).toISOString().slice(0, 10);
  const ms = date => Date.parse(date + 'T00:00:00Z');
  const inRange = (date, range) => date >= range.from && date <= range.to;
  const sum = (items, value) => items.reduce((total, row) => total + value(row), 0);

  function unique(events) {
    const seen = new Set();
    return events.filter(row => row?.id && !seen.has(row.id) && seen.add(row.id));
  }

  function calculate(records, objects, range, filters) {
    const items = unique(records).filter(row => row.currency === filters.currency && ['team', 'country', 'city', 'object', 'channel'].every(key => !filters[key] || row[key] === filters[key]));
    const selected = items.filter(row => inRange(row.date, range));
    const throughEnd = items.filter(row => row.date <= range.to);
    const money = row => row.kind === 'payment' ? row.cents : row.kind === 'refund' ? -row.cents : 0;
    const expense = row => row.kind === 'expense' ? row.cents : 0;
    const scopedObjects = objects.filter(obj => obj.currency === filters.currency && ['team', 'country', 'city', 'channel'].every(key => !filters[key] || obj[key] === filters[key]) && (!filters.object || obj.id === filters.object));
    const accepted = scopedObjects.filter(obj => obj.accepted && obj.accepted <= range.to).map(obj => {
      const paid = sum(throughEnd.filter(row => row.object === obj.id), money);
      return {...obj, paid, balance: obj.cents - paid};
    });
    const objectStages = new Map();
    throughEnd.forEach(row => {
      if (!row.object || !['active', 'done', 'accepted', 'paid', 'cancelled'].includes(row.kind)) return;
      const prev = objectStages.get(row.object);
      if (!prev || prev.date <= row.date) objectStages.set(row.object, row);
    });
    accepted.forEach(obj => {
      const prev = objectStages.get(obj.id);
      if (!prev || prev.date <= obj.accepted && prev.kind !== 'cancelled') {
        objectStages.set(obj.id, {object: obj.id, date: obj.accepted, kind: obj.balance <= 0 ? 'paid' : 'accepted'});
      }
    });
    const flowRows = throughEnd.concat(accepted.flatMap(obj => [
      {object: obj.id, kind: 'accepted', date: obj.accepted},
      ...(obj.balance <= 0 ? [{object: obj.id, kind: 'paid', date: range.to}] : [])
    ]));
    const flowDetails = stages.map(flow => {
      const cohort = new Map();
      throughEnd.filter(row => row.kind === flow[0] && row.object)
        .forEach(row => { if (!cohort.has(row.object) || row.date < cohort.get(row.object)) cohort.set(row.object, row.date); });
      let candidates = new Map([...cohort].filter(([, date]) => inRange(date, range)));
      return flow.map(kind => {
        if (kind !== flow[0]) candidates = new Map([...candidates].flatMap(([id, date]) => {
          const stamps = flowRows.filter(row => row.object === id && row.kind === kind && row.date >= date).map(row => row.date).sort();
          return stamps.length ? [[id, stamps[0]]] : [];
        }));
        return [...candidates].map(([object, date]) => ({object, date, kind}));
      });
    });
    const active = [...objectStages.values()].filter(row => row.kind === 'active');
    const income = sum(selected, money), expenses = sum(selected, expense);
    return {
      items: selected, income, expenses, net: income - expenses, accepted, active, flowDetails,
      flows: flowDetails.map(flow => flow.map(rows => rows.length)),
      debt: sum(accepted, obj => Math.max(0, obj.balance)), excess: sum(accepted, obj => Math.max(0, -obj.balance)),
      partial: accepted.filter(obj => obj.paid > 0 && obj.balance > 0),
      overdue: accepted.filter(obj => obj.balance > 0 && obj.due && obj.due < range.to),
      cancelled: [...objectStages.values()].filter(row => row.kind === 'cancelled'),
      planIncome: sum(selected.filter(row => row.kind === 'planIncome'), row => row.cents),
      planExpenses: sum(selected.filter(row => row.kind === 'planExpenses'), row => row.cents),
      costs: categories.map(category => sum(selected.filter(row => row.category === category), expense)), money, expense
    };
  }

  function mount(root, getData, saveRecord, getLanguage) {
    const formatLang = () => ({ru:'ru-RU',tg:'tg-TJ',uz:'uz-UZ'}[getLanguage()] || 'ru-RU');
    const label = key => strings[key]?.[({ru:0,tg:1,uz:2}[getLanguage()] || 0)] || key;
    const choices = values => values.map(([id, name]) => '<option value="' + encode(id) + '">' + encode(name) + '</option>').join('');
    const cls = (tag, key, body) => '<' + tag + ' class="' + key + '">' + body + '</' + tag + '>';
    const f = (value, currency, compact = false) => new Intl.NumberFormat(formatLang(), {
      style: 'currency', currency, currencyDisplay: 'symbol', maximumFractionDigits: compact ? 1 : 2,
      minimumFractionDigits: 0, notation: compact ? 'compact' : 'standard'
    }).format(value / 100);
    const n = value => new Intl.NumberFormat(formatLang(), {maximumFractionDigits: 2}).format(value);
    const dateText = date => new Intl.DateTimeFormat(formatLang(), {dateStyle:'medium', timeZone:'UTC'}).format(ms(date));
    const fields = ['team','country','city','object','channel','currency'];
    const defaults = () => ({team:'',country:'',city:'',object:'',channel:'',currency:'RUB'});
    let filters = defaults(), period = 'week', custom = null, current, sheet, redrawKey = '';
    const kinds = ['payment','refund','expense', ...stages[0], 'active','done','cancelled','hours','quantity','planIncome','planExpenses'];
    const periodChoices = ['today','week','month','custom'];
    const timeZone = () => filters.country === 'TJ' || (!filters.country && filters.currency === 'TJS') ? 'Asia/Dushanbe' : 'Europe/Moscow';
    const today = () => new Intl.DateTimeFormat('sv-SE', {timeZone: timeZone(), year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());
    const rangeOf = () => {
      if (period === 'custom' && custom) return custom;
      const to = today(), stamp = ms(to);
      return {to, from: period === 'today' ? to : period === 'month' ? to.slice(0, 8) + '01'
        : iso(stamp - ((new Date(stamp).getUTCDay() + 6) % 7) * day)};
    };
    const optionFilters = (key, rows, objects) => {
      if (key === 'currency') return [['RUB','RUB'],['TJS','TJS']];
      if (key === 'country') return [['',label('any')],['RU','Россия'],['TJ','Тоҷикистон']];
      if (key === 'object') {
        const names = new Map(objects.map(obj => [obj.id, obj.name]));
        rows.forEach(row => { if (row.object && !names.has(row.object)) names.set(row.object, row.name || row.object); });
        return [['',label('any')], ...names];
      }
      return [['',label('any')], ...[...new Set(rows.concat(objects).map(row => row[key]).filter(Boolean))].sort().map(value => [value,value])];
    };
    const block = (title, content, extra = '') => '<section class="report-block ' + extra + '"><h3>' + label(title) + '</h3>' + content + '</section>';
    const action = (key, title, content) => '<button class="report-action" type="button" data-detail="' + key + '"><span>' + encode(title) + '</span><strong>' + content + '</strong></button>';
    const line = (title, value) => '<div class="report-line"><span>' + encode(title) + '</span><strong>' + encode(value) + '</strong></div>';
    const select = (key, options) => '<label>' + label(key) + '<select name="' + key + '">' + choices(options) + '</select></label>';
    const input = (key, type, extras = '') => '<label>' + label(key) + '<input name="' + key + '" type="' + type + '" ' + extras + '></label>';
    const empty = () => cls('p','report-muted',label('empty'));

    function trend(metrics, range, currency) {
      const points = new Map(), length = (ms(range.to) - ms(range.from)) / day || 1;
      metrics.items.filter(row => ['payment','refund','expense'].includes(row.kind)).forEach(row => {
        const point = points.get(row.date) || [0,0];
        point[0] += metrics.money(row); point[1] += metrics.expense(row); points.set(row.date, point);
      });
      if (!points.size) return empty();
      const activeDays = [...points.keys()];
      const graph = new Map(points);
      [range.from,range.to,...activeDays.flatMap(date => [iso(ms(date)-day),iso(ms(date)+day)])].forEach(date => {
        if (inRange(date,range) && !graph.has(date)) graph.set(date,[0,0]);
      });
      const values = [...graph].sort(([a],[b]) => a.localeCompare(b));
      const all = values.flatMap(([, pair]) => pair), top = Math.max(1,...all), low = Math.min(0,...all);
      const x = date => range.from === range.to ? 200 : 20 + (ms(date)-ms(range.from))/day/length*360;
      const y = amount => 16+(top-amount)/(top-low)*104;
      const path = index => values.length === 1 ? 'M20 ' + y(values[0][1][index]) + 'H380' :
        values.map(([date,pair],i) => (i ? 'L' : 'M') + x(date).toFixed(2) + ' ' + y(pair[index]).toFixed(2)).join(' ');
      const targets = activeDays.map(date => '<g class="report-chart-day" data-day="' + encode(date) + '" tabindex="0" role="button" aria-label="' +
        encode(dateText(date) + ' · ' + f(points.get(date)[0],currency) + ' · ' + f(points.get(date)[1],currency)) +
        '"><rect x="' + (x(date)-14) + '" y="0" width="28" height="135"/><circle cx="' + x(date) + '" cy="' + y(points.get(date)[0]) +
        '" r="4"/><circle class="report-cost-point" cx="' + x(date) + '" cy="' + y(points.get(date)[1]) + '" r="4"/></g>').join('');
      return '<svg class="report-trend" viewBox="0 0 400 135" aria-label="' + label('trend') + '"><path class="report-gridline" d="M20 20H380M20 70H380M20 120H380"/><path class="report-income" d="' + path(0) + '"/><path class="report-cost" d="' + path(1) + '"/>' + targets + '</svg>' +
        cls('div','report-axis', encode(dateText(range.from)) + ' · ' + currency + ' · ' + encode(dateText(range.to))) +
        '<div class="report-actions">' + action('income', label('income'), encode(f(metrics.income,currency))) + action('expenses', label('expenses'), encode(f(metrics.expenses,currency))) + '</div>';
    }

    function render() {
      const data = getData(), range = rangeOf(), currency = filters.currency;
      const valid = Number.isFinite(ms(range.from)) && Number.isFinite(ms(range.to)) && range.from <= range.to;
      root.innerHTML = '<header class="report-head"><div><h2>' + label('report') + '</h2><p id="reportPeriod"></p></div><button type="button" class="report-primary" id="reportAdd">' + label('add') + '</button></header>' +
        '<div class="report-period">' + periodChoices.map(key => '<button type="button" data-period="' + key + '" aria-pressed="' + (period === key) + '">' + label(key) + '</button>').join('') + '</div>' +
        (period === 'custom' ? '<div id="reportDates" class="report-filter-grid">' + input('from','date') + input('to','date') + '</div>' : '') +
        '<details class="report-filters"><summary>' + label('filters') + ' · ' + currency + '</summary><div class="report-filter-grid">' +
        fields.map(key => select(key,optionFilters(key,data.records,data.objects))).join('') + '</div></details><div id="reportData"></div>';
      fields.forEach(key => root.querySelector('[name="' + key + '"]').value = filters[key]);
      if (period === 'custom') ['from','to'].forEach(key => root.querySelector('[name="' + key + '"]').value = range[key]);
      root.querySelector('#reportPeriod').textContent = valid ? dateText(range.from) + ' — ' + dateText(range.to) + ' · ' + timeZone() : label('invalid');
      if (!valid) { root.querySelector('#reportData').textContent = label('invalid'); current = null; return; }
      const span = ms(range.to) - ms(range.from) + day;
      const previousRange = {from:iso(ms(range.from)-span),to:iso(ms(range.from)-day)};
      const metrics = calculate(data.records,data.objects,range,filters), previous = calculate(data.records,data.objects,previousRange,filters);
      const names = new Map(data.records.filter(row => row.object && row.name).map(row => [row.object,row.name]));
      data.objects.forEach(obj => names.set(obj.id,obj.name));
      current = {metrics, range, currency, names};
      const metricsKeys = ['income','expenses','debt','active'];
      const value = (metric,key) => key === 'active' ? metric.active.length : metric[key];
      const format = (amount,key,short) => key === 'active' ? n(amount) : f(amount,currency,short);
      const scale = Math.max(1,...metrics.costs);
      const keyMetrics = metricsKeys.map(key => {
        const amount = value(metrics,key), delta = amount-value(previous,key);
        return '<button type="button" class="report-kpi" data-detail="' + key + '" aria-label="' + encode(label(key) + ' ' + format(amount,key,false)) + '"><span>' + label(key) +
          '</span><strong data-metric="' + key + '" title="' + encode(format(amount,key,false)) + '">' + encode(format(amount,key,true)) + '</strong><small>' +
          encode((delta > 0 ? '+' : '') + format(delta,key,true)) + '</small></button>';
      }).join('');
      const rings = [['income','planIncome'],['expenses','planExpenses']].map(([actual,plan]) => {
        const ratio = metrics[plan] ? Math.round(100 * metrics[actual] / metrics[plan]) : null;
        const message = ratio === null ? label('noBase') : n(ratio) + '%';
        return '<div class="report-plan"><button type="button" data-detail="' + plan + '" class="report-ring" style="--ring-fill:' +
          Math.max(0,Math.min(100,ratio || 0)) + '%">' + encode(message) + '</button><div>' + line(label(actual),f(metrics[actual],currency)) +
          line(label('planValue'),f(metrics[plan],currency)) + (actual === 'expenses' && ratio > 100 ? cls('p','report-warn',label('overBudget')) : '') + '</div></div>';
      }).join('');
      const funnels = metrics.flows.map((result,j) => block(j ? 'workFlow' : 'leadFlow',
        result.map((count,i) => '<button type="button" class="report-funnel" data-detail="' + stages[j][i] + '" data-flow="' + j + '" style="--bar-fill:' +
          (result[0] ? Math.min(100,100*count/result[0]) : 0) + '%"><span>' + label(stages[j][i]) +
          '</span><strong>' + n(count) + ' · ' + (i && result[i-1] ? n(100*count/result[i-1]) + '%' : label('noBase')) + '</strong></button>').join(''))).join('');
      const groups = (key, fallback, draw) => {
        const buckets = new Map();
        metrics.items.forEach(row => {
          const name = row[key] || label(fallback);
          if (!buckets.has(name)) buckets.set(name,[]);
          buckets.get(name).push(row);
        });
        return [...buckets].map(([name,rows]) => '<div class="report-group"><strong>' + encode(name) + '</strong>' + draw(rows) + '</div>').join('') || empty();
      };
      const team = groups('team','noTeam',rows => {
        const volumes = new Map();
        rows.filter(row => row.kind === 'quantity').forEach(row => volumes.set(row.unit,(volumes.get(row.unit)||0)+row.value));
        return line(label('hours'),n(sum(rows.filter(row => row.kind === 'hours'),row => row.value))) +
          line(label('quantity'),[...volumes].map(([unit,amount]) => n(amount)+' '+unit).join(' · ') || '—') +
          line(label('active'),n(new Set(rows.filter(row => row.kind === 'active').map(row => row.object)).size));
      });
      const channels = groups('channel','noChannel', rows => {
        const count = kind => new Set(rows.filter(row => row.kind === kind && row.object).map(row => row.object)).size;
        const spend = sum(rows.filter(row => row.kind === 'expense' && ['advertising','responses'].includes(row.category)), row => row.cents);
        return line(label('lead'),n(count('lead'))) + line(label('order'),n(count('order'))) + line(label('expenses'),f(spend,currency)) +
          line(label('acquisition'),count('order') ? f(spend/count('order'),currency) : label('noBase'));
      });
      const watch = data.watch;
      root.querySelector('#reportData').innerHTML = '<div class="report-kpis">' + keyMetrics + '</div>' +
        cls('p','report-muted',label('previous') + ' · ' + encode(dateText(previousRange.from) + ' — ' + dateText(previousRange.to))) +
        '<div class="report-columns">' + block('trend',trend(metrics,range,currency),'report-wide') +
        block('expenseMix',metrics.costs.map((amount,i) => '<button type="button" class="report-funnel" data-detail="' + categories[i] +
          '" style="--bar-fill:' + (100*amount/scale) + '%"><span>' + label(categories[i]) + '</span><strong>' + encode(f(amount,currency)) + '</strong></button>').join('')) +
        block('plans',rings) + funnels +
        block('net',line(label('net'),f(metrics.net,currency)) + line(label('excess'),f(metrics.excess,currency)) +
          '<div class="report-actions">' + ['partial','overdue','cancelled'].map(key => action(key,label(key),n(metrics[key].length))).join('') + '</div>') +
        block('teamReport',team) + block('channels',channels) + block('ai',line(label('checks'),watch?.checkedAt ?
          new Intl.DateTimeFormat(formatLang(), {timeZone:timeZone(),dateStyle:'short',timeStyle:'short'}).format(watch.checkedAt) : label('noDate')) +
          line(label('newItems'),n(watch?.newIds?.length || 0)) + line(label('errors'),n(watch?.error ? 1 : 0)) +
          line(label('pending'),n(watch && !watch.checkedAt && !watch.error ? 1 : 0))) + '</div>' +
        '<footer class="report-actions"><button type="button" class="report-action" data-detail="allOperations">' + label('journal') + '</button>' +
        cls('p','report-muted',label('updated') + ' · ' + new Intl.DateTimeFormat(formatLang(), {timeZone:timeZone(),timeStyle:'short'}).format(new Date())) + '</footer>';
      const signature = JSON.stringify([range, filters, metrics.items.length, metrics.planIncome, metrics.planExpenses,
        metrics.flows, metricsKeys.map(key => value(metrics,key))]);
      if (signature !== redrawKey && !matchMedia('(prefers-reduced-motion: reduce)').matches && document.body.dataset.motion !== 'off') {
        root.querySelector('#reportData').classList.add('report-enter');
        const start = performance.now();
        const figures = [...root.querySelectorAll('[data-metric]')];
        function count(now) {
          const ratio = Math.min(1,(now-start)/420);
          figures.forEach(el => { const key=el.dataset.metric; el.textContent = format(Math.round(value(metrics,key)*ratio),key,true); });
          if (ratio < 1 && figures[0]?.isConnected) requestAnimationFrame(count);
        }
        requestAnimationFrame(count);
      }
      redrawKey = signature;
    }

    function openSheet(title, content) {
      if (!sheet) {
        sheet = document.createElement('dialog');
        sheet.className = 'settings-panel report-sheet';
        document.body.append(sheet);
      }
      sheet.innerHTML = '<header class="settings-head"><h2>' + title + '</h2><form method="dialog"><button class="btn icon-close" type="submit" aria-label="' + label('close') + '">×</button></form></header>' + content;
      if (!sheet.open) sheet.showModal();
      sheet.scrollTop = 0;
    }

    function details(key, date, flow) {
      if (!current) return;
      const {metrics,currency} = current;
      const itemKinds = {income:['payment','refund'],expenses:['expense']};
      const objectKey = ['debt','partial','overdue','active','cancelled'].includes(key);
      let entries = flow != null ? metrics.flowDetails[flow][stages[flow].indexOf(key)]
        : objectKey ? (key === 'debt' ? metrics.accepted.filter(row => row.balance > 0) : metrics[key])
        : metrics.items.filter(row => date ? row.date === date && ['payment','refund','expense'].includes(row.kind)
           : key === 'allOperations' || (itemKinds[key] || [key]).includes(row.kind) || row.kind === 'expense' && key === row.category);
      entries = entries.slice().sort((a,b) => (b.date || b.accepted || '').localeCompare(a.date || a.accepted || ''));
      openSheet(date ? dateText(date) : label(key), entries.map(row => {
        const name = row.name || current.names.get(row.object) || label(row.kind);
        const amount = row.balance != null ? f(row.balance,currency) : row.cents ? f(row.kind === 'refund' ? -row.cents : row.cents,currency) : row.value ? n(row.value) + ' ' + (row.unit || '') : label(row.kind || key);
        return line(name + ' · ' + (row.date || row.accepted || ''),amount) + (row.note ? cls('p','report-muted',encode(row.note)) : '');
      }).join('') || empty());
    }

    function editor() {
      const data = getData();
      const ids = optionFilters('object',data.records,data.objects).slice(1);
      const eventId = crypto.randomUUID();
      openSheet(label('add'), '<form id="reportEditor" class="report-filter-grid">' +
        select('type',kinds.map(key => [key,label(key)])) + input('date','date','required') +
        select('object',[['',label('noObject')],...ids]) + input('newObject','text','maxlength="100"') +
        select('country',[['RU','Россия'],['TJ','Тоҷикистон']]) + input('city','text','maxlength="80"') +
        input('team','text','maxlength="80"') + input('channel','text','maxlength="80"') +
        input('amount','number','min="0.01" step="0.01" max="999999999"') +
        select('category',categories.map(key => [key,label(key)])) +
        input('unit','text','maxlength="20"') + input('description','text','maxlength="200"') +
        '<button class="report-primary" type="submit">' + label('save') + '</button><p class="report-muted" role="status" id="reportEditorStatus"></p></form>');
      const form = sheet.querySelector('#reportEditor'), elements = form.elements;
      elements.date.value = today();
      elements.country.value = filters.country || (filters.currency === 'TJS' ? 'TJ' : 'RU');
      elements.object.value = filters.object;
      const get = name => elements[name].value.trim();
      function linked() {
        const id = get('object');
        const obj = data.objects.find(entry => entry.id === id) || data.records.find(row => row.object === id);
        return obj;
      }
      function switchFields() {
        const kind = get('type');
        const amount = ['payment','refund','expense','hours','quantity','planIncome','planExpenses'].includes(kind);
        elements.amount.closest('label').firstChild.textContent = label(kind === 'hours' || kind === 'quantity' ? kind : 'amount');
        elements.amount.closest('label').hidden = !amount;
        elements.amount.required = amount;
        elements.category.closest('label').hidden = kind !== 'expense';
        elements.unit.closest('label').hidden = kind !== 'quantity';
        elements.unit.required = kind === 'quantity';
        elements.newObject.closest('label').hidden = Boolean(get('object'));
        elements.newObject.required = !get('object') && !['payment','refund','expense','planIncome','planExpenses'].includes(kind);
      }
      form.addEventListener('change', event => {
        if (event.target.name === 'object') {
          const obj = linked();
          if (obj) ['country','city','team','channel'].forEach(key => { elements[key].value = obj[key] || elements[key].value; });
        }
        switchFields();
      });
      switchFields();
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const button = form.querySelector('button[type="submit"]');
        if (button.disabled || !form.reportValidity()) return;
        button.disabled = true;
        const kind = get('type'), obj = linked(), name = get('newObject'), country = obj?.country || get('country');
        const value = elements.amount.closest('label').hidden ? 0 : Number(get('amount'));
        const row = {
          id:eventId,kind,date:get('date'),country,currency:obj?.currency || (country === 'TJ' ? 'TJS' : 'RUB'),
          city:obj?.city || get('city'),team:obj?.team || get('team'),channel:obj?.channel || get('channel'),object:get('object') || (name ? 'object-' + eventId : ''),
          name:obj?.name || name,note:get('description'),category:kind === 'expense' ? get('category') : '',
          cents:kind === 'hours' || kind === 'quantity' ? 0 : Math.round(value*100),value,unit:get('unit')
        };
        const saved = await saveRecord(row);
        if (!form.isConnected || !sheet.open) return;
        button.disabled = false;
        sheet.querySelector('#reportEditorStatus').textContent = label(saved ? 'saved' : 'failure');
        if (saved) { sheet.close(); render(); }
      });
    }

    root.addEventListener('click', event => {
      const point = event.target.closest('[data-day]');
      if (point) { details('allOperations',point.dataset.day); return; }
      const button = event.target.closest('button');
      if (!button) return;
      if (button.id === 'reportAdd') { editor(); return; }
      if (button.dataset.detail) { details(button.dataset.detail, undefined, button.dataset.flow); return; }
      if (button.dataset.period) {
        custom = rangeOf();
        period = button.dataset.period;
        render();
        root.querySelector('[data-period="' + period + '"]').focus();
      }
    });
    root.addEventListener('keydown', event => {
      const point = event.target.closest('[data-day]');
      if (point && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        details('allOperations',point.dataset.day);
      }
    });
    root.addEventListener('change', event => {
      const {name,value} = event.target;
      const expanded = root.querySelector('.report-filters').open;
      if (fields.includes(name)) {
        filters[name] = value;
        if (name === 'country' && value) filters.currency = value === 'TJ' ? 'TJS' : 'RUB';
      } else if (name === 'from' || name === 'to') {
        custom = {...rangeOf(), [name]:value};
      } else return;
      render();
      root.querySelector('.report-filters').open = expanded;
      root.querySelector('[name="' + name + '"]')?.focus();
    });
    return {render, reset() { filters = defaults(); period = 'week'; custom = null; redrawKey = ''; current = null; if (sheet?.open) sheet.close(); root.replaceChildren(); }};
  }

  window.actReport = {calculate,mount};
})();
