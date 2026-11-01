// =====================================================================
//  CHROMA IZ — ayak alti blok izi (Mappet 1.12.2)
// =====================================================================
//  Sag tik          : Izi ac / kapat
//  Egilerek sag tik : Ayar menusu (blok, meta, kaybolma suresi)
//
//  KURULUM (script adi: chroma_trail):
//    • Scripted item triggerlari, UCUNE de: Script chroma_trail, Entry main
//        - "Player: On air interaction"    (bosluga bakarken sag tik)
//        - "Player: On block interaction"  (bloga bakarken sag tik)
//        - "Player: On entity interaction" (mob/NPC'ye bakarken sag tik)
//    • (Onerilir) Global trigger "Player: logged in" -> chroma_trail / recover
//      Sunucu iz acikken kapanir ya da coker ise kalan bloklar giriste
//      geri konur. Baglamazsan item ilk kullanildiginda konur.
//    • (Survival varsa) Global trigger "Block: broken by a player" ->
//      chroma_trail / blockBreak. Iz bloklarinin kirilip esya olarak
//      toplanmasini engeller.
//
//  KURALLAR:
//    • Havadayken (isOnGround false) blok koymaz; ayak tam blok ustunde
//      degilse (soul sand gibi alcak bloklar) koymaz.
//    • Sadece hitbox'in bastigi tam/kati bloklari degistirir (isOpaque).
//      Slab, merdiven, cam, hali, sivi atlanir.
//    • Tile entity'li bloklar (sandik, firin), ustunde bir sey (cicek,
//      cimen, mesale, ray) olan bloklar ve piston/portal/observer yanindaki
//      bloklar atlanir.
//    • Her blok sure dolunca en eskisinden baslayarak aninda geri gelir.
//      Chunk yuklu degilse once yuklenir, yazilamazsa sonra tekrar denenir.
//      Oyuncu cikar ya da boyut degistirirse geride kalan iz hemen toplanir.
//    • Kendi izinin ustunden tekrar gecince o blogun suresi yenilenir.
//    • Baskasinin izine dokunmaz.
//    • Survival/adventure'da iz blogu sadece chroma, yun, beton, terracotta
//      olabilir (patlama ile degerli blok kopyalanmasin). Creative serbest.
// =====================================================================

var DEFAULT_BLOCK = "blockbuster:green";
var DEFAULT_META  = 6;      // White chroma block (#4279/6)
var DEFAULT_LIFE  = 12;     // saniye
var MIN_LIFE      = 2;
var MAX_LIFE      = 60;

var HALF_W            = 0.299;  // oyuncu hitbox yari genisligi 0.3, kenar payi
var FOOT_DROP         = 0.05;   // ayak hizasinin hemen altindaki blok
var FLUSH_EPS         = 0.01;   // ayak, blok ustune bu kadar yakin olmali
var REFRESH_MS        = 500;    // ayni blogun suresini en fazla bu siklikla yenile
var SAVE_EVERY        = 10;     // tick; yeni blok yoksa bekleyen liste bu siklikla
var MIRROR_EVERY      = 40;     // tick; oyuncu state'indeki yedek liste
var HB_TIMEOUT_TICKS  = 40;     // bu kadar tick kalp atisi yoksa loop olu sayilir
var CLICK_DEBOUNCE_MS = 350;    // basili tutulan / cift tetiklenen sag tiki yut
var RETRY_MS          = 1000;   // geri konamayan blok icin tekrar deneme araligi
var MAX_TRIES         = 30;     // sonra kalici listeye birakilir (recover dener)

// Oyuncu state anahtarlari (kalici)
var K_ON          = "ctrail_on";
var K_BLOCK       = "ctrail_block";
var K_META        = "ctrail_meta";
var K_LIFE        = "ctrail_life";
var K_FLUSH       = "ctrail_flush";
var K_PENDING     = "ctrail_pending";       // cokme yedegi (oyuncu verisiyle kaydedilir)
var K_PENDING_SES = "ctrail_pending_ses";   // yedegin yazildigi sunucu oturumu

// mappet.set anahtarlari (bellekte, sunucu kapaninca silinir)
var G_CLAIMS = "ctrail_claims";   // java HashMap: "dim,x,y,z" -> "isim#gen"
var G_GEN    = "ctrail_gen_";     // + isim -> aktif loop numarasi
var G_HB     = "ctrail_hb_";      // + isim -> son kalp atisi (dunya tick'i)
var G_COUNT  = "ctrail_count_";   // + isim -> bekleyen blok sayisi
var G_CLICK  = "ctrail_click_";   // + isim -> son sag tik (ms)
var G_BOOT   = "ctrail_boot_done";
var G_SES    = "ctrail_session";  // bu sunucu oturumunun kimligi

// Server state (kalici, sadece temiz kapanista diske yazilir)
var S_PENDING     = "ctrail_pending_";      // + isim -> "dim,x,y,z,id,meta,pid,pmeta[,s];..."
var S_MIRROR_DONE = "ctrail_mirror_done_";  // + isim -> bu oturumun yedegi bayat

