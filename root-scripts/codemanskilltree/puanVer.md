# codemanskilltree.js — puanVer() (satır 2013)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function puanVer(c) {
    var p = c.getSubject(), oyuncu = oyuncuMu(p);
    if (oyuncu && !yoneticiMi(p)) { mesaj(p, "Karanlik muhur sana itaat etmedi... yetkin yok."); return; }
    var miktar = Math.floor(veriSayi(c, "miktar", 1));
    var ad = veriYazi(c, "hedef"), hedef = null;
    if (ad) { try { hedef = c.getServer().getPlayer(ad); } catch (e) {} }
    else if (oyuncu) hedef = bakilanOyuncu(c, p) || p;   // kimseye bakmiyorsan kendine
    if (!hedef) return;
    var yeni = puanEkle(c, hedef, miktar);
    mesaj(hedef, "Karanlik bir el omzuna dokundu: +" + miktar + " puan (toplam " + yeni + ")", { t: "puan", b: "+" + miktar + " KAN PUANI" });
    if (oyuncu && hedef !== p) mesaj(p, adAl(hedef) + " uzerine +" + miktar + " puan kazindi (toplam " + yeni + ")", { t: "bilgi" });
}
```
