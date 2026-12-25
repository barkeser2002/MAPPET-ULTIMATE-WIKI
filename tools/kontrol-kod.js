// tools/kontrol.py tarafından çalıştırılır; tek başına kullanılmaz.
//
// Girdi (stdin, JSON): { api, yeni, bloklar: [{ seri, yol, satir, kod, yeni }] }
// Çıktı (stdout, JSON): [{ tur, yol, satir, metin, uyari }]
//
// Her javascript bloğu ES5 olarak ayrıştırılır. Sonra çağrılara bakılır:
// değişkenin türü biliniyorsa (c, mappet ve bunlardan dönen değerler) yöntem o
// sınıfta aranır ve argüman sayısı imzayla karşılaştırılır; tür bilinmiyorsa
// adın API'de, JavaScript'te ya da bilinen Java yöntemlerinde geçmesi yeter.
"use strict";

var acorn;

try { acorn = require("acorn"); }
catch (e) { acorn = require("internal/deps/acorn/acorn/dist/acorn"); }

var girdi = JSON.parse(require("fs").readFileSync(0, "utf8"));
var api = girdi.api;
var yeniAdlar = new Set();
var bulgular = [];

// Nashorn'da (ES5) bulunan JavaScript yöntemleri
var JS = new Set(("abs acos asin atan atan2 ceil cos exp floor log max min pow random round sin sqrt tan " +
    "parse stringify now UTC getTime getFullYear getMonth getDate getDay getHours getMinutes getSeconds getMilliseconds " +
    "getTimezoneOffset setFullYear setMonth setDate setHours setMinutes setSeconds setMilliseconds setTime toISOString toJSON " +
    "toDateString toTimeString toLocaleDateString toLocaleTimeString toLocaleString toUTCString " +
    "getUTCFullYear getUTCMonth getUTCDate getUTCDay getUTCHours getUTCMinutes getUTCSeconds " +
    "keys create freeze isFrozen seal defineProperty defineProperties getOwnPropertyNames getPrototypeOf hasOwnProperty isPrototypeOf " +
    "isArray forEach map filter reduce reduceRight some every indexOf lastIndexOf join push pop shift unshift slice splice concat " +
    "sort reverse toString valueOf charAt charCodeAt fromCharCode split substring substr toLowerCase toUpperCase trim replace match " +
    "search localeCompare test exec toFixed toPrecision toExponential call apply bind type from to extend").split(" "));

// ES5'te olmayan yöntemler ve karşılıkları
var ES6 = {
    includes: "indexOf(x) !== -1", startsWith: "indexOf(x) === 0", endsWith: "slice(-n) === x",
    repeat: "new Array(n + 1).join(s)", padStart: "(\"0\" + s).slice(-2)", padEnd: "döngü", replaceAll: "split(a).join(b)",
    trimStart: "replace(/^\\s+/, \"\")", trimEnd: "replace(/\\s+$/, \"\")", find: "filter(f)[0]", findIndex: "for döngüsü",
    fill: "for döngüsü", flat: "concat", flatMap: "map + concat", assign: "for (k in b) a[k] = b[k]",
    entries: "Object.keys", values: "Object.keys(o).map(...)", sign: "karşılaştırma", trunc: "Math.floor / Math.ceil",
    hypot: "Math.sqrt", isInteger: "Math.floor(x) === x", codePointAt: "charCodeAt"
};

// Java koleksiyonları, dizgileri ve oyun nesnelerinde sık geçen adlar
var JAVA = new Set(("size get add addAll remove removeAll clear isEmpty contains containsKey containsValue put putAll getOrDefault " +
    "keySet entrySet values iterator hasNext next getKey getValue equals equalsIgnoreCase hashCode length compareTo format " +
    "startsWith endsWith replaceAll getClass getName getSimpleName getMessage printStackTrace nextInt nextDouble nextFloat " +
    "nextBoolean nextGaussian randomUUID nameUUIDFromBytes fromString valueOf parseInt parseDouble parseFloat parseLong intValue doubleValue " +
    "floatValue longValue exists isFile isDirectory mkdirs listFiles getPath getAbsolutePath getParentFile getInstance " +
    "currentTimeMillis nanoTime toArray asList subList set incrementAndGet getAndIncrement currentThread sleep start " +
    "poll offer peek stream collect descendingIterator firstKey lastKey").split(" "));

var OYUNCU_AILESI = ["IScriptPlayer", "IScriptNpc", "IScriptEntityItem"];

// --------------------------------------------------------------------------
// Tür modeli
// --------------------------------------------------------------------------

function zincir(tur)
{
    var liste = [];

    while (tur && api[tur])
    {
        liste.push(tur);
        tur = api[tur].ust;
    }

    return liste;
}