// Alti bos kalinca dusen bloklar
var FALLING = { "minecraft:sand": 1, "minecraft:gravel": 1, "minecraft:concrete_powder": 1 };

// Bunlar ayak alti blok olarak degistirilmez: degisince / geri gelince yan
// etkisi var (yaprak curur, golem dogar, sunger su ceker, devre kapanir)
var ORIG_SKIP = {
    "minecraft:leaves": 1, "minecraft:leaves2": 1, "minecraft:pumpkin": 1, "minecraft:lit_pumpkin": 1,
    "minecraft:observer": 1, "minecraft:piston": 1, "minecraft:sticky_piston": 1, "minecraft:sponge": 1,
    "minecraft:tnt": 1, "minecraft:redstone_block": 1
};

// Yaninda/altinda bunlar varsa dokunma: piston blogu kaydirir, portal
// cercevesi bozulur, kakao duser, observer sinyal verir
var NEIGH_SKIP = {
    "minecraft:piston": 1, "minecraft:sticky_piston": 1, "minecraft:piston_head": 1,
    "minecraft:piston_extension": 1, "minecraft:observer": 1, "minecraft:portal": 1,
    "minecraft:end_portal": 1, "minecraft:cocoa": 1
};

// Iz blogu olarak secilemez (duser, patlar, su ceker, devre tetikler)
var TRAIL_DENY = {
    "minecraft:sand": 1, "minecraft:gravel": 1, "minecraft:concrete_powder": 1, "minecraft:tnt": 1,
    "minecraft:sponge": 1, "minecraft:observer": 1, "minecraft:redstone_block": 1, "minecraft:pumpkin": 1,
    "minecraft:lit_pumpkin": 1, "minecraft:piston": 1, "minecraft:sticky_piston": 1,
    "minecraft:command_block": 1, "minecraft:chain_command_block": 1, "minecraft:repeating_command_block": 1,
    "minecraft:mob_spawner": 1, "minecraft:structure_block": 1
};

// Creative disinda iz blogu sadece bunlar olabilir
var SURVIVAL_TRAIL = {
    "blockbuster:green": 1, "blockbuster:dim_green": 1, "minecraft:wool": 1,
    "minecraft:concrete": 1, "minecraft:stained_hardened_clay": 1, "minecraft:hardened_clay": 1
};

// =====================================================================
//  YARDIMCILAR
// =====================================================================
// Not: Mappet sinif filtresi java.lang.System'a izin vermez; Date.now kullan
function now() {
    return Date.now();
}

// Kalp atisi dunya tick'iyle olculur: sunucu donarsa tick de durur, loop
// "oldu" sanilmaz
function worldTick(server) {
    try { return Number(server.getWorld(0).getTotalTime()); } catch (e) {}
    return Math.floor(now() / 50);
}

function sessionId() {
    var s = mappet.get(G_SES);
    if (s === null || s === undefined) {
        s = now() + "-" + Math.floor(Math.random() * 1000000);
        mappet.set(G_SES, s);
    }
    return String(s);
}

function trim(s) {
    return String(s === null || s === undefined ? "" : s).replace(/^\s+|\s+$/g, "");
}

function keyOf(dim, x, y, z) {
    return dim + "," + x + "," + y + "," + z;
}

function getClaims() {
    var m = mappet.get(G_CLAIMS);
    if (m === null || m === undefined) {
        var HashMap = Java.type("java.util.HashMap");   // Mappet-Guard uyarisi vermez
        m = new HashMap();
        mappet.set(G_CLAIMS, m);
    }
    return m;
}

function makeState(id, meta) {
    try {
        var s = mappet.createBlockState(String(id), Number(meta));
        if (s && !s.isAir()) return s;
    } catch (e) {}
    return null;
}

// Iz blogu uygun mu? Uygunsa null, degilse hata metni. gm: oyuncu oyun modu
function trailError(id, meta, gm) {
    var s = makeState(id, meta);
    if (!s) return "Blok bulunamadi: " + id + ":" + meta;
    var bid = String(s.getBlockId());
    if (!s.isOpaque()) return "Tam/kati bir blok sec (cam, slab, sivi olmaz): " + id;
    if (TRAIL_DENY[bid]) return "Bu blok iz icin guvenli degil: " + id;
    if (gm !== 1 && !SURVIVAL_TRAIL[bid]) return "Creative disinda sadece chroma, wool, concrete, terracotta: " + id;
    return null;
}

function clampLife(v) {
    v = Math.round(Number(v));
    if (!isFinite(v)) v = DEFAULT_LIFE;
    if (v < MIN_LIFE) v = MIN_LIFE;
    if (v > MAX_LIFE) v = MAX_LIFE;
    return v;
}

function getLife(st) {
    return st.has(K_LIFE) ? clampLife(st.getNumber(K_LIFE)) : DEFAULT_LIFE;
}

