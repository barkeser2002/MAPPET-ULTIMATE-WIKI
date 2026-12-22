# Örnek: Sunucu menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sunucu-menusu.md) · [sonraki](sunucu-menusu-3.md)

## Kod (devam)

```javascript
// tur: "komut" oyuncunun yetkisiyle, "sunucu" sunucu yetkisiyle çalışır,
//      "mesaj" sohbete yazar, "script" başka bir Mappet scriptini açar.
// {ad} yerine oyuncunun adı yazılır. yetki: yalnızca YETKILILER basabilir.
// birKez: her oyuncu bir kez alır; yazdığın ad kayıt anahtarıdır, satırın yeri değişse de aynı kalmalıdır.
var MENU = [
    { yazi: "Doğuş noktası", ipucu: "Spawn'a döner",         renk: 0x2e7d32, tur: "komut",  deger: "/spawn" },
    { yazi: "Kurallar",      ipucu: "Kuralları sohbete yazar", renk: 0x37474f, tur: "mesaj",
      deger: "§e1.§f Saygılı ol.\n§e2.§f Hile yasak.\n§e3.§f Rolden çıkma." },
    { yazi: "Discord",       ipucu: "Davet adresini yazar",  renk: 0x5865f2, tur: "mesaj",  deger: "§9discord.gg/ornek" },
    { yazi: "Gündüz yap",    ipucu: "Yalnızca yetkililer",   renk: 0xb7791f, tur: "sunucu", deger: "/time set day", yetki: true },
    { yazi: "Başlangıç seti", ipucu: "Bir kez alınır",       renk: 0x8e44ad, tur: "sunucu", deger: "/give {ad} minecraft:bread 16", birKez: "baslangic_seti" },
    { yazi: "Mini oyunlar",  ipucu: "Oyun listesini açar",   renk: 0xc0392b, tur: "script", deger: "oyunlar" }
];

var YETKILILER = ["yetkili1", "yetkili2"];       // küçük harfle
var SUTUN = 2, BW = 130, BH = 24, ARA = 6;       // düğme düzeni

function yetkiliMi(p) { return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0; }
```