function yontemler(tur, ad)
{
    var siniflar = zincir(tur);
    var sonuc = [];

    // getSubject() IScriptEntity döndürür ama nesne oyuncu ya da NPC olabilir
    if (tur === "IScriptEntity") siniflar = siniflar.concat(OYUNCU_AILESI);
    // createFunctionBuilder().command(...) event kurucusunun türünü döndürür ama nesne fonksiyon kurucusudur
    if (tur === "IMappetEventBuilder") siniflar = siniflar.concat("IMappetFunctionBuilder");
    // UIComponent döndüren zincir çağrıları gerçekte bileşenin kendi sınıfıdır
    if (/^UI(Component|LabelBaseComponent|ParentComponent)$/.test(tur))
    {
        Object.keys(api).forEach(function (s) { if (/^UI/.test(s) && siniflar.indexOf(s) < 0) siniflar.push(s); });
    }

    siniflar.forEach(function (s)
    {
        if (api[s].yontemler[ad]) sonuc = sonuc.concat(api[s].yontemler[ad]);
    });

    return sonuc;
}

function sade(java)
{
    var m = /^(?:List|Collection|Set|ArrayList)<(\w+)>$/.exec(java);

    if (m) return api[m[1]] ? "List:" + m[1] : null;

    m = /^(\w+)\[\]$/.exec(java);

    if (m) return api[m[1]] ? "List:" + m[1] : null;

    return api[java] ? java : null;
}

var tumAdlar = new Set();

// İmzanın dördüncü öğesi 1 ise yöntem yalnız yeni sürümdedir
function yalnizYeni(liste) { return liste.every(function (y) { return y[3]; }); }
function yeniSinif(tur) { return Object.keys(api[tur].yontemler).every(function (a) { return yalnizYeni(api[tur].yontemler[a]); }); }

Object.keys(api).forEach(function (s)
{
    Object.keys(api[s].yontemler).forEach(function (a) { (yalnizYeni(api[s].yontemler[a]) ? yeniAdlar : tumAdlar).add(a); });
});

// --------------------------------------------------------------------------
// Ayrıştırma
// --------------------------------------------------------------------------

