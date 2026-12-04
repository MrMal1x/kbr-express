const LOCATIONS = [
  { id:"nalchik", title:"Нальчик", img:"nalchik.jpg", lat:43.4857, lng:43.6070,
    short:"Столица Кабардино-Балкарии — отправная точка маршрута.",
    text:"Нальчик — столица Кабардино-Балкарии и отправная точка нашего маршрута. Город расположен у подножия Главного Кавказского хребта, и его название переводится как «подкова». По легенде, здесь когда-то жил богатырь, и подкова его коня, упавшая на землю, стала символом города. Нальчик — это курорт: здесь есть целебные минеральные источники, парки и набережная реки Нальчик. Отсюда начинается «Кабардино-Балкарский Экспресс».",
    day:1, transport:"Такси/трансфер по городу", price:"~2 500 ₽/день" },
  { id:"elbrus", title:"Приэльбрусье", emoji:"🏔️", lat:43.2669, lng:42.4778,
    short:"Канатные дороги, обзорные площадки и величие главной вершины Кавказа.",
    text:"Приэльбрусье — сердце Кабардино-Балкарии. Эльбрус имеет много имён: кабардинцы зовут его Ошхамахо — «гора счастья», балкарцы — Минги-Тау — «тысяча гор». По одной из версий, «Эльбрус» происходит от иранского «альборс» — «высокая гора». В древних сказаниях здесь обитали боги, а некоторые верят, что в этих горах скрыта легендарная Шамбала.",
    day:2, transport:"Аренда авто (входит в трансфер дня)", price:"Канатка: ~3 200 ₽" },
  { id:"chegem", title:"Чегемские водопады", emoji:"💧", lat:43.2847, lng:43.1503,
    short:"Каскады воды в скальном ущелье — одна из визитных карточек республики.",
    text:"Чегемское ущелье знаменито водопадами. Название «Чегем» переводят как «сломанная земля»: по легенде, богатырь Карашауай ударил копытом коня, и земля треснула, дав начало реке. А сами водопады называют плачущими. В высокогорном селении жили красавицы с васильковыми глазами. Когда пришли враги, девушки бросились в пропасть, и их волосы, зацепившись за скалы, превратились в водные струи.",
    day:2, transport:"Аренда авто (входит в трансфер дня)", price:"Вход: ~50 ₽" },
  { id:"narzan", title:"Долина Нарзанов", emoji:"🌿", lat:43.6961, lng:42.6775,
    short:"Минеральные источники и целебные воды у подножия гор.",
    text:"Долина Нарзанов — место, где из земли выходят минеральные источники. «Нарзан» переводится с кабардинского как «напиток богатырей»: «нарт» — богатырь, «санэ» — напиток. Легенда рассказывает: жил на Эльбрусе злой дракон. Родился мальчик по имени Нарт и сразился с чудовищем, но ослаб, и дракон приковал его к скале. Каждую весну Нарт плакал, и его слёзы, прожигая камень, выходили целебными источниками. Люди пили эту воду, набирались сил и победили дракона.",
    day:3, transport:"Аренда авто на день", price:"Вход: бесплатно" },
  { id:"lakes", title:"Голубые озёра", emoji:"💙", lat:43.2797, lng:43.5356,
    short:"Кристально чистые воды и уникальные природные ландшафты.",
    text:"Голубые озёра — группа водоёмов с водой пронзительно-голубого цвета. Такой оттенок ей придаёт высокое содержание сероводорода. Нижнее озеро местные называют Церик-Кель. Легенда гласит: однажды над горами пролетал дракон. Герой-богатырь сразил его из лука. Чудовище рухнуло между скал, и на этом месте образовалось озеро. Голубая вода — это кровь или слёзы поверженного дракона.",
    day:3, transport:"Аренда авто по Черекскому району", price:"Вход: ~100 ₽" },
  { id:"ethno", title:"Этнографический комплекс", emoji:"🏘️", lat:43.5100, lng:43.6300,
    short:"Быт и традиции кабардинского и балкарского народов.",
    text:"Этнографический комплекс знакомит с традициями кабардинцев и балкарцев. Здесь можно увидеть жильё, ремёсла, кухню и обычаи гостеприимства. У этих народов гость — посланник Бога. Его сажают за стол, угощают хичинами, айраном и мясом. Старший произносит тост, и без его слова трапеза не начинается. Это ключевая точка для погружения в аутентичность региона.",
    day:4, transport:"Входит в трансфер по городу", price:"Вход: символический" },
  { id:"chateau", title:"Замок Шато Эркен", emoji:"🏰", lat:43.5934, lng:43.8199,
    short:"Кавказский замок с винодельней, построенный по легенде ради вступления в Лигу виноделов.",
    text:"Шато Эркен — замок в романском стиле на острове посреди искусственного озера. «Шато» по-французски — «замок», усадьба аристократа с виноградниками. «Эркен» — фамилия основателя, винодела Тембулата Эркенова. Легенда гласит: он мечтал вступить в международную Лигу виноделов, но туда принимали только владельцев собственного замка. Тогда он построил настоящий замок с башнями и винным подвалом. В подвалах хранится винотека из тысяч бутылок, а вокруг — более тысячи гектаров виноградников.",
    day:4, transport:"Входит в трансфер по городу", price:"Вход: ~100 ₽" },
  { id:"abai-su", title:"Водопад Абай-Су", emoji:"💧", lat:43.18, lng:42.97,
    short:"Один из самых красивых водопадов республики — в глубине гор.",
    text:"Водопад Абай-Су прячется в глубине гор, и дорога к нему — уже часть легенды. Старики рассказывают: Абай-Су — не просто вода, сорвавшаяся со скалы. Это слёзы девушки по имени Абай, которая жила в ауле над ущельем и полюбила джигита из враждебного рода. Когда их тайну раскрыли, ей не позволили уйти к нему. Она поднялась на край обрыва и шагнула вниз — но не упала: ветер подхватил её, как подхватывает птица птенца, и отпустил у самой воды. Говорят, с тех пор водопад не шумит, а поёт — у каждой струи свой голос, и в них слышно имя Абай. Тропа к нему не сложна и подходит всем возрастам. За каждым поворотом — новый вид на ущелья и хребты. Это лучшее место для фотоохоты: снимки отсюда вызывают восхищение даже у тех, кто видел горы сотню раз. Абай-Су не про то, чтобы дойти и вернуться. Он про то, чтобы остановиться и побыть внутри тишины, которую нарушает только падающая вода, всё ещё повторяющая имя девушки.",
    day:5, transport:"Аренда авто с водителем, горные дороги", price:"Вход: бесплатно" },
  { id:"sultan", title:"Водопад Султан", emoji:"💧", lat:43.16, lng:42.95,
    short:"Сосед Абай-Су — каскад в скальном ущелье.",
    text:"Султан — каскад в скальном ущелье, сосед Абай-Су. Но характер у него другой, и легенда другая. Рассказывают: когда-то в этих горах правил владетель по имени Султан — гордый, как сама скала. Он владел ущельем и не пускал к воде никого, кто не мог заплатить ценой, которую он назначал. Люди обходили его земли стороной. Однажды к его порогу пришёл старый пастух — без денег, без даров, с пустыми руками — и попросил напиться. Султан рассмеялся и сказал: «Вода здесь — моя. Пей, если сможешь унести её сам». Старик наклонился к реке, набрал воды в ладони — и река пошла за ним. Не за богатством, не за силой — за тем, что он попросил её с пустыми руками. Султан понял, что вода не принадлежит никому, но было поздно: река рванулась со скалы вниз, и он остался наверху — один, над собственным водопадом. Говорят, Султан шумит громче Абай-Су не потому, что выше, а потому, что до сих пор спорит с водой. Тропа от одного водопада к другому идёт по ущелью — не сложный поход, а приятная прогулка. Два водопада за день — не список достопримечательностей, а одно цельное впечатление: дикая природа, до которой не нужно идти с рюкзаком неделю. Достаточно одного дня и хорошей обуви.",
    day:5, transport:"Аренда авто с водителем, горные дороги", price:"Вход: бесплатно" },
  { id:"rynok", title:"Центральный рынок Нальчика", emoji:"🧀", lat:43.485, lng:43.610,
    short:"Сыры, мёд, специи и домашние сладости — гастрономический финал.",
    text:"Центральный рынок Нальчика — настоящий праздник для всех органов чувств. Яркие прилавки со специями, горы свежих овощей, ароматные травы и, конечно, сыры: балкарский сыр — бишлакъ, кабардинский рассольный, копчёные сорта. Здесь же — знаменитый балкарский мёд и домашние сладости. Рынок на Кавказе — не просто место покупок. Это душа города: здесь слышишь настоящий ритм жизни региона, пробуешь вкус, который ни с чем не спутаешь, и уносишь с собой не сувенир, а кусочек Кабардино-Балкарии. Легенды у рынка нет — и не надо. Легенды живут в горах. Здесь живёт вкус.",
    day:5, transport:"Такси по городу", price:"Бесплатно" }
];