function getSpec(st) {
    var id = st.has(K_BLOCK) ? trim(st.getString(K_BLOCK)) : "";
    var meta = st.has(K_META) ? Math.floor(st.getNumber(K_META)) : DEFAULT_META;
    if (id.length === 0) {
        id = DEFAULT_BLOCK;
        meta = DEFAULT_META;
    }
    if (!(meta >= 0 && meta <= 15)) meta = 0;
    return { id: id, meta: meta };
}

function isLoopAlive(server, name) {
    var hb = mappet.get(G_HB + name);
    if (hb === null || hb === undefined) return false;
    return worldTick(server) - Number(hb) < HB_TIMEOUT_TICKS;
}

function isOn(server, p) {
    return isLoopAlive(server, p.getName()) && p.getStates().getNumber(K_ON) === 1;
}

function writeList(states, key, list) {
    if (list.length === 0) {
        if (states.has(key)) states.reset(key);
    } else {
        states.setString(key, list.join(";"));
    }
}

// Raw dunyadan chunk'i yukle (Mappet setBlock/getBlock yuklu olmayan
// chunk'ta sessizce hicbir sey yapmaz). Uretim sunucusunda SRG adi gecerli.
// Java metodlarinin .apply'i yok: dogrudan obj[ad](...) ile cagrilir.
function loadChunk(w, x, z) {
    var mw = null;
    try { mw = w.getMinecraftWorld(); } catch (e) {}
    if (!mw) return false;
    var names = ["func_72964_e", "getChunkFromChunkCoords", "getChunk"];
    for (var i = 0; i < names.length; i++) {
        try {
            if (typeof mw[names[i]] === "function") {
                mw[names[i]](x >> 4, z >> 4);
                return true;
            }
        } catch (e1) {}
    }
    return false;
}

// Orijinal blogu geri koy.
//   1  : yazildi (ve okununca dogrulandi)
//   0  : yerinde baska bir blok var, dokunulmadi / orijinal artik yok
//  -1  : dunya/chunk yuklenemedi, piston tasiyor ya da yazi tutmadi -> tekrar dene
// strict: sadece yerinde hala iz blogu varsa yaz (bayat listeler icin)
function putBack(w, x, y, z, id, meta, placed, strict) {
    if (!w) return -1;
    var orig = makeState(id, meta);
    if (!orig) return 0;

    var loaded = loadChunk(w, x, z);
    var cur = w.getBlock(x, y, z);
    if (!cur) return -1;
    if (cur.isAir() && !loaded) return -1;   // yuklu degilse AIR "bilinmiyor" demek
    var cid = String(cur.getBlockId());
    if (cid === "minecraft:piston_head" || cid === "minecraft:piston_extension") return -1;

    var ours = placed && cur.isSame(placed);
    var broken = cur.isAir() && !strict;
    if (!ours && !broken) return 0;

    w.setBlock(orig, x, y, z);
    var after = w.getBlock(x, y, z);
    return (after && after.isSame(orig)) ? 1 : -1;
}

// Kayitli listeyi geri koy; geri konamayanlari (-1) dondurur.
// Claim baskasindaysa atlanir (onun canli izi). Claim owner'daysa blok
// kesin bizimdir (kirilmissa da geri konur); claim yoksa strict uygulanir.
function restoreFromString(server, str, owner, strict) {
    var keep = [];
    str = trim(str);
    if (str.length === 0) return keep;

    var claims = getClaims();
    var worlds = {};
    var parts = str.split(";");
    for (var i = 0; i < parts.length; i++) {
        var f = parts[i].split(",");
        if (f.length < 8) continue;
        var dim = Number(f[0]), x = Number(f[1]), y = Number(f[2]), z = Number(f[3]);
        var k = keyOf(dim, x, y, z);
        var v = claims.get(k);
        var claimed = v !== null && v !== undefined;
        if (claimed && !(owner && String(v).indexOf(owner + "#") === 0)) continue;

        if (worlds[dim] === undefined) {
            try { worlds[dim] = server.getWorld(dim); } catch (e1) { worlds[dim] = null; }
        }
        var r = -1;
        try {
            var st = (strict || f[8] === "s") && !claimed;
            r = putBack(worlds[dim], x, y, z, f[4], Number(f[5]), makeState(f[6], Number(f[7])), st);
        } catch (e2) {}

        if (r === -1) keep.push(parts[i]);
        else if (claimed) claims.remove(k);
    }
    return keep;
}

// Sunucu acildiktan sonraki ilk cagrida: onceki oturumdan kalan tum izleri
// geri koy. Server state'ler sadece temiz kapanista diske yazildigi icin
// cokme sonrasi bu liste bayat olabilir: strict (sadece iz blogu duruyorsa).
function recoverAfterBoot(server) {
    if (mappet.get(G_BOOT)) return;
    mappet.set(G_BOOT, true);
    sessionId();

    var states = server.getStates();
    var keys = [];
    var it = states.keys().iterator();
    while (it.hasNext()) {
        var k = String(it.next());
        if (k.indexOf(S_PENDING) === 0) keys.push(k);
    }
    for (var i = 0; i < keys.length; i++) {
        writeList(states, keys[i], restoreFromString(server, states.getString(keys[i]), null, true));
    }
}