function ayristir(kod)
{
    var secenek = { ecmaVersion: 5, allowReturnOutsideFunction: true, allowReserved: true, locations: true };
    // Nashorn eklentisi: for each (var x in liste). Uzunluk korunur ki satırlar kaymasın.
    kod = kod.replace(/\bfor each(\s*\()/g, "for     $1");

    try { return { agac: acorn.parse(kod, secenek), kay: 0 }; }
    catch (ilk)
    {
        // Yalnız nesne içeriği ya da ifade gösteren parçalar
        var sarma = [["(", "\n)"], ["({", "\n})"], ["switch (0) {", "\n}"]];

        for (var i = 0; i < sarma.length; i++)
        {
            try { return { agac: acorn.parse(sarma[i][0] + kod.replace(/[,;]\s*$/, "") + sarma[i][1], secenek) }; }
            catch (e) {}
        }

        return { hata: ilk };
    }
}

function gez(dugum, is, ust)
{
    if (!dugum || typeof dugum.type !== "string") return;

    is(dugum, ust);

    Object.keys(dugum).forEach(function (k)
    {
        var d = dugum[k];

        if (k === "loc") return;
        if (Array.isArray(d)) d.forEach(function (x) { gez(x, is, dugum); });
        else if (d && typeof d.type === "string") gez(d, is, dugum);
    });
}

// --------------------------------------------------------------------------
// Bir seri (sayfanın bütün parçaları) birlikte ele alınır: bir parçada
// tanımlanan fonksiyon ya da nesne yöntemi ötekinde çağrılabilir.
// --------------------------------------------------------------------------

function seriDenetle(bloklar)
{
    var agaclar = [];
    var yerel = new Set();

    function yaz(b, satir, tur, metin, uyari)
    {
        bulgular.push({ yol: b.yol, satir: b.satir + satir, tur: tur, metin: metin, uyari: !!uyari });
    }

    function parca(b, kod, ekle)
    {
        var s = ayristir(kod);

        if (s.hata) return s.hata;

        ekle.push({ b: b, agac: s.agac });

        return null;
    }

    for (var i = 0; i < bloklar.length; i++)
    {
        var hata = parca(bloklar[i], bloklar[i].kod, agaclar);

        // Kod parça sınırında bölünmüş olabilir: aynı serinin sonraki bloklarıyla birleştir
        if (hata)
        {
            var kod = bloklar[i].kod;

            for (var j = i + 1; hata && j < bloklar.length && bloklar[j].yol !== bloklar[j - 1].yol; j++)
            {
                kod += "\n" + bloklar[j].kod;

                if (!parca(bloklar[i], kod, agaclar)) { hata = null; i = j; }
            }
        }

        if (hata)
        {
            yaz(bloklar[i], hata.loc ? hata.loc.line : 1, "sozdizimi",
                "ES5 olarak okunamadı: " + hata.message.replace(/\s*\(\d+:\d+\)$/, ""));
        }
    }

    agaclar.forEach(function (a)
    {
        gez(a.agac, function (d)
        {
            if (d.type === "Property") yerel.add(d.key.name || d.key.value);
            if (d.type === "AssignmentExpression" && d.left.type === "MemberExpression" && !d.left.computed) yerel.add(d.left.property.name);
        });
    });

    // Yerel fonksiyonların parametre türleri çağrıldıkları yerden öğrenilir:
    // dongu(c, p) çağrısındaki p oyuncuysa dongu içindeki p de oyuncudur.
    var parametreler = Object.create(null);

    for (var tur = 0; tur < 4; tur++)
    {
        var toplanan = Object.create(null);

        agaclar.forEach(function (a) { cagrilariDenetle(a, yerel, function () {}, parametreler, toplanan); });
        parametreler = toplanan;
    }

    agaclar.forEach(function (a) { cagrilariDenetle(a, yerel, yaz, parametreler, Object.create(null)); });
}

function cagrilariDenetle(a, yerel, yaz, parametreler, toplanan)
{
    // Kapsam: fonksiyon başına ad -> tür. null: türü bilinmiyor ya da değişiyor.
    function Kapsam(ust) { this.ust = ust; this.ad = Object.create(null); }

    Kapsam.prototype.bul = function (ad)
    {
        for (var k = this; k; k = k.ust) if (ad in k.ad) return k.ad[ad];

        return ad === "mappet" ? "IScriptFactory" : (ad === "c" ? "IScriptEvent" : null);
    };

    function turu(d, kapsam)
    {
        if (!d) return null;
        if (d.type === "Identifier") return kapsam.bul(d.name);
        if (d.type === "ConditionalExpression")
        {
            var x = turu(d.consequent, kapsam), y = turu(d.alternate, kapsam);

            return x === y ? x : null;
        }
        if (d.type === "MemberExpression" && d.computed)
        {
            var l = turu(d.object, kapsam);

            return l && l.indexOf("List:") === 0 ? l.slice(5) : null;
        }
        if (d.type === "MemberExpression")
        {
            var t = turu(d.object, kapsam);

            return t && api[t] && api[t].alanlar[d.property.name] ? sade(api[t].alanlar[d.property.name]) : null;
        }
        if (d.type !== "CallExpression" || d.callee.type !== "MemberExpression" || d.callee.computed) return null;

        var o = turu(d.callee.object, kapsam);
        var ad = d.callee.property.name;

        if (!o) return null;
        if (o.indexOf("List:") === 0) return ad === "get" ? o.slice(5) : null;

        var donusler = yontemler(o, ad).map(function (y) { return sade(y[2]); });

        return donusler.length && donusler.every(function (z) { return z === donusler[0]; }) ? donusler[0] : null;
    }

    function tanimla(kapsam, ad, tur)
    {
        if (ad in kapsam.ad && kapsam.ad[ad] !== tur) kapsam.ad[ad] = null;
        else kapsam.ad[ad] = tur;
    }

    function yuru(d, kapsam, ust)
    {
        if (!d || typeof d.type !== "string") return;

        if (d.type === "FunctionDeclaration" || d.type === "FunctionExpression")
        {
            var ic = new Kapsam(kapsam);
            var geri = ust && ust.type === "CallExpression" && ust.callee.type === "MemberExpression" && ust.callee.property.name === "scheduleScript";

            d.params.forEach(function (p, i)
            {
                var olay = /^(c|ctx|event|olay|c2|cc)$/.test(p.name) && (geri || d.type === "FunctionDeclaration") && i === 0 && p.name !== "ctx" || geri;

                var bilinen = d.type === "FunctionDeclaration" && parametreler[d.id.name];

                ic.ad[p.name] = olay ? "IScriptEvent" : (bilinen && bilinen[i] || null);
            });
            govde(d.body, ic);

            return;
        }

        if (d.type === "CallExpression" && d.callee.type === "MemberExpression" && !d.callee.computed) cagri(d, kapsam);
        if (d.type === "CallExpression" && d.callee.type === "Identifier")
        {
            var ad = d.callee.name;
            var turler = d.arguments.map(function (x) { return turu(x, kapsam); });

            // Farklı türlerle çağrılan parametre bilinmiyor sayılır
            toplanan[ad] = toplanan[ad] ? toplanan[ad].map(function (t, i) { return t === turler[i] ? t : null; }) : turler;
        }

        cocuklar(d, function (x) { yuru(x, kapsam, d); });
    }

    function cocuklar(d, is)
    {
        Object.keys(d).forEach(function (k)
        {
            if (k === "loc") return;
            if (Array.isArray(d[k])) d[k].forEach(is);
            else if (d[k] && typeof d[k].type === "string") is(d[k]);
        });
    }

    // Önce fonksiyondaki bütün atamalardan türler toplanır, sonra çağrılara bakılır
    function govde(d, kapsam)
    {
        function topla(x)
        {
            if (!x || typeof x.type !== "string") return;
            if (x.type === "FunctionDeclaration" || x.type === "FunctionExpression") return;
            if (x.type === "VariableDeclarator")
            {
                if (x.init) tanimla(kapsam, x.id.name, turu(x.init, kapsam));
                else if (!(x.id.name in kapsam.ad)) kapsam.ad[x.id.name] = null;
            }
            if (x.type === "AssignmentExpression" && x.left.type === "Identifier")
            {
                for (var k = kapsam; k; k = k.ust)
                {
                    if (x.left.name in k.ad)
                    {
                        if (k.ad[x.left.name] !== turu(x.right, kapsam)) k.ad[x.left.name] = null;
                        break;
                    }
                }
            }
            cocuklar(x, topla);
        }

        topla(d);
        cocuklar(d, function (x) { yuru(x, kapsam, d); });
    }

    function cagri(d, kapsam)
    {
        var ad = d.callee.property.name;
        var satir = d.callee.property.loc.start.line;
        var adet = d.arguments.length;
        var tur = turu(d.callee.object, kapsam);
        var nesne = d.callee.object;

        if (tur && api[tur])
        {
            var liste = yontemler(tur, ad);

            if (liste.length)
            {
                var uyan = liste.filter(function (y) { return adet >= y[0] && adet <= y[1]; });

                // Sınıfın kendisi yeniyse uyarıyı onu döndüren çağrı alır
                if (yalnizYeni(uyan.length ? uyan : liste) && !a.b.yeni && !yeniSinif(tur)) yaz(a.b, satir, "yontem", tur + "." + ad + "() yalnız yeni sürümde var; sayfa bunu söylemeli", true);
                if (!uyan.length)
                {
                    var sayilar = liste.map(function (y) { return y[1] === 99 ? y[0] + "+" : y[0]; })
                        .filter(function (x, i, l) { return l.indexOf(x) === i; }).sort().join(", ");

                    yaz(a.b, satir, "yontem", tur + "." + ad + " " + adet + " argümanla çağrılmış; imzalar: " + sayilar);
                }

                return;
            }

            if (!yerel.has(ad)) yaz(a.b, satir, "yontem", tur + " sınıfında " + ad + "() yok");

            return;
        }

        if (tur && tur.indexOf("List:") === 0 && /^(map|filter|slice|push|concat|reduce|some|every|join|splice)$/.test(ad))
        {
            yaz(a.b, satir, "yontem", "Java listesinde " + ad + "() yok; önce Java.from(liste) ile çevir");

            return;
        }

        if (yerel.has(ad) || JS.has(ad) || /^func_\d+/.test(ad)) return;

        if (Object.prototype.hasOwnProperty.call(ES6, ad) && !tumAdlar.has(ad))
        {
            // Java listesi, haritası ve dizgisi bu adların birkaçını taşır; onlar için uyarı yeter
            var kesin = nesne.type === "Literal" || nesne.type === "ArrayExpression" ||
                nesne.type === "Identifier" && /^(Object|Math|Number|Array)$/.test(nesne.name);

            yaz(a.b, satir, "yontem", ad + "() Nashorn'da (ES5) yok; karşılığı: " + ES6[ad], !kesin);

            return;
        }

        if (tumAdlar.has(ad) || JAVA.has(ad)) return;

        if (yeniAdlar.has(ad))
        {
            if (!a.b.yeni) yaz(a.b, satir, "yontem", ad + "() yalnız yeni sürümde var; sayfa bunu söylemeli", true);

            return;
        }

        yaz(a.b, satir, "yontem", ad + "() Mappet API'sinde, ES5'te ya da bilinen Java yöntemlerinde bulunamadı", true);
    }

    govde(a.agac, new Kapsam(null));
}

var seriler = new Map();

girdi.bloklar.forEach(function (b)
{
    if (!seriler.has(b.seri)) seriler.set(b.seri, []);

    seriler.get(b.seri).push(b);
});

seriler.forEach(seriDenetle);
process.stdout.write(JSON.stringify(bulgular));