const DAYS = [
  { num:1, title:"Нальчик — ворота Кавказа и величие Приэльбрусья",
    places:"Нальчик · Атажукинский сад · Приэльбрусье · Чегемские водопады",
    transport:"Такси/трансфер по городу + аренда авто Нальчик—Приэльбрусье (туда-обратно)",
    transportCost:"~2 500 ₽/день · ~10 700 ₽/машина",
    tickets:"Канатка: ~3 200 ₽/чел · Водопады: ~50 ₽", total:"~13 950 ₽" },
  { num:2, title:"Долина Нарзанов и тайна Голубых озёр",
    places:"Долина Нарзанов · Голубые озёра",
    transport:"Аренда автомобиля по Черекскому району",
    transportCost:"~8 000 ₽/день",
    tickets:"Озёра: ~100 ₽/чел · Нарзан: бесплатно", total:"~8 100 ₽" },
  { num:3, title:"Этнография и история: душа народа",
    places:"Этнографический комплекс · Замок Шато Эркен",
    transport:"Трансфер по городу и пригороду (~20 км до замка)",
    transportCost:"~2 500 ₽/день",
    tickets:"Этно: символически · Замок: ~100 ₽", total:"~2 600 ₽" },
  { num:4, title:"Дикая природа: водопады Абай-Су и Султан",
    places:"Водопад Абай-Су · Водопад Султан",
    transport:"Аренда авто с водителем, горные дороги",
    transportCost:"~10 700 ₽/машина",
    tickets:"—", total:"~10 700 ₽" },
  { num:5, title:"Гастрономический финал и отъезд",
    places:"Центральный рынок Нальчика · прощальный обед",
    transport:"Такси по городу", transportCost:"~2 500 ₽/день",
    tickets:"—", total:"~2 500 ₽" }
];
const HOTELS = [
  { id:"sindika", title:"Спа-отель «Синдика»", emoji:"🏨", 
    lat:43.4852, lng:43.6050,
    short:"Ресторан с меню «шведский стол» и заказными блюдами.",
    price:"от 4200 ₽/сутки",
    site:"https://spahotelsindica.ru/",
    text:"Спа-отель «Синдика» в Нальчике. На территории работает ресторан с разнообразным сытным меню — как по системе «шведский стол», так и по заказному. Стоимость проживания — от 4200 рублей в сутки." },
  { id:"azimut", title:"«АЗИМУТ Отель Нальчик»", emoji:"🏨", 
    lat:43.4820, lng:43.6115,
    short:"Фитнес-центр, бассейн, SPA, парковка и бесплатный Wi-Fi.",
    price:"от 4000 ₽/сутки",
    site: "https://azimuthotels.com/ru/nalchik/azimut-hotel-nalchik",
    text:"«АЗИМУТ Отель Нальчик». Здесь созданы все условия для комфортного отдыха. В распоряжении гостей высокоскоростной интернет, бесплатная парковка, живописный сад и терраса для загара. Есть фитнес-центр, крытый бассейн, сауна и SPA-комплекс. Стоимость проживания — от 4000 рублей в сутки." },
  { id:"park-hotel", title:"Парк-отель «Нальчик»", emoji:"🌳", 
    lat:43.5010, lng:43.6300,
    short:"Рядом с Курортным озером, парком, зоопарком и рестораном.",
    price:"от 4500 ₽/сутки",
    site: "https://russpass.ru/hotel/698d1b0f061e5dfaf1e01104",
    text:"Парк-отель «Нальчик» расположен в микрорайоне Долинск, рядом с Курортным озером и Источником. В 300 метрах находится ресторан «Звезда Долинска» с европейской и кавказской кухней. Рядом городской парк, зоопарк и парк аттракционов. Стоимость проживания — от 4500 рублей в сутки." }
];