// Bu oyuncunun loop'u calismiyorsa ondan kalan her seyi geri koy:
// server state'teki liste (olu loop / restart) ve oyuncu verisindeki
// cokme yedegi. Yedek sadece onceki bir oturumdan kalmissa ve o oturumda
// bayat oldugu isaretlenmediyse oynatilir.
function recoverPlayer(server, p) {
    var name = p.getName();
    if (isLoopAlive(server, name)) return;

    var sst = server.getStates();
    if (sst.has(S_PENDING + name)) {
        writeList(sst, S_PENDING + name, restoreFromString(server, sst.getString(S_PENDING + name), name, true));
    }

    var pst = p.getStates();
    if (pst.has(K_PENDING)) {
        var stamp = pst.has(K_PENDING_SES) ? String(pst.getString(K_PENDING_SES)) : "";
        var done = sst.has(S_MIRROR_DONE + name) ? String(sst.getString(S_MIRROR_DONE + name)) : "";
        var keep = [];
        if (stamp !== sessionId() && stamp !== done) {
            keep = restoreFromString(server, pst.getString(K_PENDING), name, true);
        }
        writeList(pst, K_PENDING, keep);
        if (keep.length === 0 && pst.has(K_PENDING_SES)) pst.reset(K_PENDING_SES);
    }
    if (sst.has(S_MIRROR_DONE + name)) sst.reset(S_MIRROR_DONE + name);
}

// =====================================================================
//  ENTRY
// =====================================================================
function main(c) {
    var p = c.getPlayer();
    if (!p) return;
    var server = c.getServer();
    recoverAfterBoot(server);

    // Kayan pencere: basili tutulan sag tik her 200 ms'de tekrar gelir,
    // hepsi tek tik sayilir
    var name = p.getName();
    var t = now();
    var lastClick = mappet.get(G_CLICK + name);
    mappet.set(G_CLICK + name, t);
    if (lastClick !== null && lastClick !== undefined && t - Number(lastClick) < CLICK_DEBOUNCE_MS) return;

    recoverPlayer(server, p);

    if (p.isSneaking()) {
        openMenu(c, p);
        return;
    }
    toggleTrail(c, p);
}

// Global trigger "Player: logged in"
function recover(c) {
    var server = c.getServer();
    recoverAfterBoot(server);
    var p = c.getPlayer();
    if (p) recoverPlayer(server, p);
}

// Global trigger "Block: broken by a player" — iz bloklari kirilamaz
function blockBreak(c) {
    var claims = mappet.get(G_CLAIMS);
    if (claims === null || claims === undefined) return;
    var w = c.getWorld();
    if (!w) return;
    var k = keyOf(w.getDimensionId(),
        Math.floor(Number(c.getValue("x"))),
        Math.floor(Number(c.getValue("y"))),
        Math.floor(Number(c.getValue("z"))));
    var v = claims.get(k);
    if (v !== null && v !== undefined) c.cancel();
}

// =====================================================================
//  AC / KAPAT / TEMIZLE
// =====================================================================
// Hata varsa metin, yoksa null doner
function toggleTrail(c, p) {
    var server = c.getServer();
    var st = p.getStates();
    var name = p.getName();
    var alive = isLoopAlive(server, name);

    if (alive && st.getNumber(K_ON) === 1) {
        st.setNumber(K_ON, 0);
        p.sendActionBar("§7Chroma iz §cKAPALI §8| §7kuyruk " + getLife(st) + " sn icinde toplanir");
        p.playStaticSound("minecraft:block.note.pling", 0.6, 0.7);
        return null;
    }

    var spec = getSpec(st);
    var err = trailError(spec.id, spec.meta, p.getGameMode());
    if (err) {
        p.send("§c[Chroma Iz] " + err + " §7(egilip sag tikla, menuden duzelt)");
        return err;
    }

    st.setNumber(K_ON, 1);
    if (st.getNumber(K_FLUSH) !== 0) st.setNumber(K_FLUSH, 0);
    if (!alive) startLoop(c, name);

    p.sendActionBar("§7Chroma iz §aACIK §8| §f" + spec.id + ":" + spec.meta + " §8| §7" + getLife(st) + " sn");
    p.playStaticSound("minecraft:block.note.pling", 0.6, 1.6);
    return null;
}

function clearAll(c, p) {
    var server = c.getServer();
    var st = p.getStates();
    var name = p.getName();
    st.setNumber(K_ON, 0);

    if (isLoopAlive(server, name)) {
        // Kuyruk loop'un elinde: bir sonraki tick'te hepsini geri koyar
        st.setNumber(K_FLUSH, 1);
        mappet.set(G_COUNT + name, 0);
    } else {
        recoverPlayer(server, p);
    }
    p.sendActionBar("§7Chroma iz §cKAPALI §8| §atum bloklar geri kondu");
}

