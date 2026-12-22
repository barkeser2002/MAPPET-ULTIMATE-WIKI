/* Mappet Bootcamp: Mappet panelinin sayfada çalışan küçük kopyası.

   Gerçek panelin bölüm ve alan adlarını (Türkçe dil dosyasındakileri) kullanır, görünüşü temsilidir.
   Öğrencinin kurduğu her şey tek bir JSON nesnesidir ("kurulum", bkz. mappet.js); panel yalnız onu düzenler.
   Kaydet'e basınca, bölüm değişince ve panel kapanınca kaydeder; Mappet de böyle yapar.

   Bölümlerin çoğu ayrı dosyadadır: mpanel-dunya.js, mpanel-npc.js, mgraf.js.

   Her düğme ve alan data-p taşır: canlı dersin yönetmeni yer({ panel: 'kaydet' }) ile onu bulur. */
(function () {
  'use strict';

  var S = window.BootSimge;

  function yap(ad, sinif, yazi) { var e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi !== undefined) e.textContent = yazi; return e; }
  function dugme(sinif, yazi, p, tikla) { var d = yap('button', sinif, yazi); d.type = 'button'; if (p) d.dataset.p = p; if (tikla) d.addEventListener('click', tikla); return d; }
  function sec(s, k) { return k.querySelector(s); }
  function sayi(n) { return n ? n + ' blok' : 'boş'; }

  // ---- Bölümler: [kimlik, ad, simge, ne işe yarar], gerçek paneldeki sırayla ----

  var BOLUM = [
    ['settings', 'Sunucu ayarları', 'redstone', 'Biri girince, sohbete yazınca, blok kırınca kendiliğinden çalışacak genel tetikleyiciler.'],
    ['crafting', 'Üretim masaları', 'crafting_table', 'Kendi tariflerinle açılan üretim ekranları.'],
    ['quests', 'Görevler', 'writable_book', 'Hedefi, ödülü ve açıklaması olan görevler.'],
    ['events', 'Olaylar', 'lever', 'Kod yazmadan, kutuları birbirine bağlayarak kurulan işler.'],
    ['functions', 'Fonksiyonlar', 'redstone_torch', 'Kutularla kurulan hesaplar: değer alır, sonuç verir.'],
    ['dialogues', 'Diyaloglar', 'book', 'Oyuncunun cevap seçtiği konuşmalar.'],
    ['regions', 'Bölgeler', 'glass', 'İçine girince, çıkınca ya da içindeyken çalışan alanlar.'],
    ['condition_models', 'Koşul modelleri', 'glowstone', 'Duruma göre görünüşü değişen bloklar.'],
    ['npcs', "NPC'ler", 'kafa', 'Konuşan, dolaşan, dövüşen karakterler.'],
    ['factions', 'Fraksiyonlar', 'shield', 'Taraflar: kim kime dost, kim düşman.'],
    ['chains', 'Görev zincirleri', 'chainmail_helmet', 'Biri bitince ötekini açan görevler.'],
    ['uis', 'Arayüzler', 'map', 'Oyuncunun ekranına çizilen kendi menülerin.'],
    ['scripts', 'Scriptler', 'paper', 'Kodunu yazdığın yer.'],
    ['huds', 'HUD sahneleri', 'spyglass', 'Oyuncunun ekranında duran şekiller ve modeller.'],
    ['sounds', 'Sesler', 'hopper', 'Kendi ses dosyaların.'],
    ['textures', 'Dokular', 'sign', 'Kendi resimlerin.'],
    ['dimensions', 'Boyutlar', 'ender_eye', 'Kendi dünyaların.'],
    ['logs', 'Loglar', 'clock', 'Scriptlerin yazdığı kayıtlar ve hatalar.'],
    ['security', 'Güvenlik', 'kilit', 'Kim neyi düzenleyebilir.'],
    ['models', 'Modeller', 'chest', 'Kendi modellerin.']
  ];

  // Sunucu ayarlarındaki genel tetikleyiciler
  var GENEL = {
    player_login: ['Oyuncu: giriş yaptı', 'Bir oyuncu sunucuya girince çalışır.'], player_logout: ['Oyuncu: çıkış yaptı', 'Bir oyuncu çıkınca çalışır.'],
    player_chat: ['Oyuncu: sohbet mesajı', 'Sohbete yazılınca çalışır. message değişkeni yazılan metindir. İptal edilirse mesaj görünmez.'],
    player_death: ['Oyuncu: ölüm', 'Bir oyuncu ölünce çalışır.'], player_respawn: ['Oyuncu: yeniden doğdu', 'Oyuncu yeniden doğunca çalışır.'],
    player_item_pickup: ['Oyuncu: bir eşya aldı', 'Yerden eşya alınca çalışır.'], player_rmb: ['Oyuncu: sağ tık (havaya)', 'Havaya sağ tıklayınca çalışır.'],
    player_journal: ['Oyuncu: günlüğü açtı', 'Oyuncu günlüğü (J) açınca çalışır. İptal edilirse günlük açılmaz; kendi menünü burada açabilirsin.'],
    block_break: ['Blok: oyuncu tarafından kırıldı', 'block, meta, x, y, z değişkenleri kırılan bloğu anlatır.'], block_place: ['Blok: oyuncu tarafından yerleştirildi', 'Blok koyunca çalışır.'],
    block_interact: ['Blok: oyuncu etkileşime girdi', 'Bir bloğa sağ tıklayınca çalışır. block, x, y, z değişkenleri tıklanan bloğu anlatır.'],
    entity_damaged: ['Varlık: hasar aldı', 'Özne hasar alan, nesne vurandır. damage değişkeni hasardır.'],
    entity_attacked: ['Varlık: saldırıya uğradı', 'Zırhtan ve dokunulmazlıktan önce çalışır; damage ham hasardır. İptal edilirse vuruş hiç olmamış sayılır.'], entity_death: ['Varlık: öldü', 'Özne ölen, nesne öldürendir.'],
    state_changed: ['Mappet: durum değişti', 'Bir state değişince çalışır.'], server_load: ['Sunucu: yüklendi', 'Sunucu açılınca bir kez çalışır.'], server_tick: ['Sunucu: tik', 'Saniyede 20 kez çalışır. Ağır iş koyma.']
  };

  var ESYA_TETIK = {
    interact_with_air: 'Oyuncu: Havaya tıklayınca', interact_with_entity: 'Oyuncu: Varlıkla etkileşimde', interact_with_block: 'Oyuncu: Blokla etkileşimde', hit_block: 'Oyuncu: Bloğa vurunca',
    attack_entity: 'Varlık: Saldırınca', on_holder_tick: 'Varlık: Elde tutarken her tik', pickup: 'Varlık: Yerden alınca', toss: 'Varlık: Atınca', started_holding: 'Varlık: Elde tutmaya başlayınca', stopped_holding: 'Varlık: Elde tutmayı bırakınca'
  };

  var HEDEF = { global: 'Genel', subject: 'Özne', object: 'Nesne', player: 'Oyuncu', npc: 'NPC' };
  var SESLER = ['entity.player.levelup', 'entity.experience_orb.pickup', 'entity.item.pickup', 'block.note.pling', 'block.note.bell', 'block.note.bass', 'ui.button.click', 'ui.toast.challenge_complete', 'block.chest.open',
    'block.anvil.land', 'block.wooden_door.open', 'entity.villager.yes', 'entity.villager.no', 'entity.generic.explode', 'entity.lightning.thunder', 'entity.wolf.howl', 'entity.enderdragon.growl', 'entity.blaze.shoot', 'item.totem.use'];
  var ESYALAR = ('apple bread cookie cooked_beef golden_apple diamond emerald iron_ingot gold_ingot gold_nugget coal redstone paper book stick feather bone slime_ball ender_pearl arrow bow iron_sword diamond_sword iron_pickaxe iron_helmet leather shield ' +
    'chest crafting_table tripwire_hook torch potion experience_bottle compass clock map name_tag stone dirt log planks').split(' ');

  /** Tetikleyici türleri: [ad, ilk hali, alanlar]. Alan: [anahtar, etiket, tür, ek]. */
  var TETIK = {
    command: ['Komut', { komut: '' }, [['komut', 'Komut', 'yazi', '/ koymadan yaz']]],
    sound: ['Ses olayı', { ses: '', hedef: 'global' }, [['ses', 'Ses olayı', 'ses'], ['hedef', 'Hedef', 'secim', { global: 'Genel', subject: 'Özne' }]]],
    script: ['Script', { ad: '', fonksiyon: '', satirici: false, kod: '' }, [['ad', 'Script', 'ad', 'scripts'], ['fonksiyon', 'Fonksiyon', 'yazi', 'boşsa main'], ['satirici', 'Satır içi', 'evet'], ['kod', 'Kod', 'kod', function (t) { return t.satirici; }]]],
    item: ['Eşya', { mod: 'al', esya: { id: '', n: 1 }, hedef: 'subject' }, [['mod', 'İşlem', 'secim', { al: 'Al', ver: 'Ver' }], ['esya', 'Eşya', 'esya'], ['hedef', 'Hedef', 'secim', { subject: 'Özne', object: 'Nesne', player: 'Oyuncu' }]]],
    state: ['Durum', { anahtar: '', mod: 'ayarla', deger: '0', hedef: 'global' }, [['mod', 'İşlem', 'secim', { ekle: 'Ekle', ayarla: 'Ayarla', kaldir: 'Kaldır' }], ['anahtar', 'Durum anahtarı', 'yazi'], ['deger', 'Değer', 'yazi', '', function (t) { return t.mod !== 'kaldir'; }], ['hedef', 'Hedef', 'secim', HEDEF]]]
  };

  /** Adlı kayıtların formu: bölüm -> { ilk(), alanlar }. Scriptler ayrı çizilir. */
  var FORM = {};

  // ---- Panel ----

  /** s: { Editor, kaydet(kurulum, ne), calistir(ad), degisti(açık mı) } */
  function MPanel(kutu, s) {
    var self = this;
    this.s = s; this.v = {}; this.acik = null; this.kaplama = null; this.sonScript = null; this.bolum = 'settings'; this.secili = {}; this.hatalar = {};
    this.k = yap('div', 'mp'); this.k.hidden = true; this.k.tabIndex = -1;
    this.k.setAttribute('role', 'dialog'); this.k.setAttribute('aria-label', 'Mappet paneli (küçük kopya)');
    kutu.appendChild(this.k);
    this.k.addEventListener('keydown', function (o) {
      if (o.key === 'Escape' && !o.defaultPrevented) { o.preventDefault(); o.stopPropagation(); if (self.kaplama) self.kaplamaKapat(); else self.kapat(); }
      else if ((o.ctrlKey || o.metaKey) && o.key.toLowerCase() === 's') { o.preventDefault(); self.kaydet(true); }
      else if (o.key === 'F6') { o.preventDefault(); o.stopPropagation(); }   // Oyundaki F6 da panel açıkken çalışmaz
    });
    ['pointerdown', 'wheel', 'click'].forEach(function (t) { self.k.addEventListener(t, function (o) { o.stopPropagation(); }, { passive: true }); });
  }

  MPanel.prototype = {
    /** Yeni adım. bolumler: düzenlenebilen bölümler; ötekiler yalnız ne işe yaradığını söyler. */
    kur: function (kurulum, bolumler) {
      if ((bolumler || []).indexOf('settings') >= 0) kurulum.settings = kurulum.settings || {};
      this.v = kurulum; this.izin = bolumler || []; this.bolum = this.izin[0] || 'settings'; this.secili = {}; this.hatalar = {}; this.bildirim = null; this.graf = null;
      var l = Object.keys(kurulum.scripts || {}); this.sonScript = null;
      if (l.length === 1) this.secili.scripts = l[0];
      window.Kayit.hazirla(kurulum); this.npcSekme = 0; this.npcDurum = null; this.durumAcik = this.esikAcik = false;
      this.kaplama = null; this.acik = null; this.k.hidden = true; this.k.replaceChildren(); this.s.degisti(false);
      this.temiz = this.yazi();
    },
    /** yol: 'scripts', 'scripts/merhaba', 'blocks/0', 'items/0'. Boşsa son açık bölüm. */
    ac: function (yol) {
      if (!yol && /^(blocks|items)$/.test(this.bolum)) this.bolum = this.izin.filter(function (x) { return !/^(blocks|items)$/.test(x); })[0] || this.bolum;      // blok ekranı kendiliğinden açılmaz: ilk panel bölümü gelir
      var p = String(yol || this.bolum).split('/'); if (p[0] === 'scripts' && p.length > 2) p = [p[0], p.slice(1).join('/')];      // lib/cuzdan: adında / olan script
      var bl = p[0] === 'blocks' && this.v.blocks[p[1]], bolumu = bl && MPanel.BLOK_BOLUMU[bl.id];
      if (bolumu) { p = [bolumu, p[1]]; }          // bölge ve koşullu model kendi panel bölümünde açılır
      if (/^(blocks|items)$/.test(p[0]) && !(this.v[p[0]] || [])[p[1]]) { if (this.acik) this.kapat(); return; }      // hangi blok olduğu yazılmamış: açılacak ekran yok
      if (p[0] === 'blocks' || p[0] === 'items' || MPanel.EKRAN_CIZ[p[0]]) this.acik = p;
      else { this.acik = ['panel']; this.bolum = p[0]; if (p[1]) this.secili[p[0]] = p[1]; }
      this.kaplama = null; this.k.hidden = false; this.s.degisti(true); this.ciz();
      this.k.focus({ preventScroll: true });
    },
    kapat: function () {
      if (!this.acik) return;
      this.kaydet(); this.acik = null; this.kaplama = null; this.k.hidden = true; this.k.replaceChildren(); this.s.degisti(false);
    },

    // ---- Kaydetme ----

    /** Yapılan işlerin izi (yapilan) düzenleme sayılmaz. */
    yazi: function () { return JSON.stringify(Object.assign({}, this.v, { yapilan: null })); },
    degismis: function () { return this.yazi() !== this.temiz; },
    kaydet: function (elle) {
      var d = this.degismis();
      if (d) { this.temiz = this.yazi(); this.s.kaydet(this.v, this.bolum + (this.secili[this.bolum] ? '/' + this.secili[this.bolum] : '')); }
      if (elle) this.bildir(d ? 'Kaydedildi' : 'Kaydedilecek değişiklik yok');
      this.durumYaz();
    },
    degisti: function () { this.durumYaz(); },
    durumYaz: function () {
      var d = this.k.querySelector('.mp-durum'); if (!d) return;
      var k = !this.degismis();
      d.textContent = k ? 'Kaydedildi' : 'Kaydedilmedi'; d.classList.toggle('degisik', !k);
    },
    bildir: function (yazi, hata) {
      var b = this.k.querySelector('.mp-bildirim'); if (!b) return;
      b.textContent = yazi; b.classList.toggle('hata', !!hata); b.hidden = false;
      clearTimeout(this.saat); if (!hata) this.saat = setTimeout(function () { b.hidden = true; }, 2200);
    },
    calistir: function () {
      var ad = this.secili.scripts;
      if (!ad) return;
      this.kaydet(); delete this.hatalar[ad]; if (this.ed) this.ed.hata(0);
      this.sonScript = ad; this.bildir('Sunucuya gönderildi'); this.s.calistir(ad);
    },
    /** Oyundan gelen script hatası: açık olan o scriptse satırı işaretlenir. */
    hata: function (ad, h) {
      this.hatalar[ad] = h;
      if (this.acik && this.bolum === 'scripts' && this.secili.scripts === ad && this.ed) { this.ed.hata(h.satir || 0); this.bildir((h.satir ? 'Satır ' + h.satir + ': ' : '') + h.mesaj, true); }
    },

    // ---- Çizim ----

    ciz: function () {
      this.ed = null;
      if (!this.acik) return;
      var kal = this.formYeri(JSON.stringify([this.acik, this.bolum, this.secili[this.bolum], this.npcSekme, this.gSekme]));
      if (this.acik[0] === 'panel') this.panelCiz(); else this.ekranCiz(this.acik[0], this.acik[1]);
      this.durumYaz();
      kal();
    },
    /** Form yeniden çizilince kaydırıldığı yerde kalır; başka kayda ya da sekmeye geçince baştan başlar. Çizdikten sonra çağrılacak işlevi döndürür. */
    formYeri: function (imza) {
      var SEC = ['.mp-form', '.mp-tek', '.mp-graf-form'], ayni = this.formImza === imza, yer = SEC.map(function (s) { var e = ayni && this.k.querySelector(s); return e ? e.scrollTop : 0; }, this), self = this;
      this.formImza = imza;
      return function () { SEC.forEach(function (s, i) { var e = yer[i] && self.k.querySelector(s); if (e) e.scrollTop = yer[i]; }); };
    },
    ust: function (baslik) {
      var self = this, u = yap('header', 'mp-ust');
      u.append(yap('strong', '', baslik), yap('span', 'mp-durum'));
      return { u: u, kapat: function () { u.append(dugme('mp-x', 'Kapat', 'kapat', function () { self.kapat(); })); } };
    },
    panelCiz: function () {
      var self = this, nav = yap('nav', 'mp-nav'), b = BOLUM.filter(function (x) { return x[0] === self.bolum; })[0] || BOLUM[0], izinli = this.izin.indexOf(b[0]) >= 0;
      nav.setAttribute('aria-label', 'Panel bölümleri');
      BOLUM.forEach(function (x) {
        var d = dugme(self.izin.indexOf(x[0]) >= 0 ? '' : 'uzak', '', 'bolum/' + x[0], function () { self.kaydet(); self.bolum = x[0]; self.ciz(); self.odak('bolum/' + x[0]); });
        var r = new Image(); r.src = S.simge(x[2]); r.alt = ''; d.append(r, yap('span', '', x[1])); d.title = x[1];
        d.setAttribute('aria-current', x[0] === self.bolum);
        nav.appendChild(d);
      });
      var g = yap('div', 'mp-govde'), u = this.ust(b[1]), ic = yap('div', 'mp-ic');
      this.k.classList.remove('seffaf', 'grafli');
      if (izinli && this.bolum !== 'settings') {
        u.u.append(dugme('mp-kaydet', 'Kaydet', 'kaydet', function () { self.kaydet(true); }));
        if (this.bolum === 'scripts') { var c = dugme('mp-calistir', 'Çalıştır', 'calistir', function () { self.calistir(); }); c.disabled = !this.secili.scripts; u.u.append(c); }
      }
      u.kapat();
      var bl = yap('p', 'mp-bildirim'); bl.hidden = true; bl.setAttribute('role', 'status');
      g.append(u.u, ic, bl);
      this.k.replaceChildren(nav, g);
      var su = sec('[aria-current="true"]', nav); if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = su.offsetLeft - nav.clientWidth / 2 + su.offsetWidth / 2;
      if (!izinli) { ic.className = 'mp-ic mp-tanit'; ic.append(yap('p', '', b[3])); return; }
      this.k.classList.toggle('seffaf', this.bolum === 'regions');
      this.k.classList.toggle('grafli', /^(dialogues|chains|events|functions)$/.test(this.bolum));
      if (MPanel.BOLUM_CIZ[this.bolum]) MPanel.BOLUM_CIZ[this.bolum].call(this, ic); else if (this.bolum === 'settings') this.ayarlarCiz(ic); else this.kayitlarCiz(ic);
    },

    listeCiz: function (ic, adlar, etiket, sec) {
      var self = this, l = yap('div', 'mp-liste');
      adlar.forEach(function (ad) {
        var d = dugme('', etiket(ad), 'kayit/' + ad, function () { sec(ad); });
        d.setAttribute('aria-pressed', self.secili[self.bolum] === ad); l.appendChild(d);
      });
      ic.appendChild(l);
      var s = l.querySelector('[aria-pressed="true"]');
      if (s && l.scrollHeight > l.clientHeight) l.scrollTop += s.getBoundingClientRect().top - l.getBoundingClientRect().top - (l.clientHeight - s.offsetHeight) / 2;
      return l;
    },
    /** Saydam bölümde (bölgeler) dünyanın göründüğü boşluğun ortası, -1 ile 1 arası. */
    bosYer: function () {
      var f = this.k.classList.contains('seffaf') && !this.k.querySelector('.mp-kaplama') && this.k.querySelector('.mp-ic > .mp-form');
      if (!f) return null;
      var k = this.k.getBoundingClientRect(), r = f.getBoundingClientRect(), dar = r.width > k.width * 0.7;
      return dar ? [0, 1 - (r.top - k.top) / k.height] : [(r.right - k.left) / k.width, 0];
    },
    odak: function (p) { var e = this.k.querySelector('[data-p="' + p + '"]'); if (e) e.focus({ preventScroll: true }); },

    /** Sunucu ayarları: solda olaylar, sağda seçilenin tetikleyicileri. */
    ayarlarCiz: function (ic) {
      var self = this, ad = this.secili.settings = this.secili.settings || 'player_login', a = this.v.settings = this.v.settings || {};
      this.listeCiz(ic, ['durumlar'].concat(Object.keys(GENEL)), function (x) { return x === 'durumlar' ? 'Durumlar' : GENEL[x][0] + ((a[x] || []).length ? ' (' + a[x].length + ')' : ''); }, function (x) { self.secili.settings = x; self.ciz(); self.odak('kayit/' + x); });
      var f = yap('div', 'mp-form'); ic.appendChild(f);
      if (ad === 'durumlar') { this.durumCiz(f); return; }
      f.append(yap('h3', '', GENEL[ad][0]), yap('p', '', GENEL[ad][1]));
      this.tetikAlani(f, 'Tetikleyiciler', a, ad, GENEL[ad][0]);
    },

    /** Adlı kayıtlar: + ile ekle, seç, yeniden adlandır, sil. */
    kayitlarCiz: function (ic) {
      var self = this, b = this.bolum, v = this.v[b] = this.v[b] || {}, ad = this.secili[b];
      if (ad && !v[ad] && v[ad] !== '') ad = this.secili[b] = null;
      var l = this.listeCiz(ic, Object.keys(v), function (x) { return x; }, function (x) { self.kaydet(); self.secili[b] = x; self.ciz(); self.odak('kayit/' + x); });
      var alt = yap('div', 'mp-ekle'), f = yap('div', 'mp-form' + (b === 'scripts' ? ' mp-kod' : ''));
      function sor(baslik, ilk, yapilacak) {
        var form = yap('form', 'mp-sor'), i = yap('input'), e = yap('label', '', baslik);
        i.value = ilk; i.maxLength = 40; i.autocomplete = 'off'; i.spellcheck = false; i.dataset.p = 'ad'; e.append(i);
        var t = dugme('mp-tamam', 'Tamam', 'tamam'); t.type = 'submit';
        form.append(e, t, dugme('', 'Vazgeç', 'vazgec', function () { self.ciz(); }));
        form.addEventListener('submit', function (o) { o.preventDefault(); var y = i.value.trim().replace(b === 'scripts' ? /[\\:*?"<>|]|^\/+|\/+$|\.js$/g : /[\\/:*?"<>|]/g, ''); if (y) yapilacak(y); });
        f.className = 'mp-form'; f.replaceChildren(form); i.focus();
      }
      alt.append(dugme('mp-arti', '+ Ekle', '+', function () {
        sor('Bir ad yazın:', '', function (y) { if (v[y] === undefined) v[y] = b === 'scripts' ? 'function main(c)\n{\n    // Buraya kodunu yaz\n}\n' : FORM[b].ilk(); self.secili[b] = y; self.kaydet(); self.ciz(); });
      }));
      if (ad) {
        alt.append(dugme('', 'Yeniden adlandır', 'adlandir', function () { sor('Yeni bir ad yazın:', ad, function (y) { if (y !== ad && v[y] === undefined) { v[y] = v[ad]; delete v[ad]; self.secili[b] = y; self.kaydet(); } self.ciz(); }); }),
          dugme('', 'Sil', 'sil', function () { delete v[ad]; self.secili[b] = null; self.kaydet(); self.ciz(); }));
      }
      l.after(alt); ic.appendChild(f);
      if (ad && (FORM[b] || {}).calistir) {      // sağ üstteki oynat simgesi: kaydeder ve komutu senin adına yollar
        alt.append(dugme('mp-calistir', '▶ ' + FORM[b].calistir[0], 'calistir', function () {
          var y = FORM[b].calistir[1] + ' @p ' + ad;
          self.kaydet();
          if (b === 'quests') { self.ciz(); self.odak('calistir'); self.bildir('Sunucuya gönderildi'); } else self.kapat();
          self.s.is({ tur: 'komut', yazi: y }, 'komut:/' + y);
        }));
      }
      if (!ad) { f.append(yap('p', 'mp-bos', 'Düzenlemeye başlamak için listeden birini seç ya da + ile yenisini ekle.')); return; }
      if (b === 'scripts') {
        var k = yap('div', 'ed'); f.appendChild(k);
        this.ed = new this.s.Editor(k, function (kod) { v[ad] = kod; self.degisti(); }, function () { self.calistir(); });
        this.ed.ayarla(v[ad]);
        this.sonScript = ad;
        if (this.hatalar[ad]) this.hata(ad, this.hatalar[ad]);
        if (MPanel.BETIK) MPanel.BETIK.call(this, f, k, ad, alt);      // mpanel-betik.js: ayarlar, REPL, arama
      } else if (FORM[b].ciz) FORM[b].ciz.call(this, f, v[ad], ad);
      else this.formCiz(f, FORM[b].alanlar, v[ad], ad);
    },

    /** Bloğun ya da eşyanın kendi ekranı (panelin dışında açılır). */
    ekranCiz: function (tur, no) {
      var g = yap('div', 'mp-govde'), ic = yap('div', 'mp-ic mp-tek'), f = yap('div', 'mp-form'), u, v;
      if (MPanel.EKRAN_CIZ[tur]) { v = MPanel.EKRAN_CIZ[tur].call(this, f, no); u = this.ust(v); }
      else if (tur === 'blocks') {
        v = this.v.blocks[no]; u = this.ust(MPanel.EKRAN[v.id] ? MPanel.EKRAN[v.id][0] : 'Tetikleyici bloğu');
        if (MPanel.EKRAN[v.id]) this.formCiz(f, MPanel.EKRAN[v.id][1], v); else {
        this.tetikAlani(f, 'Sol tıklamada olayı tetikle', v, 'sol', 'Sol tık');
        this.tetikAlani(f, 'Sağ tıklamada olayı tetikle', v, 'sag', 'Sağ tık');
        this.formCiz(f, [['carpisir', 'Çarpışabilir', 'evet']], v);
        }
      } else {
        v = this.v.items[no]; u = this.ust('Scriptli eşya yapılandırması');
        this.formCiz(f, [['ad', 'Görünen ad', 'yazi'], ['lore', 'Açıklama', 'satirlar']], v);
        for (var t in ESYA_TETIK) this.tetikAlani(f, ESYA_TETIK[t], v, t, ESYA_TETIK[t]);
      }
      u.kapat(); ic.appendChild(f); g.append(u.u, ic); this.k.replaceChildren(g);
    },

    /** "Tetikleyicileri düzenle..." düğmesi. */
    tetikAlani: function (f, etiket, nesne, anahtar, baslik) {
      var self = this, a = yap('div', 'mp-alan'), n = (nesne[anahtar] || []).length;
      a.append(yap('span', '', etiket), dugme('mp-tetik', 'Tetikleyicileri düzenle... (' + sayi(n) + ')', 'tetik/' + anahtar, function () {
        nesne[anahtar] = nesne[anahtar] || []; self.kaplamaAc({ tur: 'tetik', liste: nesne[anahtar], baslik: baslik, donus: 'tetik/' + anahtar });
      }));
      f.appendChild(a);
    },

    // ---- Üste açılan düzenleyici: solda bloklar, sağda seçilen bloğun alanları ----

    /** Üst üste açılabilir: tetikleyicinin içindeki koşul gibi. Kapanınca altındaki geri gelir. */
    kaplamaAc: function (k) { k.ust = this.kaplama; this.kaplama = k; k.secili = k.liste.length ? 0 : -1; this.kaplamaCiz(); },
    kaplamaKapat: function () { var k = this.kaplama; this.kaplama = k.ust || null; if (k.ust) this.kaplamaCiz(); else { this.ciz(); if (this.bolum === 'settings') this.kaydet(); } this.odak(k.donus); },
    kaplamaCiz: function (menu) {
      var self = this, k = this.kaplama, tablo = MPanel.BLOK[k.tur], e = this.k.querySelector('.mp-kaplama'), eski = e && this.kaplamaCizili === k && k.cizili === k.secili && !menu ? e.querySelector('.mp-form').scrollTop : 0;
      this.kaplamaCizili = k; k.cizili = menu ? -2 : k.secili;
      if (e) e.remove();
      e = yap('div', 'mp-kaplama');
      var u = yap('header', 'mp-ust'), ic = yap('div', 'mp-ic'), l = yap('div', 'mp-liste'), alt = yap('div', 'mp-ekle'), f = yap('div', 'mp-form');
      u.append(yap('strong', '', tablo.baslik + ': ' + k.baslik), dugme('mp-x', 'Tamam', 'bitti', function () { self.kaplamaKapat(); }));
      k.liste.forEach(function (b, i) {
        var d = dugme('', tablo.ozet(b, i), 'blok/' + i, function () { k.secili = i; self.kaplamaCiz(); }); d.setAttribute('aria-pressed', i === k.secili); l.appendChild(d);
      });
      if (!k.liste.length) l.append(yap('p', 'mp-bos', 'Henüz blok yok.'));
      alt.append(dugme('mp-arti', '+ Ekle', 'blok+', function () { self.kaplamaCiz(true); }));
      if (k.secili >= 0) {
        alt.append(dugme('', 'Yukarı', 'yukari', function () { var i = k.secili; if (i > 0) { k.liste.splice(i - 1, 0, k.liste.splice(i, 1)[0]); k.secili--; self.degisti(); self.kaplamaCiz(); } }),
          dugme('', 'Kaldır', 'kaldir', function () { k.liste.splice(k.secili, 1); k.secili = Math.min(k.secili, k.liste.length - 1); self.degisti(); self.kaplamaCiz(); }));
      }
      if (menu) {
        f.append(yap('h3', '', tablo.ekle));
        var m = yap('div', 'mp-turler');
        Object.keys(tablo.turler).forEach(function (t) {
          m.append(dugme('', tablo.turler[t][0], 'tur/' + t, function () { k.liste.push(Object.assign({ tur: t }, tablo.ilk || {}, JSON.parse(JSON.stringify(tablo.turler[t][1])))); k.secili = k.liste.length - 1; self.degisti(); self.kaplamaCiz(); }));
        });
        f.append(m);
      } else if (k.secili >= 0) {
        var b = k.liste[k.secili];
        f.append(yap('h3', '', tablo.turler[b.tur][0]));
        this.formCiz(f, tablo.turler[b.tur][2].concat(tablo.ortak), b, null, function () { var d = l.children[k.secili]; if (d) d.textContent = tablo.ozet(b, k.secili); });
      } else f.append(yap('p', 'mp-bos', '+ ile bir blok ekle.'));
      ic.append(l, alt, f); e.append(u, ic); Array.prototype.forEach.call(this.k.children, function (x) { x.inert = true; }); this.k.appendChild(e);
      f.scrollTop = eski;
    },

    // ---- Form alanları ----

    formCiz: function (f, alanlar, v, ad, bildir) {
      var self = this;
      function degis(yeniden, odak) { self.degisti(); if (bildir) bildir(); if (yeniden) { if (self.kaplama) self.kaplamaCiz(); else self.ciz(); if (odak) self.odak(odak); } }
      alanlar.forEach(function (a) {
        var gorunur = typeof a[3] === 'function' ? a[3] : a[4];
        if (gorunur && !gorunur(v)) return;
        var tur = MPanel.ALAN[a[2]], kap = yap(a[2] === 'evet' || !/^(yazi|sayi|secim|ad|ses|metin)$/.test(a[2]) ? 'div' : 'label', 'mp-alan ' + a[2]);
        if (a[2] !== 'evet') kap.append(yap('span', '', a[1]));
        var e = tur.call(self, v, a, function (yeniden) { degis(yeniden, 'alan/' + a[0]); }, kap);
        if (e) { e.dataset.p = 'alan/' + a[0]; kap.append(e); }
        f.appendChild(kap);
      });
    }
  };

  function girdi(tip, deger, yaz) { var i = yap('input'); i.type = tip; i.value = deger === undefined ? '' : deger; i.autocomplete = 'off'; i.spellcheck = false; function de() { yaz(i.value); } i.addEventListener('input', de); if (tip === 'color') i.addEventListener('change', de); return i; }
  function secmeli(secenek, deger, yaz) {
    var s = yap('select');
    secenek.forEach(function (x) { var o = yap('option', '', x[1]); o.value = x[0]; s.append(o); });
    s.value = deger === undefined ? '' : deger; s.addEventListener('change', function () { yaz(s.value); });
    return s;
  }

  /** Alan türleri: (kayıt, alan, değişti(yeniden çiz), kap) -> kutu */
  MPanel.ALAN = {
    yazi: function (v, a, d) { var i = girdi('text', v[a[0]], function (y) { v[a[0]] = y; d(); }); if (typeof a[3] === 'string') i.placeholder = a[3]; return i; },
    sayi: function (v, a, d) { var i = girdi('number', v[a[0]], function (y) { if (y !== '' && !isNaN(Number(y))) { v[a[0]] = Number(y); d(); } }); i.step = 'any'; return i; },
    metin: function (v, a, d) { var i = yap('textarea'); i.rows = 3; i.value = v[a[0]] || ''; i.addEventListener('input', function () { v[a[0]] = i.value; d(); }); return i; },
    evet: function (v, a, d, kap) {
      var i = yap('input'), l = yap('label'); i.type = 'checkbox'; i.checked = !!v[a[0]]; i.dataset.p = 'alan/' + a[0];
      i.addEventListener('change', function () { v[a[0]] = i.checked; d(true); }); l.append(i, a[1]); kap.append(l); return null;
    },
    secim: function (v, a, d) { return secmeli(Object.keys(a[3]).map(function (x) { return [x, a[3][x]]; }), v[a[0]], function (y) { v[a[0]] = y; d(true); }); },
    ad: function (v, a, d) {
      var l = Object.keys(this.v[a[3]] || {}).map(function (x) { return [x, x]; }), s = v[a[0]];
      if (s && !(this.v[a[3]] || {})[s] && (this.v[a[3]] || {})[s] !== '') l.unshift([s, s + ' (böyle bir kayıt yok)']);
      return secmeli([['', '(seçilmedi)']].concat(l), s, function (y) { v[a[0]] = y; d(); });
    },
    ses: function (v, a, d) { var s = v[a[0]]; return secmeli([['', '(seçilmedi)']].concat((s && SESLER.indexOf(s) < 0 ? [s] : []).concat(SESLER).map(function (x) { return [x, x]; })), s, function (y) { v[a[0]] = y; d(); }); },
    esya: function (v, a, d) {
      var e = v[a[0]] = v[a[0]] || { id: '', n: 1 }, k = yap('div', 'mp-esya'), r = new Image(), self = this; r.alt = '';
      function res() { r.src = S.simge(e.id || 'bilinmeyen'); } res();
      // Gerçek panelde eşya çantandan seçilir: özel adlı olanlar da listededir.
      var oz = {}, oyun = this.s.oyun && this.s.oyun();
      ((oyun && oyun.ben.esyalar) || []).forEach(function (x) { if (x && x.ad) oz[x.id + '|' + x.ad] = { id: x.id, ad: x.ad, lore: x.lore || undefined }; });
      if (e.ad) oz[e.id + '|' + e.ad] = { id: e.id, ad: e.ad, lore: e.lore };
      var s = secmeli([['', '(boş)']].concat(Object.keys(oz).map(function (x) { return [x, oz[x].ad.replace(/§./g, '') + ' (özel)']; }), ESYALAR.concat(e.id && ESYALAR.indexOf(e.id) < 0 ? [e.id] : []).map(function (x) { return [x, S.ad(x)]; })), e.ad ? e.id + '|' + e.ad : e.id, function (y) {
        delete e.ad; delete e.lore; if (oz[y]) Object.assign(e, JSON.parse(JSON.stringify(oz[y]))); else e.id = y; res(); d();
      }), n = girdi('number', e.n, function (y) { e.n = Math.max(1, Math.min(64, Math.round(Number(y)) || 1)); d(); });
      s.setAttribute('aria-label', a[1]); n.min = 1; n.max = 64; n.setAttribute('aria-label', 'Adet'); s.dataset.p = 'alan/' + a[0] + '/id'; n.dataset.p = 'alan/' + a[0] + '/n';
      k.append(r, s, n); return k;
    },
    satirlar: function (v, a, d) { var i = yap('textarea'); i.rows = 2; i.placeholder = 'Her satır ayrı bir açıklama satırı'; i.value = (v[a[0]] || []).join('\n'); i.addEventListener('input', function () { v[a[0]] = i.value ? i.value.split('\n') : []; d(); }); return i; },
    kod: function (v, a, d) { var i = MPanel.ALAN.metin(v, a, d); i.className = 'mp-satirici'; i.rows = 5; i.spellcheck = false; i.placeholder = 'c.getSubject().send("Merhaba");'; return i; },
    tetik: function (v, a, d, kap) {
      var self = this;
      return dugme('mp-tetik', 'Tetikleyicileri düzenle... (' + sayi((v[a[0]] || []).length) + ')', null, function () { v[a[0]] = v[a[0]] || []; self.kaplamaAc({ tur: 'tetik', liste: v[a[0]], baslik: a[1], donus: 'alan/' + a[0] }); });
    }
  };

  /** Üste açılan düzenleyicinin blok tabloları. */
  MPanel.BLOK = {
    tetik: {
      baslik: 'Tetikleyici düzenleyici', ekle: 'Hangi tetikleyici?', turler: TETIK, ilk: { siklik: 1 }, ortak: [['siklik', 'Sıklık', 'sayi']],
      ozet: function (t) {
        var e = t.esya && t.esya.id ? S.ad(t.esya.id) + (t.esya.n > 1 ? ' (' + t.esya.n + ')' : '') : 'eşya seçilmedi';
        var y = { command: t.komut, sound: t.ses, script: t.satirici ? 'satır içi kod' : t.ad && t.ad + (t.fonksiyon ? ' (' + t.fonksiyon + ')' : ''), item: e + (t.mod === 'ver' ? ' ver' : ' al'), state: t.anahtar }[t.tur] || t.ad;
        return TETIK[t.tur][0] + ': ' + (y || 'boş') + (t.siklik > 1 ? ' /' + t.siklik : '');
      }
    }
  };

  MPanel.EKRAN = {}; MPanel.EKRAN_CIZ = {}; MPanel.BLOK_BOLUMU = {}; MPanel.BOLUM_CIZ = {};
  MPanel.arac = { yap: yap, dugme: dugme, girdi: girdi, secmeli: secmeli, sayi: sayi, HEDEF: HEDEF, ESYALAR: ESYALAR };
  MPanel.TETIK = TETIK; MPanel.FORM = FORM; MPanel.BOLUM = BOLUM;
  window.BootMPanel = MPanel;
})();