(function renderHotels(){
  var el = document.getElementById("hotels-list");
  if (!el) return;
  HOTELS.forEach(function(h){
    var card = document.createElement("div");
    card.className = "location-card";
    card.innerHTML =
      // Вот тут добавляем тег img по аналогии с локациями
      '<div class="location-image">' +
        '<img src="img/' + h.id + '.jpg" alt="' + h.title + '" loading="lazy" ' +
        'onerror="this.style.display=\'none\';this.parentNode.classList.add(\'no-img\');this.parentNode.setAttribute(\'data-emoji\',\'' + h.emoji + '\')">' +
      '</div>' +
      '<div class="location-body">' +
        '<h3>' + h.title + '</h3>' +
        '<p>' + h.short + '</p>' +
        '<p class="loc-price">💰 ' + h.price + '</p>' +
        '<div class="location-actions">' + 
'<button data-audio-hotel="'  + h.id + '">▶ Слушать</button>' +
  (h.site ? '<a href="' + h.site + '" target="_blank" rel="noopener" class="hotel-site-btn">🌐 Сайт</a>' : '') +
      '</div>';
    el.appendChild(card);
  });
})();

(function renderDays(){
  var el = document.getElementById("days-list");
  if (!el) return;
  DAYS.forEach(function(d){
    var div = document.createElement("div");
    div.className = "day-card";
    div.innerHTML =
      '<div class="day-num">День ' + d.num + '</div>' +
      '<h3>' + d.title + '</h3>' +
      '<p class="day-places">📍 ' + d.places + '</p>' +
      '<div class="day-row"><span>🚐 Транспорт:</span><b>' + d.transport + '</b></div>' +
      '<div class="day-row"><span>💰 Транспорт, стоимость:</span><b>' + d.transportCost + '</b></div>' +
      '<div class="day-row"><span>🎟️ Билеты:</span><b>' + d.tickets + '</b></div>' +
      '<div class="day-row total"><span>Итого за день:</span><b>' + d.total + '</b></div>';
    el.appendChild(div);
  });
  var totalSum = DAYS.reduce(function(s, d){ return s + parseInt(d.total.replace(/[^0-9]/g, ''), 10); }, 0);
  var perPerson = Math.round(totalSum / 4).toLocaleString('ru-RU');
  var sum = document.createElement("div");
  sum.className = "day-summary";
  sum.innerHTML = '<b>💰 Транспорт и билеты (без жилья и еды):</b><br>' +
    'На группу 3–4 чел., 5 дней: <b>~' + totalSum.toLocaleString('ru-RU') + ' ₽</b> · на человека: <b>~' + perPerson + ' ₽</b>';
  el.appendChild(sum);
})();