// =====================================================================
//  IZ LOOP — oyuncu basina tek loop, her tick
// =====================================================================
function startLoop(c, name) {
    var server = c.getServer();
    var sstates = server.getStates();

    var p0 = server.getPlayer(name);
    if (p0) recoverPlayer(server, p0);   // olu loop'tan kalanlar once

    var gen = Number(mappet.get(G_GEN + name) || 0) + 1;
    mappet.set(G_GEN + name, gen);
    mappet.set(G_HB + name, worldTick(server));

    var token = name + "#" + gen;
    var claims = getClaims();

    var queue = [];     // yerlesme sirasina gore: en eski basta
    var head = 0;
    var mine = {};      // "dim,x,y,z" -> kuyruktaki guncel kayit
    var stuck = [];     // geri konamayanlar (chunk/dunya yuklenemedi)
    var live = 0;       // geri konmamis kayit sayisi (kuyruk + stuck)
    var tick = 0;
    var dirtyS = false; // server state'e yazilacak degisiklik var
    var dirtyM = false; // oyuncu yedegine yazilacak degisiklik var
    var placedNow = false;
    var lifeMs = DEFAULT_LIFE * 1000;
    var worlds = {};    // sadece bu tick icin; dunya bosaltilip yeniden yuklenebilir
    var ownerDim;       // sahibinin son boyutu (undefined: henuz bilinmiyor)
    var trailKey = "";
    var trail = null;
    var errored = false;

    // recoverPlayer'in geri koyamadiklari (-1) bu loop'a devredilir; yoksa
    // ilk kayitta liste ustune yazilip kaybolurlar
    function adopt(str, strict, seen) {
        str = trim(str);
        if (str.length === 0) return;
        var parts = str.split(";");
        for (var i = 0; i < parts.length; i++) {
            var f = parts[i].split(",");
            if (f.length < 8) continue;
            var dim = Number(f[0]), x = Number(f[1]), y = Number(f[2]), z = Number(f[3]);
            var k = keyOf(dim, x, y, z);
            if (seen[k]) continue;
            seen[k] = true;
            var v = claims.get(k);
            if (v !== null && v !== undefined && String(v).indexOf(name + "#") !== 0) continue;
            claims.put(k, token);
            stuck.push({
                k: k, dim: dim, x: x, y: y, z: z, id: f[4], meta: Number(f[5]),
                ps: makeState(f[6], Number(f[7])), pid: f[6], pmeta: Number(f[7]),
                t: 0, dead: false, tries: 0, retryAt: 0, strict: strict || f[8] === "s"
            });
            live++;
        }
    }
    var adoptSeen = {};
    adopt(sstates.getString(S_PENDING + name), false, adoptSeen);
    if (p0) adopt(p0.getStates().getString(K_PENDING), true, adoptSeen);

    function report(e) {
        if (errored) return;
        errored = true;
        try { mappet.getLogger().error("[chroma_trail] " + name + ": " + e); } catch (e2) {}
    }

    function worldOf(dim) {
        if (worlds[dim] === undefined) {
            try { worlds[dim] = server.getWorld(dim); } catch (e) { worlds[dim] = null; }
        }
        return worlds[dim];
    }

    function changed() {
        dirtyS = true;
        dirtyM = true;
    }

    function restoreItem(it, t) {
        if (mine[it.k] === it) delete mine[it.k];
        var v = claims.get(it.k);
        if (v === null || v === undefined || String(v) !== token) {
            live--;
            changed();
            return;
        }
        var r = -1;
        try {
            r = putBack(worldOf(it.dim), it.x, it.y, it.z, it.id, it.meta, it.ps, !!it.strict);
        } catch (e) {
            report(e);
        }
        if (r === -1) {
            // Claim kalir, kayit tekrar denenmek uzere bekler
            it.tries = (it.tries || 0) + 1;
            it.retryAt = t + RETRY_MS;
            stuck.push(it);
            return;
        }
        claims.remove(it.k);
        live--;
        changed();
    }

    function retryStuck(t, force) {
        if (stuck.length === 0) return;
        var list = stuck;
        stuck = [];
        var wait = [];
        for (var i = 0; i < list.length; i++) {
            var it = list[i];
            if (!force && (it.tries >= MAX_TRIES || it.retryAt > t)) wait.push(it);
            else restoreItem(it, t);
        }
        stuck = wait.concat(stuck);
    }

    function hasRetryable() {
        for (var i = 0; i < stuck.length; i++) if (stuck[i].tries < MAX_TRIES) return true;
        return false;
    }

    function flushAll(t) {
        var list = queue.slice(head);
        queue = [];
        head = 0;
        mine = {};
        for (var i = 0; i < list.length; i++) {
            if (!list[i].dead) restoreItem(list[i], t);
        }
        retryStuck(t, true);
    }

    // Sahibi cikti ya da boyut degistirdi: geride kalan boyutlardaki izi
    // hemen topla (chunk'lar henuz yukluyken, dunyayi tekrar tekrar
    // yuklemeden)
    function sweepAway(od, t) {
        for (var i = head; i < queue.length; i++) {
            var it = queue[i];
            if (it.dead) continue;
            if (od !== null && it.dim === od) continue;
            it.dead = true;   // FIFO bunu atlar
            restoreItem(it, t);
        }
    }

    function serialize() {
        var out = [];
        function add(it) {
            out.push(it.dim + "," + it.x + "," + it.y + "," + it.z + "," + it.id + "," + it.meta + "," + it.pid + "," + it.pmeta + (it.strict ? ",s" : ""));
        }
        for (var i = head; i < queue.length; i++) if (!queue[i].dead) add(queue[i]);
        for (var j = 0; j < stuck.length; j++) add(stuck[j]);
        return out;
    }

    function saveServer() {
        writeList(sstates, S_PENDING + name, serialize());
        dirtyS = false;
    }

    function saveMirror(pp) {
        var st = pp.getStates();
        var list = serialize();
        writeList(st, K_PENDING, list);
        if (list.length === 0) {
            if (st.has(K_PENDING_SES)) st.reset(K_PENDING_SES);
        } else if (String(st.getString(K_PENDING_SES)) !== sessionId()) {
            st.setString(K_PENDING_SES, sessionId());
        }
        dirtyM = false;
    }

    function trailState(pp, st) {
        var spec = getSpec(st);
        var gm = pp.getGameMode();
        var k = spec.id + ":" + spec.meta + ":" + (gm === 1 ? "c" : "s");
        if (k !== trailKey) {
            trailKey = k;
            trail = trailError(spec.id, spec.meta, gm) ? null : makeState(spec.id, spec.meta);
        }
        return trail;
    }

    function refresh(k, t) {
        var old = mine[k];
        if (!old || t - old.t < REFRESH_MS) return;
        old.dead = true;
        var it = {
            k: k, dim: old.dim, x: old.x, y: old.y, z: old.z,
            id: old.id, meta: old.meta, ps: old.ps, pid: old.pid, pmeta: old.pmeta,
            t: t, dead: false
        };
        queue.push(it);
        mine[k] = it;
    }

    function neighborBlocked(w, x, y, z) {
        var n = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, -1, 0]];
        for (var i = 0; i < n.length; i++) {
            var b = w.getBlock(x + n[i][0], y + n[i][1], z + n[i][2]);
            if (b && NEIGH_SKIP[String(b.getBlockId())]) return true;
        }
        return false;
    }

    function tryPlace(w, dim, x, y, z, k, ts, t) {
        var cur = w.getBlock(x, y, z);
        if (!cur || cur.isAir() || !cur.isOpaque()) return;
        if (cur.isSame(ts)) return;
        var id = String(cur.getBlockId());
        if (ORIG_SKIP[id]) return;
        if (w.hasTileEntity(x, y, z)) return;

        // Ustunde cicek/cimen/mesale/ray varsa degistirme: altindaki blok
        // degisince bunlar kopup esya olarak duser
        var above = w.getBlock(x, y + 1, z);
        if (above && !above.isAir()) return;

        if (FALLING[id]) {
            var below = w.getBlock(x, y - 1, z);
            if (!below || !below.isOpaque()) return;   // geri konunca dusmesin
        }
        if (neighborBlocked(w, x, y, z)) return;

        w.setBlock(ts, x, y, z);
        if (!w.getBlock(x, y, z).isSame(ts)) return;   // yazi tutmadiysa kaydetme

        var it = {
            k: k, dim: dim, x: x, y: y, z: z,
            id: id, meta: cur.getMeta(), ps: ts, pid: String(ts.getBlockId()), pmeta: ts.getMeta(),
            t: t, dead: false
        };
        queue.push(it);
        mine[k] = it;
        claims.put(k, token);
        live++;
        changed();
        placedNow = true;
    }

    function placeUnder(pp, st, t) {
        if (!pp.isOnGround()) return;           // havada: koyma
        if (pp.getGameMode() === 3) return;     // spectator
        if (pp.getHp() <= 0) return;            // olu

        var ts = trailState(pp, st);
        if (!ts) return;

        var w = pp.getWorld();
        var dim = w.getDimensionId();
        var pos = pp.getPosition();
        var by = Math.floor(pos.y - FOOT_DROP);
        if (by < 1 || by > 254) return;
        // Ayak tam bir blogun ustunde degilse (soul sand, slab) koyma:
        // tam blok koyulursa oyuncu icine gomulur
        if (Math.abs(pos.y - (by + 1)) > FLUSH_EPS) return;

        // Hitbox'in 4 kosesinin altindaki bloklar (cogu zaman hepsi ayni blok)
        var seen = {};
        for (var sx = -1; sx <= 1; sx += 2) {
            for (var sz = -1; sz <= 1; sz += 2) {
                var bx = Math.floor(pos.x + sx * HALF_W);
                var bz = Math.floor(pos.z + sz * HALF_W);
                var k = keyOf(dim, bx, by, bz);
                if (seen[k]) continue;
                seen[k] = true;

                var owner = claims.get(k);
                if (owner !== null && owner !== undefined) {
                    if (String(owner) === token) refresh(k, t);
                    continue;   // baskasinin izi: dokunma
                }
                tryPlace(w, dim, bx, by, bz, k, ts, t);
            }
        }
    }

    // Oyuncu tarafi: ayar oku, gerekiyorsa blok koy. Iz acik mi dondurur.
    function handlePlayer(pp, t) {
        if (!pp) return false;   // cevrimdisi: sadece kuyruk toplanir

        var st = pp.getStates();
        if (st.getNumber(K_FLUSH) === 1) {
            st.setNumber(K_FLUSH, 0);
            st.setNumber(K_ON, 0);
            flushAll(t);
        }
        lifeMs = getLife(st) * 1000;
        var on = st.getNumber(K_ON) === 1;
        if (on) placeUnder(pp, st, t);
        return on;
    }

    // Kuyruk: suresi dolanlari en eskiden baslayarak aninda geri koy
    function drain(t) {
        while (head < queue.length) {
            var it = queue[head];
            if (!it.dead && t - it.t < lifeMs) break;
            head++;
            if (!it.dead) restoreItem(it, t);
        }
        if (head > 512) {
            queue = queue.slice(head);
            head = 0;
        }
        retryStuck(t, false);
    }

    function loop(ctx) {
        if (Number(mappet.get(G_GEN + name)) !== gen) {
            // Yeni bir loop devraldi: kendi bloklarini geri koy, state'e dokunma
            try { flushAll(now()); } catch (e0) {}
            return;
        }
        mappet.set(G_HB + name, worldTick(server));
        worlds = {};
        placedNow = false;

        var t = now();
        var pp = null;
        try { pp = server.getPlayer(name); } catch (e1) {}

        var on = false;
        try { on = handlePlayer(pp, t); } catch (e2) { report(e2); }
        try {
            var od = pp ? pp.getWorld().getDimensionId() : null;
            if (od !== ownerDim) {
                sweepAway(od, t);
                ownerDim = od;
            }
        } catch (e3) { report(e3); }
        try { drain(t); } catch (e4) { report(e4); }

        mappet.set(G_COUNT + name, live);
        tick++;
        try {
            // Yeni blok konduysa ayni tick'te kaydet: sunucu o an kapanir ya
            // da coker ise liste blokla birlikte diske gider. Sadece geri
            // koyma olduysa acele yok (bayat kayit strict oynatilir, zararsiz).
            if (placedNow || (dirtyS && tick % SAVE_EVERY === 0)) saveServer();
            if (pp && (placedNow || (dirtyM && tick % MIRROR_EVERY === 0))) saveMirror(pp);
        } catch (e5) {
            report(e5);
        }

        if (on || live > stuck.length || hasRetryable()) {
            ctx.scheduleScript(0, loop);   // 0 = bir sonraki tick
            return;
        }

        // Iz kapali ve kuyruk bos: temiz cikis. Geri konamayanlar (varsa)
        // listede kalir, recover/sonraki kullanim tekrar dener.
        try {
            saveServer();
            if (pp) saveMirror(pp);
            else sstates.setString(S_MIRROR_DONE + name, sessionId());   // yedek bayat
        } catch (e6) {}
        mappet.set(G_HB + name, -1000000);
        mappet.set(G_COUNT + name, 0);
    }

    c.scheduleScript(0, loop);
}

