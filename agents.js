(function () {
  'use strict';

  const filterVersion = 2;
  const cities = new Map([
    ['москва', ['Москва', 'RU', '77', 'moskva']],
    ['санкт-петербург', ['Санкт-Петербург', 'RU', '78', 'sankt-peterburg']],
    ['новосибирск', ['Новосибирск', 'RU', '54', 'novosibirsk']],
    ['екатеринбург', ['Екатеринбург', 'RU', '66', 'ekaterinburg']],
    ['казань', ['Казань', 'RU', '16', 'kazan']],
    ['нижний новгород', ['Нижний Новгород', 'RU', '52', 'nizhniy_novgorod']],
    ['челябинск', ['Челябинск', 'RU', '74', 'chelyabinsk']],
    ['красноярск', ['Красноярск', 'RU', '24', 'krasnoyarsk']],
    ['самара', ['Самара', 'RU', '63', 'samara']],
    ['уфа', ['Уфа', 'RU', '02', 'ufa']],
    ['ростов-на-дону', ['Ростов-на-Дону', 'RU', '61', 'rostov-na-donu']],
    ['омск', ['Омск', 'RU', '55', 'omsk']],
    ['краснодар', ['Краснодар', 'RU', '23', 'krasnodar']],
    ['воронеж', ['Воронеж', 'RU', '36', 'voronezh']],
    ['пермь', ['Пермь', 'RU', '59', 'perm']],
    ['сочи', ['Сочи', 'RU', '23', 'sochi']],
    ['владивосток', ['Владивосток', 'RU', '25', 'vladivostok']],
    ['иркутск', ['Иркутск', 'RU', '38', 'irkutsk']],
    ['тюмень', ['Тюмень', 'RU', '72', 'tyumen']],
    ['волгоград', ['Волгоград', 'RU', '34', 'volgograd']],
    ['душанбе', ['Душанбе', 'TJ', '', 'dushanbe']],
    ['худжанд', ['Худжанд', 'TJ', '', 'hudzhand']],
    ['бохтар', ['Бохтар', 'TJ', '', 'kurgan_tyube']],
    ['истаравшан', ['Истаравшан', 'TJ', '', 'istaravshan']]
  ]);
  const aliases = new Map([
    ['moscow', 'москва'], ['спб', 'санкт-петербург'], ['saint petersburg', 'санкт-петербург'],
    ['dushanbe', 'душанбе'], ['хуҷанд', 'худжанд'], ['khujand', 'худжанд'],
    ['курган-тюбе', 'бохтар'], ['bokhtar', 'бохтар']
  ]);
  const tradeTerms = new Map([
    ['сохтмон', 'строительство'], ['таъмир', 'ремонт'], ['кошинкорӣ', 'плиточник'],
    ['насби кошин', 'плиточник'], ['сантехникӣ', 'сантехник'], ['барқчӣ', 'электрик'],
    ['коргари ёрирасон', 'разнорабочий'], ['укладка плитки', 'плиточник']
  ]);
  const geocoded = new Map();
  const workers = /разнорабоч|подсобн[а-яё]* рабоч|рабочи[йе] без опыта/iu;
  const project = /крупн[а-яё]* (?:строительн[а-яё]* )?(?:объект|проект|стройк)|(?:строительств[а-яё]*|реконструкц[а-яё]*)\s+[^.]{0,35}(?:жил[а-яё]* комплекс|многоквартирн[а-яё]* дом|промышленн[а-яё]* объект|завод|метро|мост|тоннел|аэропорт|магистрал|логистическ[а-яё]* комплекс|больниц)|генподряд|монолитн[а-яё]* работы|бригада[^.]{0,35}(?:монолит|арматур|бетон|строитель)|капитальн[а-яё]* строительств/iu;
  const offsiteWork = /работа\s+(?:вахт[а-яё]*\s+)?(?:в|на)\s+(?:другом регион|другом город|территории других|объектах по всей)/iu;
  const military = /(?:^|[^а-яё])(?:(?:сво|днр|лнр|вдв)(?:$|[^а-яё])|окоп|блиндаж|фортификац)|работа\s+тыл|тылов[а-яё]*\s+(?:част|объект|служб)|военн[а-яё]*\s+(?:служб|контракт|част|объект)|вооруженн[а-яё]*\s+сил/iu;

  function normal(value) {
    return String(value || '').toLocaleLowerCase('ru').trim().replace(/ё/g, 'е').replace(/[‐‑–]/g, '-').replace(/\s+/g, ' ');
  }

  function cityName(value) {
    return normal(value).replace(/^(?:город|г\.?|шаҳри)\s+/u, '');
  }

  function isRecent(date, now = Date.now()) {
    const age = now - Date.parse(date);
    return age >= 0 && age < 7 * 86400000;
  }

  function knownCity(key) {
    const entry = cities.get(aliases.get(key) || key);
    if (!entry) return null;
    const [name, code, region, slug] = entry;
    return {name, code, region, slug};
  }

  async function fetchJson(url, signal) {
    const request = new AbortController();
    const cancel = () => request.abort();
    if (signal.aborted) cancel();
    else signal.addEventListener('abort', cancel, {once: true});
    const timeout = setTimeout(cancel, 12000);
    try {
      const response = await fetch(url, {signal: request.signal, credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!response.ok) throw new Error('Source request failed');
      return await response.json();
    } finally {
      clearTimeout(timeout);
      signal.removeEventListener('abort', cancel);
    }
  }

  async function locate(city, signal) {
    const key = cityName(city);
    if (geocoded.has(key)) return geocoded.get(key);
    const known = knownCity(key);
    if (known) return known;
    const url = new URL('https://photon.komoot.io/api/');
    url.searchParams.set('q', city);
    url.searchParams.set('limit', '5');
    url.searchParams.set('layer', 'city');
    const data = await fetchJson(url, signal);
    const requested = cityName(city.split(',')[0]);
    const canonical = aliases.get(requested) || requested;
    const match = (data.features || []).map(entry => entry.properties).find(place => {
      if (!place || !/^[A-Z]{2}$/u.test(place.countrycode)) return false;
      const name = cityName(place.name);
      return (aliases.get(name) || name) === canonical;
    });
    if (!match) return null;
    const knownMatch = knownCity(requested);
    const location = knownMatch?.code === match.countrycode ? knownMatch
      : {name: match.name, code: match.countrycode, region: '', slug: ''};
    if (geocoded.size >= 24) geocoded.delete(geocoded.keys().next().value);
    geocoded.set(key, location);
    return location;
  }

  function marketLinks(location, role, term, language) {
    if (!location.slug) return [];
    if (role === 'helpers' || role === 'developers') {
      const query = term || (role === 'helpers' ? 'разнорабочий' : 'разработчик');
      if (location.code === 'RU') {
        const services = new URL('https://www.avito.ru/' + location.slug + '/predlozheniya_uslug');
        services.searchParams.set('q', query);
        return [{name:'Авито Услуги',href:services.href}];
      }
      if (location.code === 'TJ') {
        const url = new URL('https://somon.tj/biznes-i-uslugi/' + location.slug + '/');
        url.searchParams.set('q',query);
        return [{name:'Somon.tj',href:url.href}];
      }
      return [];
    }
    if (location.code === 'RU') {
      const url = new URL('https://www.avito.ru/' + location.slug + '/vakansii');
      const work = tradeTerms.get(normal(term)) || term;
      const category = role === 'workers' ? 'разнорабочий' : role === 'projects' ? 'строительная бригада' : '';
      url.searchParams.set('q', [category, work && normal(work) !== category ? work : ''].filter(Boolean).join(' ') || 'строительство');
      const links = [{name: 'Авито', href: url.href}];
      const area = location.slug === 'moskva' ? '1' : location.slug === 'sankt-peterburg' ? '2' : '';
      if (area) {
        links.push({name: 'Юла', href: 'https://youla.ru/' + location.slug + '/rabota'});
        const hh = new URL('https://hh.ru/search/vacancy');
        hh.searchParams.set('area', area);
        hh.searchParams.set('text', url.searchParams.get('q'));
        links.push({name: 'HeadHunter', href: hh.href});
      }
      if (role === 'workers') {
        const services = new URL('https://www.avito.ru/' + location.slug + '/predlozheniya_uslug');
        services.searchParams.set('q', 'разнорабочие');
        links.push({name: 'Авито Услуги', href: services.href});
      }
      if (role === 'projects' && location.slug === 'moskva') {
        links.push({name: 'Профи.ру', href: 'https://profi.ru/rabota/remont/zakazy-na-kommercheskoe-stroitelstvo/'});
      } else if (role === 'projects' && location.slug === 'sankt-peterburg') {
        links.push({name: 'Профи.ру', href: 'https://profi.ru/geo-spb/rabota/remont/zakazy-na-stroitelstvo/'});
      }
      return links;
    }
    if (location.code === 'TJ') {
      const prefix = language === 'tg' ? '/tg' : '';
      const category = role === 'workers' ? 'rabochi-personal-raznorabochii' : 'stroitelstvo';
      const links = [{name: 'Somon.tj', href: 'https://somon.tj' + prefix + '/vakansii/' + category + '/' + location.slug + '/'}];
      if (location.slug === 'dushanbe') links.push({name: 'OLA.TJ', href: 'https://www.ola.tj/dusanbe/category/vakansii'});
      return links;
    }
    return [];
  }

  function localAddress(vacancy, city) {
    const target = cityName(city);
    const addresses = vacancy.addresses?.address;
    if (!Array.isArray(addresses) || !addresses.length) return '';
    const local = addresses.map(entry => {
      const address = typeof entry.location === 'string' ? entry.location : '';
      const parts = address.split(',').map(normal);
      const towns = parts.filter(part => /^(?:город|г\.?)\s+/u.test(part)).map(cityName);
      if (towns.length) return towns.every(town => town === target) ? address : '';
      return parts.some(part => part === target) ? address : '';
    });
    return local.every(Boolean) ? local[0] : '';
  }

  function vacancyCard(vacancy, location, role, work) {
    const title = typeof vacancy?.['job-name'] === 'string' ? vacancy['job-name'].trim() : '';
    const href = typeof vacancy?.vac_url === 'string' ? vacancy.vac_url : '';
    if (!/[а-яёғӣқӯҳаҷ]/iu.test(title) || !/^https:\/\/trudvsem\.ru\/vacancy\/card\/[^/]+\/[^/]+$/u.test(href)) return null;
    const address = localAddress(vacancy, location.name);
    if (!address) return null;
    const namedCities = [...title.matchAll(/(?:^|[\s(])(?:г\.\s*|(?:г|город)\s+)([а-яё]+(?:[ -][а-яё]+){0,2})(?=$|[),.])/giu)];
    if (namedCities.some(match => cityName(match[1]) !== cityName(location.name))) return null;
    const workMode = normal(vacancy.schedule) + ' ' + normal(vacancy.workPlaceType);
    if (/вахт|дистанц|удален/iu.test(workMode)) return null;
    const duty = normal(vacancy.duty).replace(/<[^>]+>/gu, ' ');
    if (offsiteWork.test(duty)) return null;
    const description = title + ' ' + duty;
    if (military.test(description)) return null;
    const large = project.test(description);
    if (role === 'projects' && !large) return null;
    if (role === 'workers' && !workers.test(title)) return null;
    const match = Boolean(work && normal(title).includes(normal(work)));
    const salary = vacancy.salary_min > 0
      ? {min: Number(vacancy.salary_min), max: Number(vacancy.salary_max) || 0} : null;
    const date = typeof vacancy['creation-date'] === 'string' ? vacancy['creation-date'] : '';
    const score = Number(match) * 5 + Number(large) * 2 + Number(Boolean(salary)) + Number(isRecent(date));
    const compactAddress = [...new Set(address.split(',').map(part => part.trim()).filter(Boolean))].join(', ');
    return {title, href, address: compactAddress, salary, large, match, score, date};
  }

  async function vacancies(location, role, work, signal) {
    const root = 'https://opendata.trudvsem.ru/api/v1/vacancies';
    const terms = role === 'workers' ? ['разнорабочий', 'подсобный рабочий']
      : role === 'projects' ? [work || 'строительство', 'строительная бригада', 'жилой комплекс']
      : [work || 'строительство'];
    const feed = async (term, offset) => {
      const url = new URL(root + (location.region ? '/region/' + location.region : ''));
      url.searchParams.set('text', term);
      url.searchParams.set('limit', '100');
      url.searchParams.set('offset', String(offset));
      const data = await fetchJson(url, signal);
      if (!Array.isArray(data.results?.vacancies) && Number(data.meta?.total) !== 0) throw new Error('Invalid vacancy feed');
      return (data.results?.vacancies || []).map(entry => vacancyCard(entry.vacancy, location, role, work)).filter(Boolean);
    };
    const feeds = await Promise.allSettled([...new Set(terms)].map(term => feed(term, 0)));
    const successful = feeds.filter(entry => entry.status === 'fulfilled');
    if (!successful.length) throw feeds[0].reason;
    const cards = successful.flatMap(entry => entry.value);
    if (!cards.length && !location.region && !signal.aborted) {
      cards.push(...await feed(terms[0], 1).catch(() => []));
    }
    const unique = new Map(cards.map(item => [item.href, item]));
    return [...unique.values()].sort((a, b) => b.score - a.score || b.date.localeCompare(a.date)).slice(0, 18);
  }

  async function developerProfiles(location, trade, signal) {
    const cities = {moskva:'Moscow', 'sankt-peterburg':'Saint Petersburg', dushanbe:'Dushanbe', hudzhand:'Khujand'};
    const city = cities[location.slug] || location.name;
    const safeTerm = trade.trim();
    const language = /^[a-z][a-z0-9+#.-]{0,30}$/i.test(safeTerm) ? safeTerm : '';
    const url = new URL('https://api.github.com/search/users');
    if (safeTerm && !language) return [];
    url.searchParams.set('q', 'type:user repos:>0 location:"' + city + '"' + (language ? ' language:"' + language + '"' : ''));
    url.searchParams.set('per_page', '12');
    const data = await fetchJson(url, signal);
    return data.items.filter(user => /^[a-z0-9-]+$/i.test(user.login)).map(user => ({
      title:user.login, href:'https://github.com/' + user.login, address:location.name
    }));
  }

  async function search(role, city, trade, signal, language) {
    const location = await locate(city, signal);
    if (!location) return {location, items: [], links: []};
    const work = tradeTerms.get(normal(trade)) || trade;
    const links = marketLinks(location, role, work, language);
    if (role === 'developers' && ['RU','TJ'].includes(location.code)) {
      const result = {location, items:[], links, candidates:true, source:'github', filterVersion};
      try { result.items = await developerProfiles(location, work, signal); }
      catch (error) { if (signal.aborted) throw error; result.unavailable = true; }
      return result;
    }
    if (role === 'helpers' || role === 'developers') return {location,items:[],links,source:null,candidates:true};
    if (location.code !== 'RU') return {location, items: [], links, source: null};
    try {
      return {location, items: await vacancies(location, role, work, signal), links, source: 'trudvsem', filterVersion};
    } catch (error) {
      if (signal.aborted) throw error;
      return {location, items: [], links, source: 'trudvsem', unavailable: true};
    }
  }

  window.actAgentSearch = {search, marketLinks, filterVersion, isRecent};
})();
