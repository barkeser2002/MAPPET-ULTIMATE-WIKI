/* Mappet Bootcamp: tarayıcıda çalışan taklit Mappet dünyası.

   Gerçek Mappet değildir. Derslerde geçen emirlerin Mappet kaynağında yazan
   davranışını taklit eder: sohbet, can, eşya, state, zamanlama, basit düşme.
   Taklit edilmeyen bir yöntem çağrılırsa bunu açıkça söyler (derleyici.js).

   Hem Web Worker'da (self.Taklit) hem Node'da (module.exports) çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./derleyici.js'));
  else kok.Taklit = kur(kok.Derleyici);
})(typeof self !== 'undefined' ? self : this, function (D) {
  'use strict';

  var JavaListe = D.JavaListe;

  // ---- Oyundaki adlar (1.12.2) ----
  // Yanlış adla çağrılan eşya gerçek oyunda da boş gelir; bu yüzden liste tam tutulur.

  var BLOKLAR = ('air stone grass dirt cobblestone planks sapling bedrock flowing_water water flowing_lava lava sand gravel gold_ore ' +
    'iron_ore coal_ore log leaves sponge glass lapis_ore lapis_block dispenser sandstone noteblock bed golden_rail detector_rail ' +
    'sticky_piston web tallgrass deadbush piston wool yellow_flower red_flower brown_mushroom red_mushroom gold_block iron_block ' +
    'stone_slab brick_block tnt bookshelf mossy_cobblestone obsidian torch fire mob_spawner oak_stairs chest redstone_wire diamond_ore ' +
    'diamond_block crafting_table wheat farmland furnace lit_furnace ladder rail stone_stairs lever stone_pressure_plate iron_door ' +
    'wooden_pressure_plate redstone_ore redstone_torch stone_button snow_layer ice snow cactus clay reeds jukebox fence pumpkin ' +
    'netherrack soul_sand glowstone portal lit_pumpkin stained_glass trapdoor monster_egg stonebrick iron_bars glass_pane melon_block ' +
    'vine fence_gate brick_stairs stone_brick_stairs mycelium waterlily nether_brick nether_brick_fence nether_brick_stairs ' +
    'enchanting_table cauldron end_portal_frame end_stone dragon_egg redstone_lamp lit_redstone_lamp wooden_slab sandstone_stairs ' +
    'emerald_ore ender_chest tripwire_hook emerald_block spruce_stairs birch_stairs jungle_stairs command_block beacon cobblestone_wall ' +
    'flower_pot wooden_button skull anvil trapped_chest light_weighted_pressure_plate heavy_weighted_pressure_plate daylight_detector ' +
    'redstone_block quartz_ore hopper quartz_block quartz_stairs activator_rail dropper stained_hardened_clay stained_glass_pane ' +
    'leaves2 log2 acacia_stairs dark_oak_stairs slime barrier iron_trapdoor prismarine sea_lantern hay_block carpet hardened_clay ' +
    'coal_block packed_ice double_plant red_sandstone red_sandstone_stairs stone_slab2 end_rod chorus_plant chorus_flower purpur_block ' +
    'purpur_pillar purpur_stairs purpur_slab end_bricks grass_path magma nether_wart_block red_nether_brick bone_block observer ' +
    'white_shulker_box concrete concrete_powder structure_block spruce_fence birch_fence jungle_fence dark_oak_fence acacia_fence').split(' ');

  var ESYALAR = ('iron_shovel iron_pickaxe iron_axe flint_and_steel apple bow arrow coal diamond iron_ingot gold_ingot iron_sword ' +
    'wooden_sword wooden_shovel wooden_pickaxe wooden_axe stone_sword stone_shovel stone_pickaxe stone_axe diamond_sword diamond_shovel ' +
    'diamond_pickaxe diamond_axe stick bowl mushroom_stew golden_sword golden_shovel golden_pickaxe golden_axe string feather gunpowder ' +
    'wooden_hoe stone_hoe iron_hoe diamond_hoe golden_hoe wheat_seeds bread leather_helmet leather_chestplate leather_leggings ' +
    'leather_boots chainmail_helmet chainmail_chestplate chainmail_leggings chainmail_boots iron_helmet iron_chestplate iron_leggings ' +
    'iron_boots diamond_helmet diamond_chestplate diamond_leggings diamond_boots golden_helmet golden_chestplate golden_leggings ' +
    'golden_boots flint porkchop cooked_porkchop painting golden_apple sign wooden_door bucket water_bucket lava_bucket minecart saddle ' +
    'redstone snowball boat leather milk_bucket brick clay_ball paper book slime_ball chest_minecart furnace_minecart egg compass ' +
    'fishing_rod clock glowstone_dust fish cooked_fish dye bone sugar cake repeater cookie filled_map shears melon pumpkin_seeds ' +
    'melon_seeds beef cooked_beef chicken cooked_chicken rotten_flesh ender_pearl blaze_rod ghast_tear gold_nugget nether_wart potion ' +
    'glass_bottle spider_eye fermented_spider_eye blaze_powder magma_cream brewing_stand ender_eye speckled_melon spawn_egg ' +
    'experience_bottle fire_charge writable_book written_book emerald item_frame carrot potato baked_potato poisonous_potato map ' +
    'golden_carrot carrot_on_a_stick nether_star pumpkin_pie fireworks firework_charge enchanted_book comparator netherbrick quartz ' +
    'tnt_minecart hopper_minecart prismarine_shard prismarine_crystals rabbit cooked_rabbit rabbit_stew rabbit_foot rabbit_hide ' +
    'armor_stand iron_horse_armor golden_horse_armor diamond_horse_armor lead name_tag command_block_minecart mutton cooked_mutton ' +
    'banner end_crystal chorus_fruit popped_chorus_fruit beetroot beetroot_seeds beetroot_soup dragon_breath splash_potion ' +
    'spectral_arrow tipped_arrow lingering_potion shield elytra totem_of_undying shulker_shell iron_nugget knowledge_book ' +
    'record_13 record_cat mappet:npc_tool').split(' ');

  var VARLIKLAR = ('pig cow sheep chicken wolf ocelot horse rabbit villager zombie skeleton creeper spider enderman slime witch blaze ' +
    'ghast wither_skeleton husk stray endermite silverfish cave_spider magma_cube guardian shulker bat squid mooshroom snowman ' +
    'villager_golem donkey mule llama parrot polar_bear zombie_villager zombie_pigman vex evocation_illager vindication_illager ' +
    'armor_stand lightning_bolt tnt fireball arrow snowball').split(' ');

  var PARCACIKLAR = ('explode largeexplode hugeexplosion fireworksSpark bubble splash wake suspended depthsuspend crit magicCrit smoke ' +
    'largesmoke spell instantSpell mobSpell mobSpellAmbient witchMagic dripWater dripLava angryVillager happyVillager townaura note ' +
    'portal enchantmenttable flame lava footstep cloud reddust snowballpoof snowshovel slime heart barrier iconcrack blockcrack ' +
    'blockdust droplet take mobappearance dragonbreath endRod damageIndicator sweepAttack fallingdust totem spit').split(' ');

  var IKSIRLER = ('speed slowness haste mining_fatigue strength instant_health instant_damage jump_boost nausea regeneration resistance ' +
    'fire_resistance water_breathing invisibility blindness night_vision hunger weakness poison wither health_boost absorption ' +
    'saturation glowing levitation luck unluck').split(' ');

  function kume(liste) { var k = Object.create(null); liste.forEach(function (x) { k[x] = 1; }); return k; }
  var BLOK_K = kume(BLOKLAR), ESYA_K = kume(ESYALAR), VARLIK_K = kume(VARLIKLAR), PARCACIK_K = kume(PARCACIKLAR), IKSIR_K = kume(IKSIRLER);

  function kisa(id) { return String(id).toLowerCase().replace(/^minecraft:/, ''); }

  /** Sunucu bir varlığı ararken önce yazıyı UUID'ye çevirir; boş yazı hatadır. */
  function uuidMi(u) { if (!/^[\w-]+$/.test(String(u === null || u === undefined ? '' : u))) hataAt('Invalid UUID string: ' + (u || ''), u ? '"' + u + '" bir UUID değil.' : 'Boş yazıyla varlık aranmaz. Önce yazının dolu olduğuna bak: id ? c.getServer().getEntity(id) : null'); }
  function hataAt(mesaj, aciklama) { throw new D.ScriptHatasi(D.hata('calisma', null, null, mesaj, aciklama)); }

  function sayi(x, ad) {
    var n = x === null || x === undefined || x === '' ? NaN : Number(x);
    if (isNaN(n)) {
      hataAt('Can not invoke method ' + ad + ' with the passed arguments; they do not match any of its method signatures.',
        ad + ' burada bir sayı bekliyordu, ' + (x === undefined ? 'boş (undefined) bir değer' : '"' + x + '"') + ' geldi.');
    }
    return n;
  }

  /** Java'nın int beklediği yere verilen kesirli sayı: kesri atılır, yuvarlanmaz (-0.5 sıfır olur). */
  function tam(x, ad) { return Math.trunc(sayi(x, ad)) + 0; }

  /** Yöntemleri sınıf adıyla işaretler; derleyici imzaları bu ada göre denetler. */
  function sinif(ad, yontemler, ust) {
    var temel = Object.create(ust || Object.prototype);
    for (var k in yontemler) temel[k] = yontemler[k];
    Object.defineProperty(temel, '__sinif', { value: ad });
    return temel;
  }

  function yeni(temel, ham) {
    var o = Object.create(temel);
    Object.defineProperty(o, '_', { value: ham });
    return o;
  }

  function Konum(x, y, z) { this.x = x; this.y = y; this.z = z; }
  Konum.prototype.toString = function () { return '(' + this.x + ', ' + this.y + ', ' + this.z + ')'; };

  // ---- State defteri ----

  function yazildi(d, k, onceki, simdi, hep) {
    var o = d._.o; o.kirli = true;
    if (o.sistem && o.sistem.stateDegisti && (hep || onceki !== simdi)) o.sistem.stateDegisti(d, k, onceki, simdi);
  }
  var Defter = sinif('IMappetStates', {
    add: function (k, v) {
      if (typeof v !== 'number') sayi(v, 'add');
      var e = this._.d[k], n = (typeof e === 'number' ? e : 0) + Number(v);
      this._.d[k] = n; yazildi(this, k, e, n, true); return n;
    },
    setNumber: function (k, v) { var e = this._.d[k]; this._.d[k] = sayi(v, 'setNumber'); yazildi(this, k, e, this._.d[k]); },
    setString: function (k, v) { var e = this._.d[k]; this._.d[k] = String(v); yazildi(this, k, e, this._.d[k]); },
    getNumber: function (k) { return typeof this._.d[k] === 'number' ? this._.d[k] : 0; },
    getString: function (k) { return typeof this._.d[k] === 'string' ? this._.d[k] : ''; },
    isNumber: function (k) { return typeof this._.d[k] === 'number'; },
    isString: function (k) { return typeof this._.d[k] === 'string'; },
    // Süre gerçek saatle işler, sunucu kapalıyken de. Değeri yeniden yazmak süreyi değiştirmez; reset ikisini de siler.
    setExpiry: function (k, sn) { var s = this._.sure = this._.sure || {}; if (sayi(sn, 'setExpiry') > 0) s[k] = this._.o.simdi() + Math.ceil(sn * 1000); else delete s[k]; },
    getExpiry: function (k) { var s = (this._.sure || {})[k]; return s ? Math.max(s - this._.o.simdi(), 0) / 1000 : 0; },
    has: function (k) { return Object.prototype.hasOwnProperty.call(this._.d, k); },
    reset: function (k) { var e = this._.d[k]; delete this._.d[k]; if (this._.sure) delete this._.sure[k]; yazildi(this, k, e, undefined); },
    clear: function () { this._.sure = null; for (var k in this._.d) delete this._.d[k]; this._.o.kirli = true; },
    keys: function () { return new JavaListe(Object.keys(this._.d)); }
  });
  function defter(ortam) { return yeni(Defter, { d: {}, o: ortam }); }

  // ---- NBT ----
  // Etiketler düz nesnede durur: { d: {anahtar: değer} }. İç içe bileşik de aynı biçimdedir.

  function nbtSayi(tam) { return function (k) { var v = this._.d[k]; return typeof v === 'number' ? (tam ? Math.trunc(v) : v) : typeof v === 'boolean' ? Number(v) : 0; }; }
  function nbtKoy(ad, tam) { return function (k, v) { v = sayi(v, ad); this._.d[k] = tam ? Math.trunc(v) : v; }; }
  function nbtYazi(v) {
    if (v && v.d) return '{' + Object.keys(v.d).map(function (k) { return k + ':' + nbtYazi(v.d[k]); }).join(',') + '}';
    if (Array.isArray(v)) return '[' + v.map(nbtYazi).join(',') + ']';
    return typeof v === 'string' ? '"' + v.replace(/(["\\])/g, '\\$1') + '"' : typeof v === 'boolean' ? (v ? '1b' : '0b') : String(v);
  }
  function nbtKopya(v) {
    if (Array.isArray(v)) return v.map(nbtKopya);
    if (!v || !v.d) return v;
    var y = { d: {} };
    for (var k in v.d) y.d[k] = nbtKopya(v.d[k]);
    return y;
  }
  /** JS değerinden NBT: nesne bileşik, dizi liste olur. */
  function nbtYap(v) {
    if (Array.isArray(v)) return v.map(nbtYap);
    if (!v || typeof v !== 'object') return v;
    if (v._ && v._.d) return v._;
    var y = { d: {} };
    for (var k in v) y.d[k] = nbtYap(v[k]);
    return y;
  }
  function ayniNbt(a, b) {
    if (!a || !a.d || !b || !b.d) return JSON.stringify(a) === JSON.stringify(b);
    var x = Object.keys(a.d), y = Object.keys(b.d);
    return x.length === y.length && x.every(function (k) { return k in b.d && ayniNbt(a.d[k], b.d[k]); });
  }
  var Bilesik = sinif('INBTCompound', {
    isCompound: function () { return true; },
    isList: function () { return false; },
    isEmpty: function () { return !Object.keys(this._.d).length; },
    size: function () { return Object.keys(this._.d).length; },
    has: function (k) { return Object.prototype.hasOwnProperty.call(this._.d, k); },
    remove: function (k) { delete this._.d[k]; },
    keys: function () { return new JavaListe(Object.keys(this._.d)); },
    copy: function () { return yeni(Bilesik, nbtKopya(this._)); },
    combine: function (o) { for (var k in o._.d) this._.d[k] = nbtKopya(o._.d[k]); },
    isSame: function (o) { return !!o && ayniNbt(this._, o._); },
    stringify: function () { return nbtYazi(this._); },
    toString: function () { return nbtYazi(this._); },
    getString: function (k) { return typeof this._.d[k] === 'string' ? this._.d[k] : ''; },
    setString: function (k, v) { this._.d[k] = String(v); },
    getBoolean: function (k) { return !!this._.d[k] && typeof this._.d[k] !== 'string'; },
    setBoolean: function (k, v) { this._.d[k] = !!v; },
    getByte: nbtSayi(true), getShort: nbtSayi(true), getInt: nbtSayi(true), getLong: nbtSayi(true), getFloat: nbtSayi(), getDouble: nbtSayi(),
    setByte: nbtKoy('setByte', true), setShort: nbtKoy('setShort', true), setInt: nbtKoy('setInt', true), setLong: nbtKoy('setLong', true),
    setFloat: nbtKoy('setFloat'), setDouble: nbtKoy('setDouble'),
    getCompound: function (k) { var v = this._.d[k]; return yeni(Bilesik, v && v.d ? v : { d: {} }); },
    setCompound: function (k, v) { this._.d[k] = v._; }
  });
  /** {Ad:"x",Sayi:3b} gibi yazılan NBT'yi okur; bozuksa Mappet gibi boş bileşik verir. */
  function nbtOku(yazi) {
    try {
      return nbtYap(JSON.parse(String(yazi).replace(/"(?:[^"\\]|\\.)*"|([A-Za-z_][\w.]*)(\s*:)|(-?\d+(?:\.\d+)?)[bslfd]\b/gi, function (m, ad, iki, n) { return ad ? '"' + ad + '"' + iki : n !== undefined ? n : m; })));
    } catch (e) { return { d: {} }; }
  }

  // ---- Eşya ve blok ----

  function gorunum(e, yap) {        // eşyanın display etiketi
    var t = e._.tag;
    if (!t) return null;
    if (!t.d.display) { if (!yap) return null; t.d.display = { d: {} }; }
    return t.d.display.d;
  }
  function esyaAdi(e) { var g = gorunum(e); return (g && g.Name) || null; }
  function aciklama(e, yap) { var g = gorunum(e, yap); if (!g) return null; if (!g.Lore && yap) g.Lore = []; return g.Lore || null; }
  function aciklamaSatiri(e, i) {
    var l = aciklama(e);
    if (!l || !(i >= 0 && i < l.length)) hataAt('java.lang.IllegalStateException: Lore index out of bounds, or no lore exists.', 'Eşyanın o sırada bir açıklama satırı yok. Yeni satır eklemek için addLore kullan.');
    return l;
  }

  var EsyaTuru = sinif('IScriptItem', { getId: function () { return (this._.id.indexOf(':') < 0 ? 'minecraft:' : '') + this._.id; } });

  var Esya = sinif('IScriptItemStack', {
    isEmpty: function () { return this._.id === 'air' || this._.n <= 0; },
    getItem: function () { return yeni(EsyaTuru, { id: this.isEmpty() ? 'air' : this._.id }); },
    getCount: function () { return this.isEmpty() ? 0 : this._.n; },
    setCount: function (n) { this._.n = Math.floor(sayi(n, 'setCount')); },
    add: function (n) { this._.n = Math.max(0, this._.n + Math.floor(sayi(n, 'add'))); },
    getMaxCount: function () { return 64; },
    getMeta: function () { return this._.meta; },
    setMeta: function (m) { this._.meta = m; },
    getDisplayName: function () { return esyaAdi(this) || this._.id.replace(/(^|_)(.)/g, function (_, b, h) { return (b ? ' ' : '') + h.toUpperCase(); }); },
    setDisplayName: function (a) { if (!this._.tag) this._.tag = { d: {} }; gorunum(this, true).Name = String(a); },
    getLoreList: function () { return new JavaListe(aciklama(this) || []); },
    getLore: function (i) { return aciklamaSatiri(this, i)[i]; },
    setLore: function (i, s) { aciklamaSatiri(this, i)[i] = String(s); },
    addLore: function (s) { var l = aciklama(this, true); if (l) l.push(String(s)); },      // etiketi olmayan eşyada Mappet de sessizce geçer
    clearAllLores: function () { var l = aciklama(this); if (l) l.length = 0; },
    clearLore: function (i) { aciklamaSatiri(this, i).splice(i, 1); },
    hasData: function () { return !!this._.tag; },
    // Etiketi olmayan eşyada eşyaya bağlı olmayan boş bir bileşik döner; setData ile takılmadıkça eşya değişmez.
    getData: function () { return yeni(Bilesik, this._.tag || { d: {} }); },
    setData: function (n) {
      if (!n || !n._) hataAt('java.lang.NullPointerException', 'setData bir NBT bileşiği ister: mappet.createCompound() ya da esya.getData()');
      this._.tag = n._;
    },
    isUnbreakable: function () { return !!this._.tag && !!this._.tag.d.Unbreakable; },
    setUnbreakable: function (b) { if (this._.tag) this._.tag.d.Unbreakable = !!b; },
    equals: function (o) { return !!o && !!o._ && o._.id === this._.id && o._.meta === this._.meta && ayniNbt(this._.tag, o._.tag); },
    copy: function () { return kopya(this); }
  });
  function esya(id, n, meta) {
    id = kisa(id);
    var var_ = (ESYA_K[id] || BLOK_K[id]) && id !== 'air';
    return yeni(Esya, { id: var_ ? id : 'air', yazilan: id, n: n === undefined ? 1 : Math.floor(sayi(n, 'createItem')), meta: meta || 0, tag: null });
  }
  function kopya(e) {
    var y = esya(e._.id, e._.n, e._.meta);
    y._.tag = nbtKopya(e._.tag);
    return y;
  }

  /** Dünya ayarından eşya: "stick", ["apple", 3] ya da {id, n, ad, lore, etiket}. */
  function ayardan(a) {
    if (typeof a === 'string') return esya(a, 1);
    if (Array.isArray(a)) return esya(a[0], a[1] || 1);
    var e = esya(a.id, a.n || 1);
    if (a.etiket) e._.tag = nbtYap(a.etiket);
    if (a.ad) e.setDisplayName(a.ad);
    (a.lore || []).forEach(function (l) { e.addLore(l); });
    return e;
  }

  var Blok = sinif('IScriptBlockState', {
    getBlockId: function () { return 'minecraft:' + this._.id; },
    getMeta: function () { return this._.meta; },
    isAir: function () { return this._.id === 'air'; },
    isSame: function (o) { return !!o && o._.id === this._.id && o._.meta === this._.meta; },
    hasCollision: function () {
      var id = this._.id;
      if (id === 'mappet:trigger') return !!this._.meta;
      if (id === 'iron_door' || id === 'wooden_door') return !(this._.meta & 4);      // 4: kapı açık
      return !/^(air|tallgrass|torch|fire|yellow_flower|red_flower|redstone_wire|carpet|water|lava|mappet:region|mappet:condition_model)$/.test(id);
    }
  });
  function blok(id, meta) { id = kisa(id); return yeni(Blok, { id: BLOK_K[id] || /^mappet:/.test(id) ? id : 'air', meta: meta || 0 }); }

  var Envanter = sinif('IScriptInventory', {
    size: function () { return this._.y.length; },
    isEmpty: function () { return this._.y.every(function (e) { return !e; }); },
    getStack: function (i) { return this._.y[i] || esya('air', 0); },
    setStack: function (i, e) { if (i >= 0 && i < this._.y.length) { this._.y[i] = e && !e.isEmpty() ? e : null; this._.o.kirli = true; } },
    removeStack: function (i) { var e = this.getStack(i); this._.y[i] = null; this._.o.kirli = true; return e; },
    clear: function () { for (var i = 0; i < this._.y.length; i++) this._.y[i] = null; this._.o.kirli = true; }
  });

  // ---- Arayüz ----
  // Bileşen ağacı burada kurulur, panel.js tarayıcıda çizer. Ölçüler Mappet'in ölçüleridir: yüksekliği
  // verilmeyen bileşen Mappet'te de sıfır yükseklikte kalır ve görünmez.

  function koyUc(k, uc) { return function (v) { this._[k][uc] = sayi(v, k); if (uc === 'r' && arguments.length > 1) this._[k].o = sayi(arguments[1], 'r' + k); return this._.degis(this); }; }
  function kenar() { var l = arguments; return function (n) { n = sayi(n, 'margin'); for (var i = 0; i < l.length; i++) this._[l[i]] = n; return this._.degis(this); }; }
  function alan(k, cevir) { return function (v) { this._[k] = cevir ? cevir(v) : v; return this._.degis(this); }; }
  function evet(v) { return !!v; }

  var Bilesen = sinif('UIComponent', {
    id: alan('id', String), tooltip: alan('ipucu', String), visible: alan('gorunur', evet), enabled: alan('acik', evet), updateDelay: alan('gecikme', Number),
    margin: kenar('mu', 'ma', 'mso', 'msa'), marginTop: kenar('mu'), marginBottom: kenar('ma'), marginLeft: kenar('mso'), marginRight: kenar('msa'),
    x: koyUc('x', 'o'), y: koyUc('y', 'o'), w: koyUc('w', 'o'), h: koyUc('h', 'o'), rx: koyUc('x', 'r'), ry: koyUc('y', 'r'), rw: koyUc('w', 'r'), rh: koyUc('h', 'r'),
    xy: function (x, y) { return this.x(x).y(y); }, rxy: function (x, y) { return this.rx(x).ry(y); },
    wh: function (w, h) { return this.w(w).h(h); }, rwh: function (w, h) { return this.rw(w).rh(h); },
    anchor: function (x, y) { return this.anchorX(x).anchorY(y === undefined ? x : y); },
    anchorX: koyUc('x', 'a'), anchorY: koyUc('y', 'a')
  });
  var Yazili = sinif('UILabelBaseComponent', {
    label: function (s) { this._.yazi = String(s); this._.yaziNo++; return this._.degis(this); }, color: alan('renk', Number)
  }, Bilesen);
  var zeminsiz = function () { this._.zeminsiz = true; return this._.degis(this); };
  function yaziYeri(x, y) { this._.yx = sayi(x, 'labelAnchor'); this._.yy = y === undefined ? this._.yx : sayi(y, 'labelAnchor'); return this._.degis(this); }
  var BILESENLER = {
    button: sinif('UIButtonComponent', { background: alan('zemin', Number), noBackground: zeminsiz }, Yazili),
    label: sinif('UILabelComponent', { background: alan('zemin', Number), labelAnchor: yaziYeri }, Yazili),
    text: sinif('UITextComponent', { textAnchor: function (x) { this._.yx = sayi(x, 'textAnchor'); return this._.degis(this); } }, Yazili),
    textbox: sinif('UITextboxComponent', { maxLength: alan('enCok', Number), noBackground: zeminsiz }, Yazili),
    toggle: sinif('UIToggleComponent', { state: alan('durum', evet) }, Yazili),
    item: sinif('UIStackComponent', { stack: function (e) { this._.esya = e; return this._.degis(this); } }, Bilesen),
    layout: sinif('UILayoutComponent', { scroll: alan('kaydir', function () { return true; }), width: alan('gen', Number), items: alan('adet', Number) }, Bilesen)
  };
  function bilesen(tur, ek, o) {
    var h = {
      tur: tur, id: '', ipucu: '', gorunur: true, acik: true, mu: 0, ma: 0, mso: 0, msa: 0, yaziNo: 0, ic: [],
      x: { r: 0, o: 0, a: 0 }, y: { r: 0, o: 0, a: 0 }, w: { r: 0, o: 0 }, h: { r: 0, o: 0 }, degis: function (b) { o.kirli = true; return b; }
    };
    for (var k in ek) h[k] = ek[k];
    return yeni(BILESENLER[tur], h);
  }
  function ekle(tur, ek) { return function () { var b = bilesen(tur, ek ? ek.apply(null, arguments) : {}, this._.o); this._.simdi._.ic.push(b); return b; }; }
  function kutu(yon) {
    return function (aralik, dolgu) {
      var b = bilesen('layout', { yon: yon, aralik: aralik || 0, dolgu: dolgu || 0 }, this._.o);
      this._.simdi._.ic.push(b);
      return yeni(Kurucu, { o: this._.o, ui: this._.ui, simdi: b });
    };
  }
  function yaziyla(s) { return { yazi: s === undefined ? '' : String(s) }; }
  function ekran(k) { return function (v) { this._.ui[k] = v === undefined ? k !== 'kapanir' : !!v; return this; }; }
  var Kurucu = sinif('IMappetUIBuilder', {
    getCurrent: function () { return this._.simdi; },
    background: ekran('arka'), paused: ekran('durur'), closable: ekran('kapanir'), notClosable: ekran('kapanir'),
    button: ekle('button', yaziyla), label: ekle('label', yaziyla), text: ekle('text', yaziyla),
    textbox: ekle('textbox', function (s, n) { return { yazi: s === undefined ? '' : String(s), enCok: n || 32, gecikme: 200 }; }),
    toggle: ekle('toggle', function (s, d) { return { yazi: String(s), durum: !!d }; }),
    item: ekle('item', function (e) { return { esya: e || null }; }),
    layout: kutu(''), column: kutu('sutun'), row: kutu('satir'), grid: kutu('izgara')
  });
  function gezBilesen(b, f) { b._.ic.forEach(function (i) { f(i, b); gezBilesen(i, f); }); }
  function bulBilesen(kok, id) { var s = null; gezBilesen(kok, function (b) { if (!s && b._.id === id) s = b; }); return s; }

  var Baglam = sinif('IMappetUIContext', {
    getData: function () { return yeni(Bilesik, this._.veri); },
    isClosed: function () { return this._.kapali; },
    getLast: function () { return this._.son; },
    getHotkey: function () { return ''; },
    getContext: function () { return ''; },
    get: function (id) { return bulBilesen(this._.ui.kok, String(id)); },
    sendToPlayer: function () { this._.o.kirli = true; }
  });

  // ---- Varlık ve oyuncu ----

  var Varlik = sinif('IScriptEntity', {
    getWorld: function () { return this._.o.dunya; },
    getPosition: function () { return new Konum(this._.x, this._.y, this._.z); },
    setPosition: function (x, y, z) {
      this._.x = sayi(x, 'setPosition'); this._.y = sayi(y, 'setPosition'); this._.z = sayi(z, 'setPosition');
      this._.vx = this._.vy = this._.vz = 0;
      this._.o.kirli = true;
    },
    getDimension: function () { return 0; },
    getMotion: function () { return new Konum(this._.vx, this._.vy, this._.vz); },
    setMotion: function (x, y, z) { this._.vx = sayi(x, 'setMotion'); this._.vy = sayi(y, 'setMotion'); this._.vz = sayi(z, 'setMotion'); this._.o.kirli = true; },
    addMotion: function (x, y, z) { this._.vx += sayi(x, 'addMotion'); this._.vy += sayi(y, 'addMotion'); this._.vz += sayi(z, 'addMotion'); this._.o.kirli = true; },
    getRotations: function () { return new Konum(this._.pitch, this._.yaw, this._.yaw); },
    setRotations: function (pitch, yaw) { this._.pitch = Math.max(-90, Math.min(90, sayi(pitch, 'setRotations'))); this._.yaw = sayi(yaw, 'setRotations'); this._.o.kirli = true; },
    getPitch: function () { return this._.pitch; },
    getYaw: function () { return this._.yaw; },
    getYawHead: function () { return this._.yaw; },
    getLook: function () { var a = this._.yaw * Math.PI / 180, b = this._.pitch * Math.PI / 180; return new Konum(-Math.sin(a) * Math.cos(b), -Math.sin(b), Math.cos(a) * Math.cos(b)); },
    getEyeHeight: function () { return 1.62; },
    getWidth: function () { return 0.6; },
    getHeight: function () { return 1.8; },
    getHp: function () { return this._.can; },
    setHp: function (n) { this._.can = Math.max(0, Math.min(sayi(n, 'setHp'), this._.enCok)); this._.o.kirli = true; if (!this._.can) this._.o.oldu(this); },
    getMaxHp: function () { return this._.enCok; },
    setMaxHp: function (n) { this._.enCok = sayi(n, 'setMaxHp'); this._.can = Math.min(this._.can, this._.enCok); this._.o.kirli = true; },
    isInWater: function () { return !!this._.suda; },
    isInLava: function () { return false; },
    isBurning: function () { return this._.yan > 0; },
    setBurning: function (sn) { this._.yan = Math.max(0, sayi(sn, 'setBurning') * 20); this._.o.kirli = true; },
    isSneaking: function () { return !!this._.egil; },
    isSprinting: function () { return !!this._.kos; },
    isOnGround: function () { return this._.y <= this._.o.zemin(this._.x, this._.y, this._.z) + 0.001; },
    getMainItem: function () { return this._.elde || esya('air', 0); },
    setMainItem: function (e) { this._.elde = e; },
    giveItem: function (e) { if (e && !e.isEmpty()) this._.o.kirli = true; },
    getUniqueId: function () { return this._.uuid; },
    getEntityId: function () { return this._.tur === 'player' ? '' : 'minecraft:' + this._.tur; },
    getTicks: function () { return this._.o.tick - this._.dogum; },
    getName: function () { return this._.ad; },
    setName: function (a) { this._.ad = String(a); this._.o.kirli = true; },
    setInvisible: function (b) { this._.gorunmez = !!b; this._.o.kirli = true; },
    isPlayer: function () { return this._.tur === 'player'; },
    isNPC: function () { return false; },
    isItem: function () { return this._.tur === 'item'; },
    isLivingBase: function () { return this._.tur !== 'item'; },
    isSame: function (o) { return !!o && o._ === this._; },
    isEntityInRadius: function (o, r) { return Math.hypot(o._.x - this._.x, o._.y - this._.y, o._.z - this._.z) <= r; },
    damage: function (n) { this._.o.hasar(this, sayi(n, 'damage'), null); },
    damageAs: function (kim, n) { this._.o.hasar(this, sayi(n, 'damageAs'), kim); },
    getFallDistance: function () { return this._.dusus; },
    setFallDistance: function (n) { this._.dusus = sayi(n, 'setFallDistance'); },
    remove: function () { this._.o.sil(this); },
    kill: function () { this._.can = 0; this._.o.oldu(this); },
    swingArm: function () { this._.o.yay({ t: 'kol', kim: this._.uuid }); },
    applyPotion: function (iksir, sure, guc) {
      if (!iksir) hataAt('java.lang.NullPointerException', 'Verilen iksir türü boş. Adı yanlış yazılınca mappet.getPotion null döner.');
      this._.iksir[iksir.ad] = { sure: sayi(sure, 'applyPotion'), guc: guc || 0 }; this._.o.kirli = true;
      this._.o.yay({ t: 'iksir', kim: this._.uuid, ad: iksir.ad, sure: sure });
    },
    hasPotion: function (i) { return !!i && !!this._.iksir[i.ad]; },
    removePotion: function (i) { var v = !!i && !!this._.iksir[i.ad]; if (v) delete this._.iksir[i.ad]; return v; },
    clearPotions: function () { this._.iksir = {}; },
    getStates: function () { return this._.defter; },
    executeCommand: function (k) { this._.o.komut(k, this); }
  });

  var Oyuncu = sinif('IScriptPlayer', {
    send: function (m) { this._.o.sohbet(this, m); },
    sendActionBar: function (m) { this._.o.yay({ t: 'aksiyon', kim: this._.uuid, yazi: String(m) }); },
    sendTitle: function (m) { this._.o.yay({ t: 'baslik', kim: this._.uuid, yazi: String(m), sure: this._.baslikSure }); },
    sendSubtitle: function (m) { this._.o.yay({ t: 'altbaslik', kim: this._.uuid, yazi: String(m) }); },
    sendTitleDurations: function (a, b, c) { this._.baslikSure = [a, b, c]; },
    playStaticSound: function (ses) { var a = arguments; this._.o.yay({ t: 'ses', kim: this._.uuid, ad: kisa(ses), perde: a.length > 3 ? a[3] : a[2] }); },
    playSound: function (ses) { var a = arguments; this._.o.yay({ t: 'ses', kim: this._.uuid, ad: kisa(ses), perde: a.length === 7 ? a[6] : a.length === 6 ? a[5] : 1 }); },
    stopAllSounds: function () { },
    stopSound: function () { },
    getGameMode: function () { return this._.kip; },
    setGameMode: function (k) { this._.kip = sayi(k, 'setGameMode'); this._.o.kirli = true; },
    getInventory: function () { return this._.env; },
    getHotbarIndex: function () { return this._.secili; },
    setHotbarIndex: function (i) { this._.secili = Math.max(0, Math.min(8, Math.floor(i))); this._.o.kirli = true; },
    getMainItem: function () { return this._.env.getStack(this._.secili); },
    setMainItem: function (e) { this._.env.setStack(this._.secili, e); },
    giveItem: function (e) {
      if (!e || e.isEmpty()) { this._.o.yay({ t: 'bosesya', yazi: e && e._ ? e._.yazilan : '' }); return; }
      var y = this._.env._.y, kalan = e._.n, i;
      for (i = 0; i < 36 && kalan > 0; i++) {
        if (y[i] && y[i].equals(e) && y[i]._.n < 64) { var s = Math.min(kalan, 64 - y[i]._.n); y[i]._.n += s; kalan -= s; }
      }
      for (i = 0; i < 36 && kalan > 0; i++) if (!y[i]) { y[i] = kopya(e); y[i]._.n = Math.min(64, kalan); kalan -= y[i]._.n; }
      this._.o.yay({ t: 'esya', kim: this._.uuid, id: e._.id, n: e._.n });
      this._.o.kirli = true;
    },
    getXpLevel: function () { return this._.seviye; },
    getXpPoints: function () { return this._.xp; },
    setXp: function (l, p) { this._.seviye = Math.max(0, Math.floor(sayi(l, 'setXp'))); this._.xp = 0; if (p) this.addXp(p); this._.o.kirli = true; },
    addXp: function (n) {
      var h = this._; h.xp += Math.max(0, Math.floor(sayi(n, 'addXp')));
      while (h.xp >= xpSinir(h.seviye)) { h.xp -= xpSinir(h.seviye); h.seviye++; }
      h.o.kirli = true;
    },
    getHunger: function () { return this._.aclik; },
    setHunger: function (n) { this._.aclik = Math.max(0, Math.min(20, Math.floor(sayi(n, 'setHunger')))); this._.o.kirli = true; },
    getSaturation: function () { return this._.doygun; },
    setSaturation: function (n) { this._.doygun = sayi(n, 'setSaturation'); },
    isFlying: function () { return false; },
    openUI: function (k, ilkVeri) {
      var h = this._;
      if (!k || !k._ || !k._.ui) hataAt('java.lang.IllegalArgumentException: null', 'openUI bir arayüz ister: var ui = mappet.createUI(c, "handler"); p.openUI(ui);');
      var ilkMi = !h.ui;
      if (h.ui) h.o.arayuzHaber(this, true);
      h.ui = yeni(Baglam, { o: h.o, ui: k._.ui, veri: { d: {} }, son: '', kapali: false, no: h.o.sayac++ });
      if (ilkVeri) gezBilesen(k._.ui.kok, function (b) {
        var y = b._;
        if (!y.id) return;
        if (y.tur === 'textbox') h.ui._.veri.d[y.id] = y.yazi; else if (y.tur === 'toggle') h.ui._.veri.d[y.id] = y.durum;
      });
      h.o.kirli = true;
      return ilkMi;
    },
    closeUI: function () { if (this._.ui) this._.o.kapanacak.push(this); },
    getUIContext: function () { return this._.ui || null; }
  }, Varlik);

  function xpSinir(l) { return l >= 30 ? 112 + (l - 30) * 9 : l >= 15 ? 37 + (l - 15) * 5 : 7 + l * 2; }

  // ---- Dünya ----

  var Dunya = sinif('IScriptWorld', {
    getBlock: function (x, y, z) { if (x && typeof x === 'object') { z = x.z; y = x.y; x = x.x; } return this._.o.blokAl(tam(x, 'getBlock'), tam(y, 'getBlock'), tam(z, 'getBlock')); },
    setBlock: function (b, x, y, z) {
      if (!b || !b._) hataAt('java.lang.NullPointerException', 'setBlock ilk olarak bir blok ister: mappet.createBlockState("minecraft:stone", 0)');
      this._.o.blokKoy(b, tam(x, 'setBlock'), tam(y, 'setBlock'), tam(z, 'setBlock'));
    },
    removeBlock: function (x, y, z) { this._.o.blokKoy(blok('air'), tam(x, 'removeBlock'), tam(y, 'removeBlock'), tam(z, 'removeBlock')); },
    fill: function (b, x1, y1, z1, x2, y2, z2) {
      var n = 0;
      x1 = tam(x1, 'fill'); y1 = tam(y1, 'fill'); z1 = tam(z1, 'fill'); x2 = tam(x2, 'fill'); y2 = tam(y2, 'fill'); z2 = tam(z2, 'fill');
      for (var x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) for (var y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) for (var z = Math.min(z1, z2); z <= Math.max(z1, z2); z++) {
        if (++n > 40000) hataAt('Can\'t keep up!', 'Bu alan 40.000 bloktan büyük; gerçek sunucu da burada takılır.');
        this._.o.blokKoy(b, x, y, z);
      }
    },
    testForBlock: function (x, y, z, id, meta) { var b = this._.o.blokAl(tam(x, 'testForBlock'), tam(y, 'testForBlock'), tam(z, 'testForBlock')); return b._.id === kisa(id) && b._.meta === meta; },
    hasTileEntity: function () { return false; },
    hasInventory: function () { return false; },
    isRaining: function () { return this._.o.yagmur; },
    setRaining: function (b) { this._.o.yagmur = !!b; this._.o.kirli = true; },
    getTime: function () { return this._.o.zaman; },
    setTime: function (t) { this._.o.zaman = sayi(t, 'setTime'); this._.o.kirli = true; },
    getTotalTime: function () { return 240000 + this._.o.tick; },
    getDimensionId: function () { return 0; },
    spawnParticles: function (tur) {
      var a = Array.prototype.slice.call(arguments), k = typeof a[1] === 'boolean' ? 0 : 1;
      if (!a[k]) hataAt('java.lang.NullPointerException', 'Parçacık türü boş. Adı yanlış yazılınca mappet.getParticleType null döner.');
      this._.o.yay({ t: 'parcacik', ad: a[k].ad, x: a[k + 2], y: a[k + 3], z: a[k + 4], n: Math.min(200, a[k + 5]), dx: a[k + 6], dy: a[k + 7], dz: a[k + 8], hiz: a[k + 9] });
    },
    spawnEntity: function (id, x, y, z) {
      id = kisa(id);
      if (!VARLIK_K[id]) { this._.o.yay({ t: 'uyari', yazi: '"' + id + '" adında bir yaratık yok; spawnEntity null döndürdü.' }); return null; }
      return this._.o.varlikEkle(id, sayi(x, 'spawnEntity'), sayi(y, 'spawnEntity'), sayi(z, 'spawnEntity'));
    },
    getEntities: function (a, b, c, d, e, f) {
      var hepsi = this._.o.hepsi();
      if (arguments.length === 4) return new JavaListe(d > 50 ? [] : hepsi.filter(function (v) { return Math.hypot(v._.x - a, v._.y + 0.9 - b, v._.z - c) <= d; }));
      return new JavaListe(hepsi.filter(function (v) { return v._.x >= a && v._.x <= d && v._.y >= b && v._.y <= e && v._.z >= c && v._.z <= f; }));
    },
    playSound: function (ses, x, y, z, guc, perde) { this._.o.yay({ t: 'ses', kim: null, ad: kisa(ses), perde: perde === undefined ? 1 : perde }); },
    stopAllSounds: function () { },
    explode: function (x, y, z, guc) {
      if (x && x._) { x = arguments[1]; y = arguments[2]; z = arguments[3]; guc = arguments[4]; }
      this._.o.patlat(x, y, z, guc);
    }
  });

  var Sunucu = sinif('IScriptServer', {
    getPlayer: function (ad) { ad = String(ad).toLowerCase(); return this._.o.oyuncular.filter(function (p) { return p._.ad.toLowerCase() === ad; })[0] || null; },
    getAllPlayers: function () { return new JavaListe(this._.o.oyuncular); },
    isOnline: function (ad) { return !!this.getPlayer(ad); },
    getEntity: function (u) { uuidMi(u); return this._.o.hepsi().filter(function (v) { return v._.uuid === String(u); })[0] || null; },
    entityExists: function (u) { return !!this.getEntity(u); },
    getStates: function () { return this._.o.defter; },
    getWorld: function () { return this._.o.dunya; }
  });

  // ---- Morph görünüşü ----
  // Morph metni Minecraft'ın NBT yazısıdır. Ekranda çizilecek hali: { tur, renk, elde, blok }.

  var KILIKLAR = {      // hazır görünüşler: Blockbuster'ın insan modeli, kendi çizdiğimiz renklerle
    demirci: { deri: '#c98d66', sac: '#2a2019', ust: '#5a5a5e', alt: '#4a3424' }, muhtar: { deri: '#e0a983', sac: '#c8c8c4', ust: '#6d2c7a', alt: '#3a3a44' }, koylu: { deri: '#e0a983', sac: '#8a5a2b', ust: '#7fae5a', alt: '#5a4630' },
    muhafiz: { deri: '#d9a27c', sac: '#8b8f98', ust: '#8b8f98', alt: '#5f636b' }, haydut: { deri: '#c98d66', sac: '#1d1a18', ust: '#3a1f1f', alt: '#2b2623' }, tuccar: { deri: '#f0c4a0', sac: '#6a3a1c', ust: '#c9a24a', alt: '#4a3a6a' }
  };
  function gorunus(m) {
    var n = nbtOku(m).d, ad = String(n.Name || ''), g = {};
    if (!ad) return null;
    if (/^minecraft:/.test(ad)) g.tur = kisa(ad);
    else if (ad === 'block') { g.tur = 'blok'; g.blok = kisa(n.Block || 'stone'); }
    else {
      var k = /([a-z_]+)\.png/.exec(String(n.Skin || '')) || [];
      g.tur = 'player'; g.renk = KILIKLAR[k[1]] || KILIKLAR.koylu;
    }
    if (n.Pose === 'kilic_havada') { g.elde = 'iron_sword'; g.kol = 1; } else if (n.Pose === 'kilic_inik') g.elde = 'iron_sword';
    if (n.Scale) g.olcek = Number(n.Scale) || 1;
    return g;
  }

  // ---- Olay (c) ----

  var Olay = sinif('IScriptEvent', {
    getScript: function () { return this._.script; },
    getFunction: function () { return this._.fonksiyon; },
    getSubject: function () { return this._.ozne; },
    getObject: function () { return this._.nesne; },
    getPlayer: function () { var a = this._.ozne, b = this._.nesne; return a && a.isPlayer() ? a : b && b.isPlayer() ? b : null; },
    getNPC: function () { var a = this._.ozne, b = this._.nesne; return a && a.isNPC() ? a : b && b.isNPC() ? b : null; },
    getWorld: function () { return this._.o.dunya; },
    getServer: function () { return this._.o.sunucu; },
    getValue: function (k) { return Object.prototype.hasOwnProperty.call(this._.deger, k) ? this._.deger[k] : null; },
    setValue: function (k, v) { this._.deger[k] = v; },
    cancel: function () { this._.iptal.oldu = true; },
    send: function (m) { var o = this._.o; o.oyuncular.forEach(function (p) { o.sohbet(p, m, true); }); },
    executeCommand: function (k) { return this._.o.komut(k, null); },
    scheduleScript: function (a, b, c) {
      var o = this._.o, f, n, ben = this._;
      if (arguments.length === 1) { f = ben.fonksiyon; n = a; }
      else if (typeof b === 'function' || (typeof a === 'number' && typeof b !== 'number')) { f = b; n = a; }
      else if (arguments.length === 2) { f = a; n = b; }
      else { f = b; n = c; ben = Object.assign({}, ben, { script: String(a) }); }
      if (typeof f !== 'function' && typeof f !== 'string') {
        hataAt('java.lang.IllegalStateException: Given object is null in script ' + ben.script + '!',
          'scheduleScript bir fonksiyon ister. Fonksiyonun sonuna parantez koyduysan kaldır: adim() yerine adim.');
      }
      n = Math.floor(sayi(n, 'scheduleScript'));
      if (o.kuyruk.length >= 5000) hataAt('Too many scheduled scripts', 'Binlerce iş sıraya girdi. Fonksiyon kendini durmadan çoğaltıyor olabilir.');
      // Zamanlanmış bir işin içinden verilen süre Mappet'te bir tick geç sayılır.
      o.kuyruk.push({ kalan: o.sirada ? n : n - 1, f: f, olay: ben });
      return o.kuyruk.length;
    }
  });

  // ---- Fabrika (mappet) ----

  function rastgele(o) { return o.rastgele(); }
  var Fabrika = sinif('IScriptFactory', {
    createItem: function (id, n, meta) { return esya(id, n, meta); },
    createCompound: function (s) { return yeni(Bilesik, s === undefined ? { d: {} } : nbtOku(s)); },
    createCompoundFromJS: function (o) { return yeni(Bilesik, nbtYap(o)); },
    createBlockItem: function (id, n, meta) { return esya(BLOK_K[kisa(id)] ? id : 'air', n, meta); },
    createBlockState: function (id, meta) { return blok(id, meta); },
    getParticleType: function (ad) { return PARCACIK_K[ad] ? { ad: String(ad) } : null; },
    getPotion: function (ad) { ad = kisa(ad); return IKSIR_K[ad] ? { ad: ad } : null; },
    vector: function (x, y, z) { return new Konum(x, y, z); },
    random: function (a, b) { return b === undefined ? rastgele(this._.o) * a : a + rastgele(this._.o) * (b - a); },
    get: function (k) { return Object.prototype.hasOwnProperty.call(this._.o.genel, k) ? this._.o.genel[k] : null; },
    set: function (k, v) { this._.o.genel[k] = v; },
    getLogger: function () { return yeni(Kayitci, this._); },
    createUI: function (a, b) {
      var c = arguments.length === 2 ? { fonksiyon: String(b) } : { fonksiyon: '' }, o = this._.o;
      c.kok = bilesen('layout', { yon: '' }, o); c.arka = false; c.kapanir = true;
      return yeni(Kurucu, { o: o, ui: c, simdi: c.kok });
    }
  });
  function kayitla(duzey) { return function (m) { this._.o.yay({ t: 'kayit', duzey: duzey, yazi: String(m) }); }; }
  var Kayitci = sinif('IMappetLogger', { info: kayitla('info'), warning: kayitla('warning'), error: kayitla('error'), debug: kayitla('debug') });

  // ---- Ortam: bir dünya, oyuncuları ve saati ----

  var CANLAR = { cow: 10, pig: 10, sheep: 8, chicken: 4, rabbit: 3, wolf: 8, bat: 6, spider: 16, enderman: 40, witch: 26, villager_golem: 100, silverfish: 8, squid: 10, horse: 20 };
  var AGACLAR = [[-5, -4], [6, -6], [-7, 5]];

  function Ortam(ayar) {
    ayar = ayar || {};
    var self = this;
    this.api = ayar.api || {};
    this.dinle = ayar.dinle || null;
    this.olaylar = [];
    this.tick = 0;
    this.bas = ayar.bas || Date.now();
    this.zaman = ayar.zaman === undefined ? 4000 : ayar.zaman;
    this.yagmur = !!ayar.yagmur;
    this.kuyruk = [];
    this.kapanacak = [];      // closeUI istekleri: pencere istemcide kapanır, haberi bir sonraki turda gelir
    this.sayim = {};          // Mappet çağrılarının sayısı (derleyici.js doldurur)
    this.oyuncular = [];
    this.varliklar = [];
    this.bloklar = {};
    this.blokSurum = 1;       // bloklar değiştikçe artar; ekrana yalnız değişince yollanır
    this.genel = {};
    this.sayac = 1;
    this.kirli = true;
    this.zamanlanmisHata = null;
    this.rastgele = ayar.rastgele || Math.random;
    this.defter = defter(this);
    this.dunya = yeni(Dunya, { o: this });
    this.sunucu = yeni(Sunucu, { o: this });
    this.mappet = yeni(Fabrika, { o: this });
    this.script = null;

    AGACLAR.forEach(function (a) {
      for (var y = 64; y < 68; y++) self.bloklar[[a[0], y, a[1]]] = blok('log');
      for (var dx = -2; dx <= 2; dx++) for (var dz = -2; dz <= 2; dz++) for (var dy = 66; dy <= 69; dy++) {
        var uz = Math.abs(dx) + Math.abs(dz) + (dy > 67 ? 1 : 0);
        var k = [a[0] + dx, dy, a[1] + dz];
        if (uz <= 3 && !(dy === 69 && uz > 2) && !self.bloklar[k]) self.bloklar[k] = blok('leaves');
      }
    });
    (ayar.bloklar || []).forEach(function (b) { self.bloklar[[b[1], b[2], b[3]]] = blok(b[0], b[4]); });

    this.ben = this.oyuncu(ayar.ad || 'Oyuncu', (ayar.konum || [0.5])[0], 64, (ayar.konum || [0, 0.5])[1]);
    ['can', 'aclik', 'seviye', 'egil', 'kos', 'suda', 'enCok', 'yaw', 'pitch', 'kip'].forEach(function (k) { if (ayar[k] !== undefined) self.ben._[k] = ayar[k]; });
    (ayar.esyalar || []).forEach(function (e, i) { self.ben._.env._.y[i] = e ? ayardan(e) : null; });
    if (ayar.elde) this.ben._.env._.y[0] = ayardan(ayar.elde);
    (ayar.oyuncular || []).forEach(function (ad, i) {
      var o = typeof ad === 'string' ? { ad: ad } : ad;
      var p = self.oyuncu(o.ad, [2.5, -1.5, 3.5, -2.5][i % 4], 64, [-1.5, 2.5, 2.5, -2.5][i % 4]);
      for (var k in o) if (k !== 'ad') p._[k] = o[k];
    });
    // [tür, x, z] ya da [tür, x, z, {can: 5, ad: "Bekçi"}]
    (ayar.varliklar || []).forEach(function (v) {
      var e = self.varlikEkle(v[0], v[1], 64, v[2]);
      for (var k in v[3] || {}) e._[k] = v[3][k];
      if (v[3] && v[3].can) e._.enCok = Math.max(e._.enCok, v[3].can);
    });
    this.yon = !!ayar.yon; this.canavarlar = ayar.canavar || false; this.ayar_ = ayar;
    for (var ad in ayar.defter || {}) this.ben._.defter._.d[ad] = ayar.defter[ad];

    this.Date = function () { return new (Function.prototype.bind.apply(Date, [null].concat(arguments.length ? Array.prototype.slice.call(arguments) : [self.simdi()])))(); };
    this.Date.now = function () { return self.simdi(); };
    this.Date.UTC = Date.UTC; this.Date.parse = Date.parse; this.Date.prototype = Date.prototype;
    this.Java = {
      from: function (l) { return l && l._d ? l._d.slice() : Array.prototype.slice.call(l); },
      type: function (ad) { throw new D.ScriptHatasi(D.hata('taklit', null, null, 'Java.type("' + ad + '")', 'Java sınıfları bu sayfadaki taklit oyunda yok. Bu derslerde gerekmez; oyunda dene.')); },
      to: function (l) { return l; }
    };
  }

  Ortam.prototype = {
    simdi: function () { return this.bas + this.tick * 50; },
    /** Süresi dolan state'leri siler (Mappet saniyede bir bakar). */
    surelerGecti: function () {
      var t = this.simdi();
      [this.defter].concat(this.oyuncular.map(function (p) { return p._.defter; })).forEach(function (d) { for (var k in d._.sure || {}) if (d._.sure[k] <= t) d.reset(k); });
    },
    yay: function (e) { e.tick = this.tick; this.olaylar.push(e); if (this.dinle) this.dinle(e); },
    sohbet: function (p, m, herkese) { this.yay({ t: 'sohbet', kim: p._.uuid, ad: p._.ad, yazi: String(m), herkese: !!herkese }); },

    varlikEkle: function (tur, x, y, z) {
      var h = {
        o: this, tur: tur, ad: tur.charAt(0).toUpperCase() + tur.slice(1).replace(/_/g, ' '), uuid: 'v' + this.sayac++, x: x, y: y, z: z, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, dusus: 0, can: CANLAR[tur] || 20, enCok: CANLAR[tur] || 20,
        yan: 0, iksir: {}, dogum: this.tick, defter: defter(this)
      };
      var v = yeni(tur === 'player' ? Oyuncu : Varlik, h);
      if (tur === 'player') {
        h.kip = 0; h.seviye = 0; h.xp = 0; h.aclik = 20; h.doygun = 5; h.secili = 0;
        h.env = yeni(Envanter, { y: new Array(41).fill(null), o: this });
        this.oyuncular.push(v);
      } else {
        this.varliklar.push(v);
        this.yay({ t: 'varlik', tur: tur });
      }
      this.kirli = true;
      return v;
    },
    oyuncu: function (ad, x, y, z) { var p = this.varlikEkle('player', x === undefined ? 3.5 : x, y || 64, z === undefined ? 0.5 : z); p._.ad = ad; return p; },
    hepsi: function () { return this.oyuncular.concat(this.varliklar); },
    sil: function (v) {
      this.varliklar = this.varliklar.filter(function (x) { return x._ !== v._; });
      this.oyuncular = this.oyuncular.filter(function (x) { return x._ !== v._; });
      this.kirli = true;
    },
    oldu: function (v, vuran) {
      if (v._.olur && !v._.olur(vuran)) return;
      if (this.sistem && this.sistem.olum) this.sistem.olum(v, vuran);
      if (!v.isPlayer()) { this.sil(v); return; }
      this.yay({ t: 'olum', kim: v._.uuid });
      v._.can = v._.enCok; v._.x = 0.5; v._.y = 64; v._.z = 0.5; v._.vx = v._.vy = v._.vz = v._.dusus = 0;
      this.kirli = true;
    },
    hasar: function (v, n, vuran) {
      if (n <= 0) return;
      if (this.hasarTetigi && !this.hasarda) {
        this.hasarda = true;
        var iptal = this.tetikle(this.hasarTetigi, v, { damage: n }, vuran).iptal;
        this.hasarda = false;
        if (iptal) return;
      }
      // npc.js: NPC'nin yenilmezliği, dostluğu ve sunucu ayarlarındaki hasar tetikleyicisi burada karışır.
      if (v._.vurulur && !v._.vurulur(n, vuran)) { this.yay({ t: 'hasar', kim: v._.uuid, n: 0 }); return; }
      if (this.sistem && this.sistem.hasarOlur && !this.sistem.hasarOlur(v, n, vuran)) return;
      v._.can = Math.max(0, v._.can - n); v._.sonHasar = this.tick;
      this.yay({ t: 'hasar', kim: v._.uuid, n: n });
      this.kirli = true;
      if (v._.vuruldu) v._.vuruldu(n, vuran);
      if (v._.can <= 0) this.oldu(v, vuran);
    },

    // ---- Arayüz ----

    /** Handler'ı çalıştırır. kapandi: pencere kapandı haberi. */
    arayuzHaber: function (p, kapandi) {
      var u = p._.ui;
      if (kapandi) { u._.kapali = true; u._.son = ''; }
      return u._.ui.fonksiyon ? this.tetikle(u._.ui.fonksiyon, p) : { hata: null, iptal: false };
    },
    /** Oyuncunun ekranından gelen paket: değişen değerler ve son dokunulan bileşen. */
    arayuzVeri: function (p, veri, son) {
      var u = p._.ui;
      if (!u) return { hata: null, iptal: false };
      for (var k in veri || {}) u._.veri.d[k] = nbtYap(veri[k]);
      u._.son = son || '';
      return this.arayuzHaber(p);
    },
    arayuzKapat: function (p) {
      if (!p._.ui) return { hata: null, iptal: false };
      var s = this.arayuzHaber(p, true);
      p._.ui = null; this.kirli = true;     // handler kapanırken yeni pencere açsa da Mappet kaydını siler
      return s;
    },

    // ---- Komut ----
    // Yalnız derslerde geçen birkaç komut işlenir; @a gibi seçiciler de çalışır.

    komut: function (yazi, kim) {
      yazi = String(yazi).replace(/^\//, '');
      var p = yazi.split(/\s+/), ad = p[0], self = this, kisiler, n = 0;
      if (ad === 'mp' && this.sistem && !kim) return this.sistem.komut(yazi, null, true);      // scriptten gelen /mp komutu
      if (kim && ad !== 'me') { this.yay({ t: 'komut', yazi: yazi, sonuc: 0, yetkisiz: true }); return 0; }
      if (ad === 'give' || ad === 'kill' || ad === 'title') {
        kisiler = p[1] === '@a' ? this.oyuncular.slice() : p[1] === '@p' || p[1] === '@r' ? this.oyuncular.slice(0, 1) : [this.sunucu.getPlayer(p[1] || '')].filter(Boolean);
        kisiler.forEach(function (o) {
          if (ad === 'give') { var e = esya(p[2] || '', Number(p[3]) || 1); if (e.isEmpty()) return; o.giveItem(e); }
          else if (ad === 'kill') o.kill();
          else if (p[2] === 'title') o.sendTitle(yazi.split(/\s+/).slice(3).join(' ').replace(/^.*"text"\s*:\s*"([^"]*)".*$/, '$1'));
          else return;
          n++;
        });
      } else if (ad === 'time' && p[1] === 'set') {
        this.zaman = p[2] === 'day' ? 1000 : p[2] === 'night' ? 13000 : (Math.abs(parseInt(p[2], 10)) || 0) % 24000; n = 1; this.kirli = true;
      } else if (ad === 'gamemode') {
        var kip = { 0: 0, survival: 0, s: 0, 1: 1, creative: 1, c: 1 }[p[1]];
        if (kip !== undefined) { this.ben._.kip = kip; n = 1; this.kirli = true; }
      } else if (ad === 'say') { this.oyuncular.forEach(function (o) { self.sohbet(o, '[Sunucu] ' + yazi.slice(4), true); }); n = 1; }
      this.yay({ t: 'komut', yazi: yazi, sonuc: n, bilinen: /^(give|kill|title|say|time|gamemode)$/.test(ad) });
      return n;
    },

    // Zemin y=63'e kadar düzdür: 63 çimen, altı toprak ve taş.
    blokAl: function (x, y, z) {
      var b = this.bloklar[[x, y, z]];
      if (b) return b;
      return blok(y === 63 ? 'grass' : y < 60 && y >= 1 ? 'stone' : y < 63 && y >= 1 ? 'dirt' : y === 0 ? 'bedrock' : 'air');
    },
    blokKoy: function (b, x, y, z) {
      this.bloklar[[Math.floor(x), Math.floor(y), Math.floor(z)]] = b;
      this.blokSurum++;
      this.yay({ t: 'blok', id: b._.id, x: Math.floor(x), y: Math.floor(y), z: Math.floor(z) });
      this.kirli = true;
    },
    zemin: function (x, y, z) {
      var bx = Math.floor(x), bz = Math.floor(z);
      for (var by = Math.floor(y + 0.001) - 1; by >= 0; by--) if (this.blokAl(bx, by, bz).hasCollision()) return by + 1;
      return -64;
    },
    patlat: function (x, y, z, guc) {
      var r = Math.min(8, sayi(guc, 'explode')), self = this;
      this.yay({ t: 'patlama', x: x, y: y, z: z, guc: r });
      for (var i = Math.floor(x - r); i <= x + r; i++) for (var j = Math.max(1, Math.floor(y - r)); j <= y + r; j++) for (var k = Math.floor(z - r); k <= z + r; k++) {
        if (Math.hypot(i + 0.5 - x, j + 0.5 - y, k + 0.5 - z) < r * 0.8 && !this.blokAl(i, j, k).isAir()) { this.bloklar[[i, j, k]] = blok('air'); this.blokSurum++; }
      }
      this.hepsi().forEach(function (v) {
        var u = Math.hypot(v._.x - x, v._.y - y, v._.z - z);
        if (u < r * 2) self.hasar(v, Math.floor((1 - u / (r * 2)) * r * 5), null);
      });
      this.kirli = true;
    },

    // ---- Script ----

    /** Kodu derler ve bu dünyanın scripti yapar. Hata bilgisini ya da null döndürür. */
    yukle: function (kod, ad) {
      var s = D.derle(kod, this);
      this.scriptAd = ad || 'ilk';
      if (s.hata) { this.script = null; return s.hata; }
      this.script = s;
      return null;
    },

    olay: function (ozne, deger, nesne, fonksiyon) {
      var d = {};
      for (var k in deger || {}) d[k] = deger[k];
      return yeni(Olay, { o: this, ozne: ozne || null, nesne: nesne || null, deger: d, iptal: { oldu: false }, script: this.scriptAd, fonksiyon: fonksiyon });
    },

    /** Panelde yazılmış script adıyla bulunur; panelsiz derslerde tek script vardır. */
    scriptBul: function (ad) { return this.sistem && this.sistem.script(ad) || this.script; },

    /** Bir fonksiyonu olayla çalıştırır: { hata, iptal } */
    tetikle: function (fonksiyon, ozne, deger, nesne) {
      if (!this.script) return { hata: null, iptal: false };
      var ad = fonksiyon || 'main';
      var c = this.olay(ozne === undefined ? this.ben : ozne, deger, nesne, ad);
      var h = this.script.cagir(ad, [c]);
      if (h) this.yay({ t: 'hata', hata: h });
      return { hata: h, iptal: c._.iptal.oldu };
    },

    /** Bir sunucu turu. Zamanlanmış işler, sonra düşme. */
    birTick: function () {
      var self = this;
      this.tick++;
      this.zaman = (this.zaman + 1) % 24000;
      if (this.tick % 20 === 0) this.surelerGecti();
      var sira = this.kuyruk;
      this.kuyruk = [];
      this.sirada = true;
      var kalan = [];
      sira.forEach(function (k) {
        // Mappet'teki sıra: süresi dolmuş işi çalıştır, dolmamışsa bir azalt.
        if (k.kalan > 0) { k.kalan--; kalan.push(k); return; }
        var c = yeni(Olay, { o: self, ozne: k.olay.ozne, nesne: k.olay.nesne, deger: Object.assign({}, k.olay.deger), iptal: { oldu: false }, script: k.olay.script, fonksiyon: typeof k.f === 'string' ? k.f : null });
        var s = self.scriptBul(k.olay.script);
        if (!s) return;
        var h = s.hata || s.cagir(k.f, [c]);
        if (h && self.sistem) self.sistem.hataYaz(k.olay.script, typeof k.f === 'string' ? k.f : '', h);
        if (h) { self.zamanlanmisHata = h; self.yay({ t: 'hata', hata: h, zamanlanmis: true }); }
      });
      this.sirada = false;
      this.kuyruk = kalan.concat(this.kuyruk);
      this.kapanacak.splice(0).forEach(function (p) { self.arayuzKapat(p); });
      this.hepsi().forEach(function (v) { self.hareket(v); });
      if (this.rota) this.rotaTik();
      if (this.sistem) this.sistem.tik();
    },
    ilerle: function (n) { for (var i = 0; i < n; i++) this.birTick(); },

    hareket: function (v) {
      var h = v._, yer = this.zemin(h.x, h.y, h.z), eski = [h.x, h.y, h.z].join();
      if (h.yan > 0 && --h.yan % 20 === 0) this.hasar(v, 1, null);
      if (h.y > yer || h.vy > 0) {
        // Minecraft'taki sıra: önce o anki hızla git, sonra yerçekimini uygula.
        var y = h.y + h.vy;
        if (y <= yer) {
          // Yere değilen son adım düşme mesafesine katılmaz.
          var n = Math.ceil(h.dusus - 3);
          h.y = yer; h.vy = 0; h.dusus = 0;
          if (n > 0 && h.kip !== 1 && !h.iksir.levitation) this.hasar(v, n, null);
        } else {
          if (h.vy < 0) h.dusus -= h.vy;
          h.y = y;
          h.vy = h.iksir.levitation ? 0.05 : (h.vy - 0.08) * 0.98;
        }
      } else h.dusus = 0;
      if (Math.abs(h.vx) + Math.abs(h.vz) > 0.005) {
        var sur = h.y > yer ? 0.91 : 0.55;
        var nx = h.x + h.vx, nz = h.z + h.vz;
        if (!this.blokAl(Math.floor(nx), Math.floor(h.y), Math.floor(nz)).hasCollision()) { h.x = nx; h.z = nz; } else h.vx = h.vz = 0;
        h.vx *= sur; h.vz *= sur;
      } else h.vx = h.vz = 0;
      if ([h.x, h.y, h.z].join() !== eski) this.kirli = true;
    },
    kimildiyor: function () {
      var self = this;
      return this.kuyruk.length > 0 || this.kapanacak.length > 0 || this.hepsi().some(function (v) { return v._.vy || v._.vx || v._.vz || v._.yan > 0 || v._.y > self.zemin(v._.x, v._.y, v._.z) + 0.001; });
    },

    /** Oyuncuyu ekrandan yürütür: g = { ileri, yan (-1..1), zipla, egil, kos, tirman }. Hızlar oyundakiyle aynıdır. */
    yuru: function (g) {
      var h = this.ben._, self = this, yer = this.zemin(h.x, h.y, h.z), yerde = h.y <= yer + 0.001 && h.vy <= 0;
      if (this.oyuncular.indexOf(this.ben) < 0) return;
      if (!!g.egil !== !!h.egil && (g.egil || h.elleEgil)) { h.egil = h.elleEgil = !!g.egil; this.kirli = true; }
      var u = Math.hypot(g.ileri, g.yan);
      if (u > 0.01) {
        var k = (yerde ? 0.1 : 0.02) * Math.min(1, u) / u * (g.egil ? 0.3 : g.kos && g.ileri > 0 ? 1.3 : 1), a = h.yaw * Math.PI / 180;
        h.vx += (-Math.sin(a) * g.ileri + Math.cos(a) * g.yan) * k;
        h.vz += (Math.cos(a) * g.ileri + Math.sin(a) * g.yan) * k;
      }
      function dolu(x, y, z) {
        for (var i = 0; i < 4; i++) for (var j = 0.05; j < 1.8; j += 0.85) if (self.blokAl(Math.floor(x + (i & 1 ? 0.29 : -0.29)), Math.floor(y + j), Math.floor(z + (i & 2 ? 0.29 : -0.29))).hasCollision()) return true;
        return false;
      }
      var engel = false;
      if (h.vx && dolu(h.x + h.vx, h.y, h.z) && !dolu(h.x, h.y, h.z)) { h.vx = 0; engel = true; }
      if (h.vz && dolu(h.x + h.vx, h.y, h.z + h.vz) && !dolu(h.x + h.vx, h.y, h.z)) { h.vz = 0; engel = true; }
      if (yerde && (g.zipla || engel && g.tirman && u > 0.5 && !dolu(h.x, h.y + 1.05, h.z))) { h.vy = 0.42; this.kirli = true; }
      // Çayırın sınırı: ötesi yalnız manzara
      ['x', 'z'].forEach(function (e) { var u = h[e] - Math.round(h[e] / 48) * 48; if (Math.abs(u + h['v' + e]) > 23 && u * h['v' + e] > 0) h['v' + e] = 0; });
    },

    /** Oyuncuyu bir noktaya kendiliğinden yürütür: "Köye gir" gibi düğmeler ve denetimler için. */
    rotaKur: function (x, z) { this.rota = { x: x, z: z, kalan: 400, son: null, takili: 0 }; },
    rotaTik: function () {
      var r = this.rota, h = this.ben._, dx = r.x - h.x, dz = r.z - h.z, u = Math.hypot(dx, dz), yer = [h.x.toFixed(2), h.z.toFixed(2)].join();
      r.takili = yer === r.son ? r.takili + 1 : 0; r.son = yer;
      if (u < 0.35 || --r.kalan <= 0 || r.takili > 30) { this.rota = null; h.vx = h.vz = 0; this.yay({ t: 'vardi', oldu: u < 0.35 }); return; }
      h.yaw = Math.atan2(-dx, dz) * 180 / Math.PI; h.pitch = 0;
      this.yuru({ ileri: Math.min(1, u), yan: 0, tirman: true });
    },

    /** Ekranda gösterilecek her şey. bilinen: ekrandaki blokların sürümü aynıysa bloklar yeniden yollanmaz. */
    anlik: function (bilinen) {
      function varlik(v) {
        var h = v._;
        return { uuid: h.uuid, tur: h.tur, npc: h.npc, no: h.no, durum: h.durumAdi, ad: h.hal ? h.isim || '' : h.ad, x: h.x, y: h.y, z: h.z, can: h.can, enCok: h.enCok, egil: !!h.egil, yan: h.yan > 0, gorunmez: !!h.gorunmez || !!h.hal && !h.gor, yaw: h.yaw, elde: h.tur === 'item' && h.esya ? h.esya._.id : h.elde ? h.elde._.id : undefined, gorunus: h.hal ? h.gor || undefined : h.morph ? gorunus(h.morph) : undefined };
      }
      var b = this.ben._, bloklar = [];
      if (bilinen !== this.blokSurum) for (var k in this.bloklar) {
        var y = k.split(',').map(Number), id = this.bloklar[k]._.id, meta = this.bloklar[k]._.meta;
        bloklar.push(meta ? [id, y[0], y[1], y[2], meta] : [id, y[0], y[1], y[2]]);
      }
      function parca(p) {
        var h = p._, y = { tur: h.tur, x: h.x, y: h.y, w: h.w, h: h.h, m: [h.mu, h.msa, h.ma, h.mso], gorunur: h.gorunur, acik: h.acik };
        ['id', 'ipucu', 'yazi', 'yaziNo', 'renk', 'zemin', 'zeminsiz', 'yx', 'yy', 'enCok', 'durum', 'yon', 'aralik', 'dolgu', 'kaydir', 'gen', 'adet'].forEach(function (k) { if (h[k]) y[k] = h[k]; });
        if (h.esya && !h.esya.isEmpty()) y.esya = { id: h.esya._.id, n: h.esya._.n, ad: esyaAdi(h.esya) };
        if (h.ic.length) y.ic = h.ic.map(parca);
        return y;
      }
      var ui = b.ui && b.ui._;
      return {
        arayuz: ui ? { no: ui.no, arka: ui.ui.arka, kapanir: ui.ui.kapanir, kok: parca(ui.ui.kok) } : null,
        tick: this.tick, zaman: this.zaman, yagmur: this.yagmur, bekleyen: this.kuyruk.length,
        ben: Object.assign(varlik(this.ben), {
          aclik: b.aclik, seviye: b.seviye, pitch: b.pitch, xp: b.xp / xpSinir(b.seviye), secili: b.secili, kip: b.kip, kos: !!b.kos,
          esyalar: b.env._.y.slice(0, 9).map(function (e) { return e ? { id: e._.id, n: e._.n, ad: esyaAdi(e), lore: aciklama(e) } : null; }),
          iksir: Object.keys(b.iksir), konusma: b.konusma || null
        }, this.sistem && this.sistem.ekler ? this.sistem.ekler(this.ben) : null),
        varliklar: this.hepsi().filter(function (v) { return v._ !== b; }).map(varlik).concat(this.sistem && this.sistem.gorunenModeller ? this.sistem.gorunenModeller() : []),
        cevrimici: this.oyuncular.indexOf(this.ben) >= 0,
        bloklar: bilinen === this.blokSurum ? null : bloklar, yon: this.yon,
        defter: Object.assign({}, b.defter._.d), sunucuDefteri: Object.assign({}, this.defter._.d)
      };
    }
  };

  return { Ortam: Ortam, hamBlok: blok, bulBilesen: bulBilesen, gezBilesen: gezBilesen, esya: esya, BLOKLAR: BLOKLAR, ESYALAR: ESYALAR, kisa: kisa, gorunus: gorunus, KILIKLAR: KILIKLAR, nbtOku: nbtOku,
    // npc.js ve öteki ekler kendi sınıflarını bunlarla kurar.
    arac: { sinif: sinif, yeni: yeni, sayi: sayi, hataAt: hataAt, Varlik: Varlik, Oyuncu: Oyuncu, Dunya: Dunya, Fabrika: Fabrika, Konum: Konum, JavaListe: JavaListe, defter: defter } };
});