const listEl = document.getElementById("location-list");
if (listEl) {
  LOCATIONS.forEach(function(loc){
    var card = document.createElement("div");
    card.className = "location-card";
    card.innerHTML =
      '<div class="location-image">' +
      '<img src="img/' + loc.id + '.jpg" alt="' + loc.title + '" loading="lazy" ' +
      'onerror="this.style.display=\'none\';this.parentNode.classList.add(\'no-img\');this.parentNode.setAttribute(\'data-emoji\',\'' + loc.emoji + '\')">' +
      '</div>' +
      '<div class="location-body">' +
        '<h3>' + loc.title + '</h3>' +
        '<p>' + loc.short + '</p>' +
        '<p class="loc-price">📅 День ' + loc.day + ' · ' + loc.price + '</p>' +
        '<div class="location-actions">' +
          '<button data-audio="' + loc.id + '">▶ Слушать</button>' +
          '<button class="secondary" data-map="' + loc.id + '">📍 На карте</button>' +
        '</div>' +
      '</div>';
    listEl.appendChild(card);
  });
}

var map = null;
var markers = {};
if (typeof L !== "undefined") {
  map = L.map("map", { scrollWheelZoom: false }).setView([43.4, 43.1], 8);
  map.attributionControl.setPrefix(false);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }).addTo(map);
  LOCATIONS.forEach(function(loc, i){
    var num = i + 1;
    var icon = L.divIcon({ className: 'tourist-marker', html: '<div class="tourist-pin"><span>' + num + '</span></div>', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36] });
    var m = L.marker([loc.lat, loc.lng], { icon: icon }).addTo(map);
    m.bindPopup(
  '<img src="img/' + loc.id + '.jpg" ' +
  'style="width:100%;max-width:240px;height:140px;object-fit:cover;border-radius:8px;margin-bottom:8px;display:block" ' +
  'onerror="this.style.display=\'none\'">' +
  '<b>' + num + '. ' + loc.title + '</b><br>' +
  '<span style="font-size:.85rem">' + loc.short + '</span>'
);
    markers[loc.id] = m;
  });
  var coords = LOCATIONS.map(function(l){ return [l.lat, l.lng]; });
  if (coords.length) { try { map.fitBounds(L.latLngBounds(coords), { padding: [30, 30] }); } catch(e) {} }
  try {
    fetch('kbr.geojson').then(function(res){ return res.json(); }).then(function(data){
      L.geoJSON(data, { style: { color: '#f4a620', weight: 3, opacity: 0.9, fillColor: '#0b2e4f', fillOpacity: 0.12, dashArray: '8 6' } }).addTo(map);
    }).catch(function(err){ console.warn('borders:', err); });
      // Маркеры отелей на карте
      if (typeof HOTELS !== "undefined") {
        var hotelIcon = L.divIcon({
          className: 'hotel-marker',
          html: '<div class="hotel-pin"><span>🏨</span></div>',
          iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -34]
        });
        HOTELS.forEach(function(h){
          var hm = L.marker([h.lat, h.lng], { icon: hotelIcon }).addTo(map);
            hm.bindPopup(
              '<b>🏨 ' + h.title + '</b><br>' +
              '<span style="font-size:.85rem">' + h.short + '</span><br>' +
              '<b style="color:#2a9d8f">' + h.price + '</b>'
            );
            markers['hotel-' + h.id] = hm;
          });
      }
  } catch(e) { console.warn('borders outer:', e); }
}

