(function () {
  'use strict';

  const trades = [
    [/плит|кафел|кошин|til(e|er|ing)/iu, 'tiler', /плит|кафел|кошин|tile|tiling/iu, 'Плиточные работы'],
    [/сантех|обтаъмин|plumb/iu, 'plumber', /сантех|plumb|water supply|sewer/iu, 'Сантехника'],
    [/электр|барқ|electr/iu, 'electrician', /электр|барқ|electr|wiring/iu, 'Электромонтаж'],
    [/маляр|покрас|рангубор|paint/iu, 'painter', /маляр|покрас|рангубор|paint/iu, 'Малярные работы'],
    [/кровл|крыш|боми|roof/iu, 'roofer', /кровл|крыш|roof/iu, 'Кровельные работы'],
    [/столяр|плотни|дуред|carpent/iu, 'carpenter', /столяр|плотни|carpent|joinery/iu, 'Столярные работы'],
    [/полы|полов|фарш|floor/iu, 'floorer', /полы|полов|фарш|floor/iu, 'Устройство полов'],
    [/ремонт|отделк|таъмир|repair|renovat/iu, 'handicraft', /ремонт|отделк|таъмир|repair|renovat|rehabilitat/iu, 'Ремонт и отделка']
  ];
  const construction = /строит|сохтмон|construction|civil works|building works|renovat|ремонт|rehabilitat/iu;
  const geocoded = new Map();

  async function json(url, signal) {
    const response = await fetch(url, {signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
    if (!response.ok) throw new Error('Source request failed');
    return response.json();
  }

  async function locate(city, signal) {
    const key = city.toLocaleLowerCase();
    if (geocoded.has(key)) return geocoded.get(key);
    const url = new URL('https://photon.komoot.io/api/');
    url.searchParams.set('q', city);
    url.searchParams.set('limit', '1');
    ['city', 'district', 'locality'].forEach(layer => url.searchParams.append('layer', layer));
    const data = await json(url, signal);
    const place = data.features?.[0];
    if (!place) return null;
    const [longitude, latitude] = place.geometry?.coordinates || [];
    const {name, city: parent, country, countrycode} = place.properties || {};
    if (!/^[A-Z]{2}$/u.test(countrycode) || !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
        Math.abs(latitude) > 90 || Math.abs(longitude) > 180) return null;
    const location = {name: name || parent || city, country: country || countrycode, code: countrycode, latitude, longitude};
    if (geocoded.size >= 24) geocoded.delete(geocoded.keys().next().value);
    geocoded.set(key, location);
    return location;
  }

  async function tenders(location, keywords, trade, signal) {
    const url = new URL('https://freetender.net/feed.json');
    url.searchParams.set('country', location.code);
    url.searchParams.set('sector', 'construction-infrastructure');
    const data = await json(url, signal);
    if (!Array.isArray(data.items)) throw new Error('Invalid tender feed');
    const distinct = new Set();
    const today = Date.now();
    return data.items.flatMap(item => {
      const {buyer, closing_date: deadline, notice_type: type} = item._tender || {};
      const title = item.title?.trim();
      const href = typeof item.url === 'string' && item.url.startsWith(url.origin + '/tender/') ? item.url : '';
      if (!title || !href || !Number.isFinite(Date.parse(deadline)) ||
          Date.parse(deadline) <= today || !['tender', 'rfq', 'rfp', 'eoi', 'bid'].includes(type)) return [];
      const key = [title.toLocaleLowerCase(), buyer, deadline].join('\n');
      if (distinct.has(key)) return [];
      distinct.add(key);
      const description = (title + ' ' + (item.content_text || '')).toLocaleLowerCase();
      const exact = keywords.some(term => description.includes(term)) || Boolean(trade?.[2].test(description));
      if (!exact && !construction.test(description)) return [];
      const local = description.includes(location.name.toLocaleLowerCase());
      return [{title, href, buyer, deadline, exact, score: Number(exact) * 2 + Number(local)}];
    }).sort((a, b) => b.score - a.score || Date.parse(a.deadline) - Date.parse(b.deadline)).slice(0, 12);
  }

  async function contractors(location, trade, signal) {
    const url = new URL('https://overpass.private.coffee/api/interpreter');
    const radius = '(around:15000,' + location.latitude.toFixed(4) + ',' + location.longitude.toFixed(4) + ')';
    const craft = trade && trade[1] !== 'handicraft' ? ';nwr' + radius + '["craft"="' + trade[1] + '"]["name"]' : '';
    url.searchParams.set('data', '[out:json][timeout:10];(nwr' + radius + '["office"="construction_company"]["name"]' + craft + ';);out tags 40;');
    const data = await json(url, signal);
    if (!Array.isArray(data.elements) || data.remark) throw new Error('Invalid directory response');
    const distinct = new Set();
    return data.elements.flatMap(element => {
      const tags = element.tags || {};
      const title = tags['name:ru'] || tags.name;
      if (!title || !['node', 'way', 'relation'].includes(element.type) || !Number.isSafeInteger(element.id)) return [];
      const exact = Boolean(trade && tags.craft === trade[1]);
      return [{
        title, exact, category: exact ? trade[3] : 'Строительная компания',
        address: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(', '),
        href: 'https://www.openstreetmap.org/' + element.type + '/' + element.id
      }];
    }).sort((a, b) => Number(b.exact) - Number(a.exact)).filter(item => {
      const key = item.title.toLocaleLowerCase();
      if (distinct.has(key)) return false;
      distinct.add(key);
      return true;
    }).slice(0, 12);
  }

  async function contractDirectory(location, keywords, trade, signal) {
    const url = new URL('agent-contractors.json', document.baseURI);
    const data = await json(url, signal);
    const records = data.countries?.[location.code];
    if (!records?.length) return null;
    const items = records.map(record => {
      const work = record.work.toLocaleLowerCase();
      const exact = keywords.some(term => work.includes(term)) || Boolean(trade?.[2].test(work));
      return {
        title: record.title, work: record.work, exact,
        href: 'https://projects.worldbank.org/en/projects-operations/contractoverview/' + record.id
      };
    }).sort((a, b) => Number(b.exact) - Number(a.exact)).slice(0, 12);
    return {location, items, source: 'worldBank', date: data.date};
  }

  async function search(role, city, work, signal) {
    const location = await locate(city, signal);
    if (!location) return {location, items: []};
    const trade = trades.find(entry => entry[0].test(work));
    const keywords = work.toLocaleLowerCase().split(/[^\p{L}\p{N}]+/u).filter(word => word.length >= 4);
    if (role === 'clients') {
      return {location, items: await tenders(location, keywords, trade, signal), source: 'freeTender'};
    }
    const directory = await contractDirectory(location, keywords, trade, signal);
    if (directory) return directory;
    return {location, items: await contractors(location, trade, signal), source: 'openStreetMap'};
  }

  window.actAgentSearch = {search};
})();
