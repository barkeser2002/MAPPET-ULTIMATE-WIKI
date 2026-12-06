# codemanbilgisayar.js — postaBildir() (satır 4389)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// baska bir oyuncuya canli bildirim (bilgisayari aciksa ekrani da guncellenir)
function postaBildir(c, hedefAd, kim, konu, kargo) {
    try {
        var pl = oyuncu(c, hedefAd);
        if (!pl) return;
        var ay = ayarlarAl(pl);
        if (ay.bildirim) pl.send("§b[Posta] §e" + kim + "§f: " + konu + (kargo ? " §6[Kargo]" : ""));
        aksiyonBar(pl, "§bYeni posta §7- §f" + kim);
        if (ay.ses) sesZorla(pl, "minecraft:entity.experience_orb.pickup", 0.45, 1.2);
        canliGuncelle(c, pl, "Yeni posta: " + kim, { ust: 1, app: 1 });
    } catch (e) {}
}
```
