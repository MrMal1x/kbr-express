поconst LOCATIONS = [
  { id:"nalchik", title:"Нальчик", emoji:"🏙️", lat:43.4857, lng:43.6070,
    short:"Столица Кабардино-Балкарии — отправная точка маршрута.",
    text:"Нальчик — столица Кабардино-Балкарии и отправная точка нашего маршрута. Город расположен у подножия Главного Кавказского хребта, и его название переводится как «подкова». По легенде, здесь когда-то жил богатырь, и подкова его коня, упавшая на землю, стала символом города. Нальчик — это курорт: здесь есть целебные минеральные источники, парки и набережная реки Нальчик. Отсюда начинается «Кабардино-Балкарский Экспресс»." , day:1, transport:"Такси/трансфер по городу", price:"~2 500 ₽/день"},
  { id:"narzan", title:"Долина Нарзанов", emoji:"🌿", lat:43.6961, lng:42.6775,
    short:"Минеральные источники и целебные воды у подножия гор.",
    text:"Долина Нарзанов — место, где из земли выходят минеральные источники. «Нарзан» переводится с кабардинского как «напиток богатырей»: «нарт» — богатырь, «санэ» — напиток. Легенда рассказывает: жил на Эльбрусе злой дракон. Родился мальчик по имени Нарт и сразился с чудовищем, но ослаб, и дракон приковал его к скале. Каждую весну Нарт плакал, и его слёзы, прожигая камень, выходили целебными источниками. Люди пили эту воду, набирались сил и победили дракона." , day:3, transport:"Аренда авто на день", price:"Вход: бесплатно"},
  { id:"elbrus", title:"Приэльбрусье", emoji:"🏔️", lat:43.2669, lng:42.4778,
    short:"Канатные дороги, обзорные площадки и величие главной вершины Кавказа.",
    text:"Приэльбрусье — сердце Кабардино-Балкарии. Эльбрус имеет много имён: кабардинцы зовут его Ошхамахо — «гора счастья», балкарцы — Минги-Тау — «тысяча гор». По одной из версий, «Эльбрус» происходит от иранского «альборс» — «высокая гора». В древних сказаниях здесь обитали боги, а некоторые верят, что в этих горах скрыта легендарная Шамбала." , day:2, transport:"Аренда авто (входит в трансфер дня)", price:"Канатка: ~3 200 ₽"},
  { id:"chegem", title:"Чегемские водопады", emoji:"💧", lat:43.2847, lng:43.1503,
    short:"Каскады воды в скальном ущелье — одна из визитных карточек республики.",
    text:"Чегемское ущелье знаменито водопадами. Название «Чегем» переводят как «сломанная земля»: по легенде, богатырь Карашауай ударил копытом коня, и земля треснула, дав начало реке. А сами водопады называют плачущими. В высокогорном селении жили красавицы с васильковыми глазами. Когда пришли враги, девушки бросились в пропасть, и их волосы, зацепившись за скалы, превратились в водные струи." , day:2, transport:"Аренда авто (входит в трансфер дня)", price:"Вход: ~50 ₽"},
  { id:"lakes", title:"Голубые озёра", emoji:"💙", lat:43.2797, lng:43.5356,
    short:"Кристально чистые воды и уникальные природные ландшафты.",
    text:"Голубые озёра — группа водоёмов с водой пронзительно-голубого цвета. Такой оттенок ей придаёт высокое содержание сероводорода. Нижнее озеро местные называют Церик-Кель. Легенда гласит: однажды над горами пролетал дракон. Герой-богатырь сразил его из лука. Чудовище рухнуло между скал, и на этом месте образовалось озеро. Голубая вода — это кровь или слёзы поверженного дракона." },

  { id:"chateau", title:"Замок Шато Эркен", emoji:"🏰", lat:43.5934, lng:43.8199,
    short:"Кавказский замок с винодельней, построенный по легенде ради вступления в Лигу виноделов.",
    text:"Шато Эркен — замок в романском стиле на острове посреди искусственного озера. «Шато» по-французски — «замок», усадьба аристократа с виноградниками. «Эркен» — фамилия основателя, винодела Тембулата Эркенова. Легенда гласит: он мечтал вступить в международную Лигу виноделов, но туда принимали только владельцев собственного замка. Тогда он построил настоящий замок с башнями и винным подвалом. В подвалах хранится винотека из тысяч бутылок, а вокруг — более тысячи гектаров виноградников." , day:1, transport:"Входит в трансфер по городу", price:"Вход: ~100 ₽"},
  { id:"ethno", title:"Этнографический комплекс", emoji:"🏘️", lat:43.5100, lng:43.6300,
    short:"Быт и традиции кабардинского и балкарского народов.",
    text:"Этнографический комплекс знакомит с традициями кабардинцев и балкарцев. Здесь можно увидеть жильё, ремёсла, кухню и обычаи гостеприимства. У этих народов гость — посланник Бога. Его сажают за стол, угощают хичинами, айраном и мясом. Старший произносит тост, и без его слова трапеза не начинается. Это ключевая точка для погружения в аутентичность региона." , day:1, transport:"Входит в трансфер по городу", price:"Вход: символический"},
];

