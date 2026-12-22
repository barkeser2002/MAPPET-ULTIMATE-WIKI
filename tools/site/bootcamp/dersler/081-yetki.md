# Yetki denetimi
slug: yetki
seviye: zor
bolum: Güvenlik
sure: 5
simge: nether_star
ozet: Yönetici işini yalnız yönetici yapsın; denetim kapıda değil, işin kendisinde olsun.
hedef: Yetkiyi tek fonksiyonda toplayacak ve unutulan komutun kendiliğinden kapalı kalmasını sağlayacaksın.

Mappet'te "bu oyuncu operatör mü?" diye soran hazır bir emir yok. Yetkiyi sen tanımlarsın: bir ad listesi ya da sunucu defterinde bir kayıt.

Asıl hata listeyi yazmakta değil, **sormayı unutmakta** yapılır. Beş yönetici komutundan dördünde soru vardır, beşincisi açık kalır. Hileci de yalnız beşinciyi arar.

## Tek yetki sorusu
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!duyuru Merhaba", "oyuncular": ["Ece"]}
bravo: Büyük küçük harf fark etmiyor, oyuncu olmayan da giremiyor.

Oyuncu adlarında harf büyüklüğü karışabilir. Listeyi küçük harf yaz, karşılaştırırken adı da küçült. Sunucu konsolunda ise oyuncu hiç yoktur.

```gorev
`yetkiliMi(p)`: `p` bir oyuncuysa ve küçük harfli adı `YETKILILER` içindeyse `true`, yoksa `false`. `main` içinde yetkisize `Bunu yapmaya yetkin yok.` yaz ve çık.
```

```baslangic
var YETKILILER = ["oyuncu", "bekci"];

function yetkiliMi(p)
{
    return true;
}

function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message"));

    if (mesaj.indexOf("!duyuru ") !== 0) return;

    c.cancel();

    c.send("§6[Duyuru] §f" + mesaj.slice(8));
}
```

```cozum
var YETKILILER = ["oyuncu", "bekci"];

function yetkiliMi(p)
{
    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function main(c)
{
    var p = c.getSubject(),
        mesaj = String(c.getValue("message"));

    if (mesaj.indexOf("!duyuru ") !== 0) return;

    c.cancel();

    if (!yetkiliMi(p))
    {
        p.send("§cBunu yapmaya yetkin yok.");
        return;
    }

    c.send("§6[Duyuru] §f" + mesaj.slice(8));
}
```

```ipucu
`YETKILILER.indexOf(ad)` ad listede yoksa -1 verir. Ad: `String(p.getName()).toLowerCase()`
```

```ipucu
Üç soruyu `&&` ile bağla: `!!p && p.isPlayer() && YETKILILER.indexOf(...) >= 0`
```

```denetim
dene("Yetkili duyuru yapıyor", function (d) { d.yaz("!duyuru Merhaba"); d.olsun(d.gordu("[duyuru] merhaba"), "Listedeki oyuncunun duyurusu çıkmadı."); });
dene("Ece yapamıyor", function (d) { var e = d.ortam.oyuncular[1]; d.yaz("!duyuru Hile", e); d.olsun(!d.gordu("hile"), "Listede olmayan Ece'nin duyurusu herkese gitti."); d.olsun(d.gordu("yetkin yok", e), "Ece'ye neden olmadığı söylenmedi."); }, { oyuncular: ["Ece"] });
dene("Harf büyüklüğü ve boşluk", function (d) { d.olsun(d.fonk("yetkiliMi", d.baskasi("BEKCI")) === true, "BEKCI adı listedeki bekci ile eşleşmedi."); d.olsun(d.fonk("yetkiliMi", null) === false, "Oyuncu yokken yetkiliMi(null) false olmalı."); d.olsun(d.fonk("yetkiliMi", d.varlik("cow")) === false, "İnek yetkili sayıldı."); });
dene("Adı bekci olan zombi yetkili değil", function (d) { var z = d.varlik("zombie"); z.setName("bekci"); d.olsun(d.fonk("yetkiliMi", z) === false, "İsim etiketiyle bekci adı verilmiş bir zombi yetkili sayıldı. Önce p.isPlayer() sor."); });
```

## Gizlemek yeter mi?
Yönetici menüsündeki "Hepsini sıfırla" düğmesini yetkisiz oyunculara **göstermiyorsun**. Düğmenin arkasındaki `sifirla` fonksiyonunda ise soru yok. Güvende misin?

```secenek
- [ ] Evet, görmediği düğmeye basamaz. :: Değiştirilmiş bir oyun, görmediği düğmeye de basılmış gibi paket yollayabilir.
- [x] Hayır. Soru işi yapan fonksiyonun içinde olmalı, menü yalnız kolaylıktır. :: Doğru. O fonksiyona kaç yoldan ulaşılırsa ulaşılsın (menü, komut, NPC, başka script) aynı soru sorulur. Gizlemek görünüm içindir, güvenlik için değil.
- [ ] Evet, ama düğmenin adını tahmin edilmez yaparsam. :: Gizli ad, sızana kadar gizlidir. Bir kere öğrenen herkese söyler.
```

## Unutulan kapalı kalsın
ortam: {"ad": "Oyuncu", "tetik": "sohbet", "mesaj": "!sifirla", "oyuncular": ["Ece"], "defter": {"puan": 50}}
bravo: Yarın eklediğin komutta yetki yazmayı unutursan o komut herkese değil, yalnız yöneticiye açılır.

