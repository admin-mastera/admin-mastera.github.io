(function () {
  'use strict';

  const day = 86400000;
  const stages = [
    ['lead', 'measure', 'estimate', 'order'],
    ['active', 'done', 'accepted', 'paid']
  ];
  const categories = ['materials', 'labor', 'transport', 'advertising', 'responses', 'other'];
  const objectTypes = ['apartment','house','office','shop','room'];
  const explanations = {
    income:['Платежи заказчиков за выбранный период за вычетом возвратов.','Пардохтҳои фармоишгарон дар давра бо тарҳи маблағи баргардонда.','Davrdagi mijoz to‘lovlari, qaytarilgan summalar chegirilgan.'],
    expenses:['Оплаченные расходы по дате операции.','Хароҷоти пардохтшуда аз рӯи санаи амалиёт.','Operatsiya sanasi bo‘yicha to‘langan xarajatlar.'],
    debt:['Сумма принятых актов после скидки за вычетом зачтённых платежей.','Маблағи санадҳои қабулшуда пас аз тахфиф ва тарҳи пардохтҳо.','Chegirmadan keyingi qabul qilingan dalolatnomalar summasi, to‘lovlar chegirilgan.'],
    active:['Объекты, которые на конец выбранного периода оставались в работе.','Иншооте, ки дар охири давра дар кор буданд.','Davr oxirida faol qolgan obyektlar.'],
    settlement:['Доля зачтённых платежей в сумме принятых актов. Переплаты показаны отдельно.','Ҳиссаи пардохтҳо дар маблағи санадҳои қабулшуда. Пардохти барзиёд ҷудо нишон дода мешавад.','Qabul qilingan dalolatnomalardagi to‘lov ulushi. Ortiqcha to‘lov alohida ko‘rsatiladi.'],
    plan:['Фактическая сумма делится на план за выбранный период. Ниже записи, из которых сложился план.','Маблағи воқеӣ ба нақшаи давра тақсим мешавад. Дар поён сабтҳои нақша ҳастанд.','Haqiqiy summa davr rejasiga bo‘linadi. Quyida reja yozuvlari keltirilgan.'],
    flow:['Объекты, начавшие воронку в выбранном периоде и дошедшие до этого этапа. Процент рассчитывается от предыдущего этапа.','Иншооте, ки дар давра ба раванд даромада, ба ин марҳила расиданд. Фоиз нисбат ба марҳилаи пешина ҳисоб мешавад.','Davrda jarayonga kirib, shu bosqichga yetgan obyektlar. Foiz oldingi bosqichga nisbatan hisoblanadi.'],
    day:['Платежи, возвраты и оплаченные расходы за этот день.','Пардохтҳо, баргардониҳо ва хароҷоти пардохтшудаи ин рӯз.','Shu kundagi to‘lovlar, qaytarishlar va to‘langan xarajatlar.'],
    net:['Поступления за вычетом возвратов и оплаченных расходов. Результат отрицательный, если расходы превышают чистые поступления.','Воридот пас аз тарҳи маблағи баргардонда ва хароҷоти пардохтшуда. Натиҷа ҳангоми зиёд будани хароҷот манфӣ мешавад.','Tushumdan qaytim va to‘langan xarajatlar ayriladi. Xarajat sof tushumdan oshsa, natija manfiy bo‘ladi.'],
    teamReport:['Здесь учитываются записанные часы, выполненные объёмы и этапы по объектам.','Дар ин ҷо соатҳо, ҳаҷми иҷро ва марҳилаҳои сабтшуда ҳисоб мешаванд.','Bu yerda yozilgan soatlar, bajarilgan hajm va ish bosqichlari hisoblanadi.']
  };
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
    objects: ['Объекты', 'Иншоотҳо', 'Obyektlar'],
    objectType: ['Тип объекта', 'Навъи иншоот', 'Obyekt turi'],
    apartment: ['Квартира', 'Хона дар бино', 'Kvartira'],
    house: ['Частный дом', 'Хонаи шахсӣ', 'Xususiy uy'],
    office: ['Офис', 'Идора', 'Ofis'],
    shop: ['Магазин', 'Мағоза', 'Do‘kon'],
    room: ['Помещение', 'Ҳуҷра', 'Xona'],
    district: ['Район', 'Ноҳия', 'Tuman'],
    address: ['Адрес', 'Нишонӣ', 'Manzil'],
    client: ['Заказчик', 'Фармоишгар', 'Buyurtmachi'],
    assignee: ['Ответственный', 'Масъул', 'Mas’ul'],
    due: ['Срок оплаты', 'Муҳлати пардохт', 'To‘lov muddati'],
    newProject: ['Добавить объект', 'Иловаи иншоот', 'Obyekt qo‘shish'],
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
    periodRings: ['Период в показателях', 'Нишондиҳандаҳои давра', 'Davr ko‘rsatkichlari'],
    settlement: ['Оплата принятых актов', 'Пардохти санадҳои қабулшуда', 'Qabul qilingan dalolatnomalar to‘lovi'],
    paidAmount: ['Зачтено', 'Ба ҳисоб гирифта шуд', 'Hisobga olindi'],
    acceptedAmount: ['По принятым актам', 'Аз рӯи санадҳои қабулшуда', 'Qabul qilingan dalolatnomalar bo‘yicha'],
    planIncome: ['План поступлений', 'Нақшаи воридот', 'Tushum rejasi'],
    planExpenses: ['План расходов', 'Нақшаи хароҷот', 'Xarajatlar rejasi'],
    noPlan: ['План не задан', 'Нақша нест', 'Reja belgilanmagan'],
    noActs: ['Нет принятых актов', 'Санади қабулшуда нест', 'Qabul qilingan dalolatnoma yo‘q'],
    noStages: ['Нет переходов', 'Гузариш нест', 'O‘tishlar yo‘q'],
    noOrders: ['Нет заказов', 'Фармоиш нест', 'Buyurtmalar yo‘q'],
    noVolumes: ['Объёмы не записаны', 'Ҳаҷм сабт нашудааст', 'Hajm yozilmagan'],
    noComparison: ['Сравнение появится с записями', 'Бо сабтҳо муқоиса дастрас мешавад', 'Yozuvlardan keyin taqqoslash ko‘rinadi'],
    previousValue: ['Раньше', 'Пештар', 'Avval'],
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
    const languageIndex = () => ({ru:0,tg:1,uz:2}[getLanguage()] || 0);
    const label = key => strings[key]?.[languageIndex()] || key;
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
    const blockDetails = {trend:'allOperations',expenseMix:'expenses',settlement:'settlement',net:'net',teamReport:'teamReport'};
    const block = (title, content, extra = '') => '<section class="report-block ' + extra + '"><h3>' +
      (blockDetails[title] ? '<button class="report-block-heading" type="button" data-detail="' + blockDetails[title] + '">' + label(title) + '<span aria-hidden="true">›</span></button>' : label(title)) +
      '</h3>' + content + '</section>';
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
        encode(dateText(date) + ' · ' + label('income') + ' ' + f(points.get(date)[0],currency) + ' · ' + label('expenses') + ' ' + f(points.get(date)[1],currency)) +
        '"><rect x="' + (x(date)-14) + '" y="0" width="28" height="135"/><circle cx="' + x(date) + '" cy="' + y(points.get(date)[0]) +
        '" r="4"/><circle class="report-cost-point" cx="' + x(date) + '" cy="' + y(points.get(date)[1]) + '" r="4"/></g>').join('');
      const shades = (index, id) => {
        const base = y(0), first = values.length === 1 ? 20 : x(values[0][0]), last = values.length === 1 ? 380 : x(values.at(-1)[0]);
        return '<path class="report-area" fill="url(#' + id + ')" d="' + path(index) + 'L' + last + ' ' + base + 'H' + first + 'Z"/>';
      };
      return '<p id="reportTrendPreview" class="report-trend-preview" hidden></p><svg class="report-trend" viewBox="0 0 400 135" aria-label="' + label('trend') + '"><defs>' +
        '<linearGradient id="reportTrendIncome" x2="0" y2="1"><stop class="report-income-stop" stop-opacity=".38"/><stop class="report-income-stop" offset="1" stop-opacity=".025"/></linearGradient>' +
        '<linearGradient id="reportTrendCost" x2="0" y2="1"><stop class="report-cost-stop" stop-opacity=".32"/><stop class="report-cost-stop" offset="1" stop-opacity=".025"/></linearGradient></defs>' +
        '<path class="report-gridline" d="M20 20H380M20 70H380M20 120H380"/>' + shades(0,'reportTrendIncome') + shades(1,'reportTrendCost') +
        '<path class="report-income" d="' + path(0) + '"/><path class="report-cost" d="' + path(1) + '"/>' + targets + '</svg>' +
        cls('div','report-axis', encode(dateText(range.from)) + ' · ' + currency + ' · ' + encode(dateText(range.to))) +
        '<div class="report-actions report-legend">' + action('income', label('income'), encode(f(metrics.income,currency))) + action('expenses', label('expenses'), encode(f(metrics.expenses,currency))) + '</div>';
    }

    function render() {
      const data = getData(), range = rangeOf(), currency = filters.currency;
      const valid = Number.isFinite(ms(range.from)) && Number.isFinite(ms(range.to)) && range.from <= range.to;
      root.innerHTML = '<header class="report-head"><div class="report-heading"><span class="report-emblem"><svg aria-hidden="true" viewBox="0 0 24 24"><use href="#icon-report"/></svg></span><div><h2>' + label('report') + '</h2><p id="reportPeriod"></p></div></div><button type="button" class="report-primary" id="reportAdd">' + label('add') + '</button></header>' +
        '<div class="report-toolbar"><div class="report-period">' + periodChoices.map(key => '<button type="button" data-period="' + key + '" aria-pressed="' + (period === key) + '">' + label(key) + '</button>').join('') + '</div>' +
        (period === 'custom' ? '<div id="reportDates" class="report-filter-grid">' + input('from','date') + input('to','date') + '</div>' : '') +
        '<details class="report-filters"><summary>' + label('filters') + ' · ' + currency + '</summary><div class="report-filter-grid">' +
        fields.map(key => select(key,optionFilters(key,data.records,data.objects))).join('') + '</div></details></div><div id="reportData"></div>';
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
      const showComparison = metrics.items.length || previous.items.length || metrics.debt || previous.debt;
      const keyMetrics = metricsKeys.map(key => {
        const amount = value(metrics,key), before = value(previous,key), delta = amount-before;
        return '<button type="button" class="report-kpi" data-detail="' + key + '" aria-label="' + encode(label(key) + ' ' + format(amount,key,false)) + '"><span>' + label(key) +
          '</span><strong data-metric="' + key + '" title="' + encode(format(amount,key,false)) + '">' + encode(format(amount,key,true)) + '</strong>' +
          (showComparison ? '<small class="report-kpi-change">' + encode(label('previousValue') + ' ' + format(before,key,true)) +
            (delta && (metrics.items.length || amount) ? '<b>' + encode((delta > 0 ? '+' : '') + format(delta,key,true)) + '</b>' : '') + '</small>' : '') + '</button>';
      }).join('');
      const ring = (detail, caption, numerator, denominator, summary, unavailable, modifier = '', flow = '') => {
        const ratio = denominator > 0 ? Math.round(100 * numerator / denominator) : null;
        const message = ratio === null ? label(unavailable) : n(ratio) + '%';
        return '<div class="report-ring-stat ' + modifier + '"><button type="button" data-detail="' + detail + '"' + flow +
          ' class="report-ring" aria-label="' + encode(caption + ' · ' + message) + '">' +
          '<svg viewBox="0 0 72 72" aria-hidden="true"><circle class="ring-track" cx="36" cy="36" r="31"/>' +
          (ratio > 0 ? '<circle class="ring-progress" cx="36" cy="36" r="31" pathLength="100" stroke-dasharray="' + Math.min(100,ratio) + ' 100"/>' : '') + '</svg>' +
          (ratio === null ? '<span class="report-ring-empty" aria-hidden="true"></span>' : encode(message)) +
          '</button><strong>' + encode(caption) + '</strong>' + cls('small','report-muted',encode(ratio === null ? message : summary)) + '</div>';
      };
      const planRings = ring('planIncome',label('income'),metrics.income,metrics.planIncome,metrics.planIncome ? f(metrics.income,currency,true) + ' / ' + f(metrics.planIncome,currency,true) : f(metrics.income,currency,true),'noPlan') +
        ring('planExpenses',label('expenses'),metrics.expenses,metrics.planExpenses,metrics.planExpenses ? f(metrics.expenses,currency,true) + ' / ' + f(metrics.planExpenses,currency,true) : f(metrics.expenses,currency,true),'noPlan',
          metrics.planExpenses && metrics.expenses > metrics.planExpenses ? 'report-over' : '');
      const acceptedAmount = sum(metrics.accepted,obj => obj.cents);
      const paidAmount = sum(metrics.accepted,obj => Math.min(obj.cents,Math.max(0,obj.paid)));
      const settlement = ring('settlement',label('paidAmount'),paidAmount,acceptedAmount,f(paidAmount,currency,true),'noActs');
      const periodRings = planRings + settlement + [['measure',0,1],['order',0,3],['accepted',1,2]].map(([key,flow,stage]) => {
        const list = metrics.flows[flow];
        return ring(key,label(key),list[stage],list[stage-1],list[stage-1] ? n(list[stage]) + ' / ' + n(list[stage-1]) : '', 'noStages','',' data-flow="' + flow + '"');
      }).join('');
      const funnels = metrics.flows.map((result,j) => block(j ? 'workFlow' : 'leadFlow',
        result.map((count,i) => '<button type="button" class="report-funnel" data-detail="' + stages[j][i] + '" data-flow="' + j + '" style="--step:' + i +
          ';--completion:' + (result[0] ? 100*count/result[0] : 0) + '%"' +
          (count ? ' data-filled' : '') + '><span>' + label(stages[j][i]) + '</span><strong>' + n(count) +
          (i && result[i-1] ? ' · ' + n(100*count/result[i-1]) + '%' : '') + '</strong></button>').join(''))).join('');
      const teamKinds = ['hours','quantity','active','done'];
      const groups = (key, fallback, draw, include = () => true) => {
        const buckets = new Map();
        metrics.items.filter(include).forEach(row => {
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
          line(label('quantity'),[...volumes].map(([unit,amount]) => n(amount)+' '+unit).join(' · ') || label('noVolumes')) +
          line(label('active'),n(new Set(rows.filter(row => row.kind === 'active').map(row => row.object)).size));
      }, row => teamKinds.includes(row.kind));
      const channels = groups('channel','noChannel', rows => {
        const count = kind => new Set(rows.filter(row => row.kind === kind && row.object).map(row => row.object)).size;
        const spend = sum(rows.filter(row => row.kind === 'expense' && ['advertising','responses'].includes(row.category)), row => row.cents);
        return line(label('lead'),n(count('lead'))) + line(label('order'),n(count('order'))) + line(label('expenses'),f(spend,currency)) +
          line(label('acquisition'),count('order') ? f(spend/count('order'),currency) : label('noOrders'));
      });
      const watch = data.watch;
      root.querySelector('#reportData').innerHTML = '<div class="report-kpis">' + keyMetrics + '</div>' +
        cls('p','report-muted',showComparison ? label('previous') + ' · ' + encode(dateText(previousRange.from) + ' — ' + dateText(previousRange.to)) : label('noComparison')) +
        '<div class="report-overview">' + block('trend',trend(metrics,range,currency),'report-chart-card') +
        block('expenseMix','<div class="report-bars">' + metrics.costs.map((amount,i) => '<button type="button" data-detail="' + categories[i] +
          '" aria-label="' + encode(label(categories[i]) + ' · ' + f(amount,currency)) + '"><span>' + label(categories[i]) + '</span><strong>' + encode(f(amount,currency,true)) +
          '</strong><span class="report-bar-track"><i style="--bar-fill:' + (metrics.expenses ? 100*amount/metrics.expenses : 0) + '%"></i></span></button>').join('') + '</div>') +
        block('settlement','<div class="report-settlement">' + settlement + '<div>' + line(label('acceptedAmount'),f(acceptedAmount,currency)) + line(label('debt'),f(metrics.debt,currency)) + '</div></div>') + '</div>' +
        block('periodRings','<div class="report-rings">' + periodRings + '</div>' + (metrics.planExpenses && metrics.expenses > metrics.planExpenses ? cls('p','report-warn',label('overBudget')) : ''),'report-period-rings') +
        '<div class="report-columns"><div class="combined-funnels">' + funnels + '</div>' +
        block('net',cls('strong','report-net' + (metrics.net < 0 ? ' report-warn' : ''),encode(f(metrics.net,currency))) + line(label('excess'),f(metrics.excess,currency)) +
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

    function openObjects(id) {
      const data = getData();
      const objects = new Map();
      data.records.forEach(row => { if (row.object && !objects.has(row.object)) objects.set(row.object,{...row,id:row.object}); });
      data.objects.forEach(obj => objects.set(obj.id,obj));
      const selected = objects.get(id);
      const objectButton = (text, action, value = '') => '<button class="btn" type="button" data-' + action + '="' + encode(value) + '">' + encode(text) + '</button>';
      if (!selected) {
        const list = Array.from(objects.values(), obj => objectButton(obj.name, 'object', obj.id)).join('');
        openSheet(label('objects'), '<div class="report-object-actions">' + objectButton(label('newProject'),'new-object') + '</div>' +
          '<div class="report-object-list">' + (list || empty()) + '</div>');
      } else {
        const fields = ['objectType','city','district','address','client','assignee','team','channel','due'];
        const info = fields.filter(key => selected[key]).map(key => line(label(key), key === 'objectType' ? label(selected[key]) : selected[key])).join('');
        const rows = data.records.filter(row => row.object === id).sort((a,b) => b.date.localeCompare(a.date));
        const log = rows.map(row => line(dateText(row.date) + ' · ' + label(row.kind), row.note ||
          (row.cents ? f(row.kind === 'refund' ? -row.cents : row.cents,row.currency) : row.value ? n(row.value) + ' ' + row.unit : ''))).join('');
        openSheet(encode(selected.name), '<div class="report-object-actions">' + objectButton(label('objects'),'back-objects') +
          objectButton(label('add'),'add-object-event',id) + '</div>' + info + '<h3>' + label('journal') + '</h3>' + (log || empty()));
      }
      sheet.querySelectorAll('[data-object]').forEach(button => button.addEventListener('click', () => openObjects(button.dataset.object)));
      sheet.querySelector('[data-back-objects]')?.addEventListener('click', () => openObjects());
      sheet.querySelector('[data-new-object]')?.addEventListener('click', () => editor('', true));
      sheet.querySelector('[data-add-object-event]')?.addEventListener('click', () => editor(id));
    }

    function details(key, date, flow) {
      if (!current) return;
      const {metrics,currency} = current;
      const itemKinds = {income:['payment','refund'],expenses:['expense'],net:['payment','refund','expense'],teamReport:['hours','quantity','active','done']};
      const objectKey = ['debt','partial','overdue','active','cancelled','settlement'].includes(key);
      let entries = flow != null ? metrics.flowDetails[flow][stages[flow].indexOf(key)]
        : objectKey ? (key === 'settlement' ? metrics.accepted : key === 'debt' ? metrics.accepted.filter(row => row.balance > 0) : metrics[key])
        : metrics.items.filter(row => date ? row.date === date && ['payment','refund','expense'].includes(row.kind)
           : key === 'allOperations' || (itemKinds[key] || [key]).includes(row.kind) || row.kind === 'expense' && key === row.category);
      entries = entries.slice().sort((a,b) => (b.date || b.accepted || '').localeCompare(a.date || a.accepted || ''));
      const explanationKey = flow != null ? 'flow' : date ? 'day' : categories.includes(key) ? 'expenses' : key.startsWith('plan') ? 'plan' : key;
      const guide = explanations[explanationKey]?.[languageIndex()];
      const records = entries.map(row => {
        const name = row.name || current.names.get(row.object) || label(row.kind);
        const amount = key === 'settlement' ? f(row.paid,currency) + ' / ' + f(row.cents,currency) : row.balance != null ? f(row.balance,currency) : row.cents ? f(row.kind === 'refund' ? -row.cents : row.cents,currency) : row.value ? n(row.value) + ' ' + (row.unit || '') : label(row.kind || key);
        return line(name + ' · ' + (row.date || row.accepted || ''),amount) + (row.note ? cls('p','report-muted',encode(row.note)) : '');
      }).join('') || empty();
      openSheet(date ? dateText(date) : label(key), (guide ? cls('p','report-explanation',encode(guide)) : '') + records);
    }

    function editor(objectId = filters.object, newProject = false) {
      const data = getData();
      const ids = optionFilters('object',data.records,data.objects).slice(1);
      const eventId = crypto.randomUUID();
      openSheet(label('add'), '<form id="reportEditor" class="report-filter-grid">' +
        select('type',kinds.map(key => [key,label(key)])) + input('date','date','required') +
        select('object',[['',label('noObject')],...ids]) + input('newObject','text','maxlength="100"') +
        select('country',[['RU','Россия'],['TJ','Тоҷикистон']]) + input('city','text','maxlength="80"') +
        select('objectType',[['','—'],...objectTypes.map(key => [key,label(key)])]) + input('district','text','maxlength="80"') +
        (newProject ? input('address','text','maxlength="150"') + input('client','text','maxlength="100"') + input('assignee','text','maxlength="100"') : '') +
        input('team','text','maxlength="80"') + input('channel','text','maxlength="80"') +
        input('amount','number','min="0.01" step="0.01" max="999999999"') +
        select('category',categories.map(key => [key,label(key)])) +
        input('unit','text','maxlength="20"') + input('description','text','maxlength="200"') +
        '<button class="report-primary" type="submit">' + label('save') + '</button><p class="report-muted" role="status" id="reportEditorStatus"></p></form>');
      const form = sheet.querySelector('#reportEditor'), elements = form.elements;
      elements.date.value = today();
      elements.country.value = filters.country || (filters.currency === 'TJS' ? 'TJ' : 'RU');
      elements.object.value = objectId;
      if (newProject) elements.type.value = 'lead';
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
        elements.objectType.closest('label').hidden = elements.district.closest('label').hidden = Boolean(get('object'));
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
          objectType:obj?.objectType || get('objectType'),district:obj?.district || get('district'),
          address:obj?.address || elements.address?.value.trim(),client:obj?.client || elements.client?.value.trim(),assignee:obj?.assignee || elements.assignee?.value.trim(),
          name:obj?.name || name,note:get('description'),category:kind === 'expense' ? get('category') : '',
          cents:kind === 'hours' || kind === 'quantity' ? 0 : Math.round(value*100),value,unit:get('unit')
        };
        const saved = await saveRecord(row);
        if (!form.isConnected || !sheet.open) return;
        button.disabled = false;
        sheet.querySelector('#reportEditorStatus').textContent = label(saved ? 'saved' : 'failure');
        if (saved && (newProject || objectId) && document.body.dataset.view !== 'report') openObjects(row.object);
        else if (saved) { sheet.close(); render(); }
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
    function previewPoint(event, visible) {
      const point = event.target.closest('[data-day]');
      if (!point || point.contains(event.relatedTarget)) return;
      const hint = root.querySelector('#reportTrendPreview');
      hint.hidden = !visible;
      if (visible) hint.textContent = point.getAttribute('aria-label');
    }
    root.addEventListener('pointerover', event => previewPoint(event,true));
    root.addEventListener('pointerout', event => previewPoint(event,false));
    root.addEventListener('focusin', event => previewPoint(event,true));
    root.addEventListener('focusout', event => previewPoint(event,false));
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
    return {render, openObjects, reset() { filters = defaults(); period = 'week'; custom = null; redrawKey = ''; current = null; if (sheet?.open) sheet.close(); root.replaceChildren(); }};
  }

  window.actReport = {calculate,mount};
})();
