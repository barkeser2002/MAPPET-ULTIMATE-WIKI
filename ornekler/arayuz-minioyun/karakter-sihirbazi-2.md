# Örnek: Karakter sihirbazı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](karakter-sihirbazi.md) · [sonraki](karakter-sihirbazi-3.md)

## Kod

```javascript
// KARAKTER SİHİRBAZI - İleri/geri gidilebilen dört adımlı form: ad, sınıf, puanlar, özet.
// Kurulum: main fonksiyonunu bir tuşa, NPC'ye ya da player_login tetikleyicisine bağla.

var SINIFLAR = [
    { ad: "Savaşçı", acik: "Yakın dövüşte güçlü. Ağır zırh giyer.", puan: [6, 3, 1] },
    { ad: "Okçu",    acik: "Uzaktan vurur, çabuk hareket eder.",     puan: [3, 6, 1] },
    { ad: "Büyücü",  acik: "Büyü yapar, canı azdır.",                puan: [1, 3, 6] }
];
var OZELLIK = ["Güç", "Çeviklik", "Zekâ"];
var DAGIT = 5;                               // oyuncunun dağıtacağı ek puan
var W = 260, H = 180;

function oku(ad)
{
    var ham = mappet.get("sihirbaz." + ad);

    return ham ? JSON.parse(String(ham)) : { adim: 0, ad: "", soyad: "", sinif: 0, ek: [0, 0, 0] };
}

function yaz(ad, s) { mappet.set("sihirbaz." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;
    if (p.getStates().getNumber("krk_var") === 1)
    {
        p.send("§7Karakterin: §f" + p.getStates().getString("krk_ad") + " §7(" + p.getStates().getString("krk_sinif") + ")");
        return;
    }

    ciz(c, p, oku(String(p.getName())));
}

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function kalanPuan(s) { return DAGIT - s.ek[0] - s.ek[1] - s.ek[2]; }
```
