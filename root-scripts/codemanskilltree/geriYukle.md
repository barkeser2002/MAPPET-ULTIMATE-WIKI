# codemanskilltree.js — geriYukle() (satır 2049)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yonetici: oyuncunun agacini sunucu yedeginden zorla geri yukler.
// /mp script exec <oyuncu> skilltree geriYukle   (oyuncu kendi yedegini; yonetici bakilan oyuncuyu)
// /mp script exec @p skilltree geriYukle {hedef:"Isim"}
function geriYukle(c) {
    var p = c.getSubject(), oyuncu = oyuncuMu(p);
    var ad = veriYazi(c, "hedef"), hedef = null, yon = !oyuncu || yoneticiMi(p);
    if (ad) { try { hedef = c.getServer().getPlayer(ad); } catch (e) {} }
    else if (oyuncu) hedef = (yon ? bakilanOyuncu(c, p) : null) || p;   // yonetici olmayan sadece kendini
    if (hedef && oyuncu && hedef !== p && !yon) { mesaj(p, "Baskasinin muhurlerine dokunamazsin."); return; }
    if (!hedef) return;
    var ss = sunucuStates(c), y = yedekOku(ss, uuidAl(hedef));
    var bilgi = function (s) { if (oyuncu) mesaj(p, s, { t: "bilgi", b: "YEDEK" }); };
    if (!y) { bilgi(adAl(hedef) + " icin yedek bulunamadi."); return; }
    var liste = listeCoz(JSON.stringify(y.a || []));
    if (liste.length <= 1 && !(Number(y.p) > 0)) { bilgi("Yedek de bos (puan 0, sadece kok). Geri yuklenecek bir sey yok."); return; }
    yedektenYaz(hedef.getStates(), y, sNum(ss, SS_EPOCH, 0));
    bakimOyuncu(c, hedef, true);
    arayuzAciksaYenile(c, hedef);
    mesaj(hedef, "Muhurlerin geri geldi: " + (liste.length - 1) + " muhur, " + Math.floor(Number(y.p) || 0) + " puan.",
        { t: "puan", b: "KAN HAFIZASI" });
    if (hedef !== p) bilgi(adAl(hedef) + " geri yuklendi.");
}
```