const DAYS = [
  {
    num: 1,
    title: "Знакомство с Нальчиком и Замок Шато Эркен",
    places: "Нальчик · Шато Эркен · Этнографический комплекс",
    transport: "Такси или трансфер по городу и пригороду (~20 км до замка)",
    transportCost: "~2 500 ₽/день",
    tickets: "Замок: ~100 ₽/чел · Этно: символически",
    total: "~2 600 ₽"
  },
  {
    num: 2,
    title: "Сердце гор — Приэльбрусье и Чегемские водопады",
    places: "Чегемские водопады · Приэльбрусье",
    transport: "Аренда авто с водителем, Нальчик — Приэльбрусье (туда-обратно)",
    transportCost: "~10 700 ₽/машина",
    tickets: "Водопады: ~50 ₽ · Канатка Эльбрус: ~3 200 ₽/чел",
    total: "~13 950 ₽"
  },
  {
    num: 3,
    title: "Природные сокровища — Голубые озёра и Долина Нарзанов",
    places: "Голубые озёра · Долина Нарзанов",
    transport: "Аренда автомобиля по Черекскому району",
    transportCost: "~8 000 ₽/день",
    tickets: "Озёра: ~100 ₽/чел · Нарзан: бесплатно",
    total: "~8 100 ₽"
  },
  {
    num: 4,
    title: "Природные сокровища — Голубые озёра и Долина Нарзанов",
    places: "Голубые озёра · Долина Нарзанов",
    transport: "Аренда автомобиля по Черекскому району",
    transportCost: "~8 000 ₽/день",
    tickets: "Озёра: ~100 ₽/чел · Нарзан: бесплатно",
    total: "~8 100 ₽"
   }
];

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
  var sum = document.createElement("div");
  sum.className = "day-summary";
  sum.innerHTML = '<b>💰 Общий бюджет (без жилья и еды):</b><br>' +
    'На группу 3–4 чел.: <b>~24 650 ₽</b> · на человека: <b>~7 000–8 000 ₽</b>';
  el.appendChild(sum);
})();

const listEl = document.getElementById("location-list");
LOCATIONS.forEach(function(loc){
  var card = document.createElement("div");
  card.className = "location-card";
  card.innerHTML =
    '<div class="location-image">' + loc.emoji + '</div>' +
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

var map = null;
var markers = {};
if (typeof L !== "undefined") {
  map = L.map("map", { scrollWheelZoom: false }).setView([43.4, 43.1], 8);
  map.attributionControl.setPrefix(false);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: "© OpenStreetMap"
  }).addTo(map);
  LOCATIONS.forEach(function(loc, i){
    var num = i + 1;
    var icon = L.divIcon({
      className: 'tourist-marker',
      html: '<div class="tourist-pin"><span>' + num + '</span></div>',
      iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36]
    });
    var m = L.marker([loc.lat, loc.lng], { icon: icon }).addTo(map);
    m.bindPopup('<b>' + num + '. ' + loc.title + '</b><br><span style="font-size:.85rem">' + loc.short + '</span>');
    markers[loc.id] = m;
  });
  var coords = LOCATIONS.map(function(l){ return [l.lat, l.lng]; });
  try { map.fitBounds(L.latLngBounds(coords), { padding: [30, 30] }); } catch(e) {}

  try {
    fetch('kbr.geojson')
      .then(function(res){ return res.json(); })
      .then(function(data){
        L.geoJSON(data, {
          style: { color: '#f4a620', weight: 3, opacity: 0.9, fillColor: '#0b2e4f', fillOpacity: 0.12, dashArray: '8 6' }
        }).addTo(map);
      })
      .catch(function(err){ console.log('borders:', err); });
  } catch(e) { console.log('borders outer:', e); }
}

var INTRO_TEXT = "Добро пожаловать в проект «Кабардино-Балкарский Экспресс». Это путешествие по сердцу Кавказа: горы, водопады, озёра и живые традиции. Маршрут начинается в Нальчике и идёт через Приэльбрусье, Чегемские водопады, Долину Нарзанов, замок Шато Эркен и этнографический комплекс к Голубым озёрам. Каждая точка хранит свою легенду — слушай и запоминай.";

document.getElementById("play-intro").addEventListener("click", function(){
  playAudio("audio/intro.mp3", INTRO_TEXT, this);
});

var _currentAudio = null;
var _currentBtn = null;
function _restoreBtn(btn) {
  if (!btn) return;
  if (btn.dataset.labelOn) btn.textContent = btn.dataset.labelOn;
}
function playAudio(src, fallbackText, btnEl) {
  if (_currentAudio && _currentBtn === btnEl) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _currentAudio = null;
    _currentBtn = null;
    _restoreBtn(btnEl);
    return;
  }
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _restoreBtn(_currentBtn);
    _currentAudio = null;
    _currentBtn = null;
  }
  var a = new Audio(src);
  _currentAudio = a;
  _currentBtn = btnEl || null;
  if (btnEl) {
    if (!btnEl.dataset.labelOn) btnEl.dataset.labelOn = btnEl.textContent;
    btnEl.textContent = '⏸ Стоп';
  }
  a.addEventListener('ended', function(){
    if (_currentAudio === a) {
      _currentAudio = null;
      _currentBtn = null;
      _restoreBtn(btnEl);
    }
  });
  a.play().catch(function(){
    _restoreBtn(btnEl);
    _currentAudio = null;
    _currentBtn = null;
    speakFallback(fallbackText);
  });
}

function speakFallback(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(text);
  u.lang = "ru-RU";
  u.pitch = 0.85;
  u.rate = 0.9;
  var voices = window.speechSynthesis.getVoices();
  var mv = voices.find(function(v){ return v.lang.indexOf("ru") === 0 && /yuri|pavel|dmitry|male|муж/i.test(v.name); });
  if (mv) u.voice = mv;
  window.speechSynthesis.speak(u);
}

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