var INTRO_TEXT = "Добро пожаловать в проект «Кабардино-Балкарский Экспресс». Это путешествие по сердцу Кавказа: горы, водопады, озёра и живые традиции. Маршрут начинается в Нальчике и идёт через Приэльбрусье, Чегемские водопады, Долину Нарзанов, замок Шато Эркен и этнографический комплекс к Голубым озёрам, а затем — к водопадам Абай-Су и Султану и на рынок Нальчика. Каждая точка хранит свою легенду — слушай и запоминай.";

var playBtn = document.getElementById("play-intro");
if (playBtn) {
  playBtn.addEventListener("click", function(){ playAudio("audio/intro.mp3", INTRO_TEXT, this); });
}

var _currentAudio = null;
var _currentBtn = null;
function _restoreBtn(btn) { if (!btn) return; if (btn.dataset.labelOn) btn.textContent = btn.dataset.labelOn; }

function playAudio(src, fallbackText, btnEl) {
  if (_currentAudio && _currentBtn === btnEl) { _currentAudio.pause(); _currentAudio.currentTime = 0; _currentAudio = null; _currentBtn = null; _restoreBtn(btnEl); return; }
  if (_currentAudio) { _currentAudio.pause(); _currentAudio.currentTime = 0; _restoreBtn(_currentBtn); _currentAudio = null; _currentBtn = null; }
  var a = new Audio(src);
  _currentAudio = a;
  _currentBtn = btnEl || null;
  if (btnEl) { if (!btnEl.dataset.labelOn) btnEl.dataset.labelOn = btnEl.textContent; btnEl.textContent = '⏸ Стоп'; }
  a.addEventListener('ended', function(){ if (_currentAudio === a) { _currentAudio = null; _currentBtn = null; _restoreBtn(btnEl); } });
  a.play().catch(function(){ _restoreBtn(btnEl); _currentAudio = null; _currentBtn = null; speakFallback(fallbackText); });
}

function speakFallback(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text);
  u.lang = "ru-RU"; u.pitch = 0.85; u.rate = 0.9;
  function trySpeak() { var voices = window.speechSynthesis.getVoices(); var mv = voices.find(function(v){ return v.lang.indexOf("ru") === 0 && /yuri|pavel|dmitry|male|муж/i.test(v.name); }); if (mv) u.voice = mv; window.speechSynthesis.speak(u); }
  if (window.speechSynthesis.getVoices().length === 0) { window.speechSynthesis.onvoiceschanged = trySpeak; } else { trySpeak(); }
}

if (listEl) {
  listEl.addEventListener("click", function(e){
    var btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.map && map) {
      var loc = LOCATIONS.find(function(l){ return l.id === btn.dataset.map; });
      if (loc && markers[loc.id]) {
        map.setView([loc.lat, loc.lng], 12, { animate: true });
        markers[loc.id].openPopup();
        document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    if (btn.dataset.audio) {
      var loc2 = LOCATIONS.find(function(l){ return l.id === btn.dataset.audio; });
      if (loc2) playAudio("audio/" + loc2.id + ".mp3", loc2.text, btn);
    }
  });
  var hotelsEl = document.getElementById("hotels-list");
    if (hotelsEl) {
      hotelsEl.addEventListener("click", function(e){
        var btn = e.target.closest("button");
        if (!btn) return;
        if (btn.dataset.audioHotel) {
          var h = HOTELS.find(function(x){ return x.id === btn.dataset.audioHotel; });
        if (h) playAudio("audio/" + h.id + ".mp3", h.text, btn);
      }
    });
}
}
