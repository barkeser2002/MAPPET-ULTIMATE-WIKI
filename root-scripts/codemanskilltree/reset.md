# codemanskilltree.js — reset() (satır 2034)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function reset(c) {
    var p = c.getSubject();
    if (!oyuncuMu(p)) return;
    if (!yoneticiMi(p)) { mesaj(p, "Bunu sadece yoneticiler yapabilir. Puanlarini geri almak icin agacta IADE'ye bas."); return; }
    var hedef = bakilanOyuncu(c, p) || p;
    hazirla(c, hedef);
    sifirlaVeri(c, hedef, 0);
    mesaj(hedef, "Yetenek agacin ve puanlarin sifirlandi.", { t: "hata", b: "MUHURLER KOPARILDI" });
    if (hedef !== p) mesaj(p, adAl(hedef) + " uzerindeki muhurler silindi.");
    arayuzAciksaYenile(c, hedef);
}
```