Komutlar bir tabloda ve tek kapıdan geçiyor. Şu an kapı "`yonetici: true` ise sor" diyor. Biri yeni komut ekleyip bu satırı unutursa komut herkese açık olur.

Ters çevir: herkese açık olan açıkça `herkes: true` yazsın. Yazmayan **kapalı** sayılır. Buna **varsayılan kapalı** denir.

```gorev
Kapıyı değiştir: komutta `herkes` doğru değilse yetki sorulsun. `yardim` ve `puan` herkese açık, kalan üçü yalnız yetkiliye.
```

```baslangic
var YETKILILER = ["oyuncu"];

var KOMUTLAR = {
    "!yardim":  { is: function (c, p) { p.send("§7Komutlar: !puan"); } },
    "!puan":    { is: function (c, p) { p.send("§7Puanın: " + p.getStates().getNumber("puan")); } },
    "!sifirla": { yonetici: true, is: function (c, p) { p.getStates().setNumber("puan", 0); p.send("§aPuan sıfırlandı."); } },
    "!duyuru":  { yonetici: true, is: function (c, p) { c.send("§6[Duyuru] §fEtkinlik başladı!"); } },
    "!hediye":  { is: function (c, p) { p.getStates().add("puan", 1000); p.send("§aBin puan!"); } }
};

function yetkiliMi(p)
{
    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function main(c)
{
    var p = c.getSubject(),
        komut = KOMUTLAR[String(c.getValue("message")).split(" ")[0]];

    if (!komut) return;

    c.cancel();

    if (komut.yonetici && !yetkiliMi(p))
    {
        p.send("§cBunu yapmaya yetkin yok.");
        return;
    }

    komut.is(c, p);
}
```

```cozum
var YETKILILER = ["oyuncu"];

var KOMUTLAR = {
    "!yardim":  { herkes: true, is: function (c, p) { p.send("§7Komutlar: !puan"); } },
    "!puan":    { herkes: true, is: function (c, p) { p.send("§7Puanın: " + p.getStates().getNumber("puan")); } },
    "!sifirla": { is: function (c, p) { p.getStates().setNumber("puan", 0); p.send("§aPuan sıfırlandı."); } },
    "!duyuru":  { is: function (c, p) { c.send("§6[Duyuru] §fEtkinlik başladı!"); } },
    "!hediye":  { is: function (c, p) { p.getStates().add("puan", 1000); p.send("§aBin puan!"); } }
};

function yetkiliMi(p)
{
    return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

function main(c)
{
    var p = c.getSubject(),
        komut = KOMUTLAR[String(c.getValue("message")).split(" ")[0]];

    if (!komut) return;

    c.cancel();

    if (!komut.herkes && !yetkiliMi(p))
    {
        p.send("§cBunu yapmaya yetkin yok.");
        return;
    }

    komut.is(c, p);
}
```

```ipucu
Şart: `if (!komut.herkes && !yetkiliMi(p))`. Sonra `!yardim` ve `!puan` satırlarına `herkes: true` ekle.
```

```denetim
dene("Ece'ye açık olanlar", function (d) { var e = d.ortam.oyuncular[1]; d.yaz("!yardim", e); d.yaz("!puan", e); d.olsun(d.gordu("komutlar:", e) && d.gordu("puanin: 0", e), "!yardim ve !puan herkese açık kalmalı."); }, { oyuncular: ["Ece"] });
dene("Ece'ye kapalı olanlar", function (d) { var e = d.ortam.oyuncular[1]; ["!sifirla", "!duyuru", "!hediye"].forEach(function (k) { d.temizle(); d.yaz(k, e); d.olsun(d.gordu("yetkin yok", e), "Ece " + k + " komutunu çalıştırabildi."); }); d.olsun(e.getStates().getNumber("puan") === 0, "Ece'nin puanı " + e.getStates().getNumber("puan") + " oldu."); }, { oyuncular: ["Ece"] });
dene("Unutulan komut kapalı", function (d) { d.ortam.script.degisken("KOMUTLAR")["!yeni"] = { is: function (c, p) { p.send("yeni komut calisti"); } }; var e = d.ortam.oyuncular[1]; d.yaz("!yeni", e); d.olsun(!d.gordu("yeni komut calisti", e), "Tabloya hiçbir işaret konmadan eklenen komutu Ece çalıştırabildi. İşaretsiz olan kapalı sayılmalı."); }, { oyuncular: ["Ece"] });
dene("Yönetici hepsini yapıyor", function (d) { d.yaz("!hediye"); d.olsun(d.gordu("bin puan"), "Yetkili !hediye kullanamadı."); });
```

## Son

- Yetki sorusu tek fonksiyonda; ad küçük harfle karşılaştırılır.
- Soru, işi yapan yerde sorulur. Gizli düğme koruma değildir.
- Varsayılan kapalı: açık olanı işaretle, unutulan kapansın.

Ad denetimi yalnız hesap doğrulaması açık (`online-mode=true`) sunucuda güvenlidir. Korsan girişe açık sunucuda herkes herkesin adıyla girebilir. Ayrıntı: [Yetki kontrolü](rehberler/temeller/yetki-kontrolu.md).