// =====================================================================
//  UI — AYAR MENUSU
// =====================================================================
var UI_W = 300;
var UI_H = 224;

// Paneli ekranin ortasina gore yerlestir (Mappet root'u tum ekrani kaplar)
function at(comp, x, y, w, h) {
    return comp.rx(0.5, x - UI_W / 2).ry(0.5, y - UI_H / 2).wh(w, h).anchor(0, 0);
}

function lifeText(life) {
    return "§f§l" + life + " §7sn";
}

function statusText(server, p) {
    var name = p.getName();
    var n = 0;
    if (isLoopAlive(server, name)) n = Number(mappet.get(G_COUNT + name) || 0);
    return "§7Durum: " + (isOn(server, p) ? "§aACIK" : "§cKAPALI") + " §8| §7bekleyen blok: §f" + n;
}

function toggleText(server, p) {
    return isOn(server, p) ? "§cIzi Kapat" : "§aIzi Ac";
}

function openMenu(c, p) {
    var server = c.getServer();
    var st = p.getStates();
    var spec = getSpec(st);
    var life = getLife(st);

    var ui = mappet.createUI(c, "uiHandler").background();

    var bg = ui.graphics().rxy(0.5, 0.5).wh(UI_W, UI_H).anchor(0.5, 0.5);
    bg.rect(0, 0, UI_W, UI_H, 0xE00B0C12);
    bg.rect(0, 0, UI_W, 28, 0xEE14161F);
    bg.rect(0, 28, UI_W, 1, 0xFFE8E8E8);

    at(ui.label("§f§lChroma Iz §8- §7ayak alti blok izi"), 12, 8, 250, 12).labelAnchor(0, 0.5);
    at(ui.icon("close").id("close"), UI_W - 24, 5, 18, 18);

    // Blok
    at(ui.label("§7Blok id"), 12, 38, 120, 12);
    at(ui.textbox(spec.id, 120).id("block"), 12, 51, 200, 20)
        .tooltip("Ornek: blockbuster:green, minecraft:wool", 1);
    at(ui.label("§7Meta"), 222, 38, 60, 12);
    at(ui.textbox(String(spec.meta), 2).id("meta"), 222, 51, 66, 20)
        .tooltip("0-15. Beyaz chroma = 6", 1);

    at(ui.button("§fBeyaz Chroma").id("preset"), 12, 77, 110, 20)
        .tooltip(DEFAULT_BLOCK + ":" + DEFAULT_META, 1);
    at(ui.button("§aBlogu Kaydet").id("save"), 128, 77, 160, 20);
    at(ui.label("§8Iz blogu: §7" + spec.id + ":" + spec.meta).id("msg"), 12, 102, 276, 12);

    // Kaybolma suresi
    at(ui.label("§7Kaybolma suresi"), 12, 122, 150, 12);
    at(ui.label(lifeText(life)).id("life"), 12, 136, 90, 20).labelAnchor(0, 0.5);
    at(ui.button("§c-5").id("m5"), 110, 136, 40, 20);
    at(ui.button("§e-1").id("m1"), 155, 136, 40, 20);
    at(ui.button("§a+1").id("p1"), 200, 136, 40, 20);
    at(ui.button("§2+5").id("p5"), 245, 136, 43, 20);

    // Durum + kontrol
    at(ui.label(statusText(server, p)).id("status"), 12, 168, 276, 12);
    at(ui.button(toggleText(server, p)).id("toggle"), 12, 188, 134, 24);
    at(ui.button("§eHepsini Geri Al").id("clear"), 154, 188, 134, 24)
        .tooltip("Izi kapatir ve tum bloklari aninda geri koyar", 1);

    p.openUI(ui, true);
}

function setLabel(ctx, id, text) {
    var comp = ctx.get(id);
    if (comp) comp.label(text);
}

function refreshStatus(ctx, server, p) {
    setLabel(ctx, "status", statusText(server, p));
    setLabel(ctx, "toggle", toggleText(server, p));
}

// Textbox'lardaki blok/meta'yi dogrula ve kaydet. Hata metni ya da null.
function saveBlock(p, st, data) {
    var spec = getSpec(st);
    var id = trim(data.has("block") ? data.getString("block") : spec.id);
    var metaStr = trim(data.has("meta") ? data.getString("meta") : String(spec.meta));
    if (id.length === 0) return "Blok id bos olamaz. Ornek: blockbuster:green";
    if (id.indexOf(":") === -1) id = "minecraft:" + id;

    var meta = metaStr.length === 0 ? 0 : Number(metaStr);
    if (!isFinite(meta) || meta < 0 || meta > 15 || Math.floor(meta) !== meta) return "Meta 0-15 arasi tam sayi olmali.";

    var err = trailError(id, meta, p.getGameMode());
    if (err) return err;

    st.setString(K_BLOCK, id);
    st.setNumber(K_META, meta);
    return null;
}

// =====================================================================
//  UI HANDLER
// =====================================================================
function uiHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var server = c.getServer();
    var last = String(ctx.getLast());
    var data = ctx.getData();
    var st = p.getStates();

    if (last === "close") {
        p.closeUI();
        return;
    }

    if (last === "preset") {
        st.setString(K_BLOCK, DEFAULT_BLOCK);
        st.setNumber(K_META, DEFAULT_META);
        openMenu(c, p);   // textbox'lar yeni degerle gelsin
        return;
    }

    if (last === "save") {
        var err = saveBlock(p, st, data);
        var spec = getSpec(st);
        setLabel(ctx, "msg", err ? "§c" + err : "§aKaydedildi: §f" + spec.id + ":" + spec.meta);
        return;
    }

    var d = 0;
    if      (last === "m5") d = -5;
    else if (last === "m1") d = -1;
    else if (last === "p1") d = 1;
    else if (last === "p5") d = 5;
    if (d !== 0) {
        var life = clampLife(getLife(st) + d);
        st.setNumber(K_LIFE, life);
        setLabel(ctx, "life", lifeText(life));
        return;
    }

    if (last === "toggle") {
        // Acarken textbox'taki blogu uygula; kapatirken dogrulama gerekmez
        if (!isOn(server, p)) {
            var err2 = saveBlock(p, st, data);
            if (err2) {
                setLabel(ctx, "msg", "§c" + err2);
                return;
            }
        }
        var err3 = toggleTrail(c, p);
        if (err3) setLabel(ctx, "msg", "§c" + err3);
        refreshStatus(ctx, server, p);
        return;
    }

    if (last === "clear") {
        clearAll(c, p);
        setLabel(ctx, "msg", "§aTum bloklar geri kondu.");
        refreshStatus(ctx, server, p);
        return;
    }
}
