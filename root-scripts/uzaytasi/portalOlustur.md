# uzaytasi.js — portalOlustur() (satır 1878)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](portalOlustur-2.md)

```javascript
function portalOlustur(B)
{
    var p = B.p;
    var ay = portalAyar(p);
    var bekleyen = jOku(p, "uz_bekleyen", null);

    kart(B, CX, 56, 176, 62, "A NOKTASI (1. KAPI)", C_MAVI);
    dugme(B, "Baktığım Yer", "a_pa_0", CX + 8, 72, 78, 16, ay.a === 0 ? 0x1a5fb5 : C_DUGME, "Baktığın bloğun önüne kurulur (2 sn nişan)");
    dugme(B, "Bulunduğum Yer", "a_pa_1", CX + 90, 72, 80, 16, ay.a === 1 ? 0x1a5fb5 : C_DUGME, "Önüne kurulur");
    yazi(B, ay.a === 0 ? "§7Paneli kapatıp bir yere bakarak kurarsın." : "§7Hemen önünde açılır.", CX + 10, 94, 160, 20);

    kart(B, CX, 122, 176, 122, "B NOKTASI (2. KAPI)", C_MOR);

    var liste = portalBListesi(p);
    var vals = [];
    var secili = 0;

    for (var i = 0; i < liste.length; i++)
    {
        vals.push(liste[i].label);

        if (liste[i].key === ay.b) secili = i;
    }

    var l = B.ui.stringList(vals, secili).id("q_pb");

    yer(l, CX + 6, 138, 164, 100);
    l.background();

    kart(B, CX + 182, 56, 176, 188, "PORTAL AYARI", C_ALTIN);
    dugme(B, "Boyut: " + PORTAL_BOYUTLARI[ay.boyut][0], "a_pboyut", CX + 190, 74, 160, 16, C_DUGME);
    dugme(B, "Süre: " + PORTAL_SURELERI[ay.sure][0], "a_psure", CX + 190, 94, 160, 16, C_DUGME);
    dugme(B, "Yön: " + (ay.yon === 0 ? "İki yönlü" : "Tek yönlü"), "a_pyon", CX + 190, 114, 160, 16, C_DUGME);
    dugme(B, "Erişim: " + (ay.erisim === 0 ? "Herkes" : "Sadece ben"), "a_perisim", CX + 190, 134, 160, 16, C_DUGME);

    var tamamla = bekleyen !== null && ay.b === "bekle";

    dugme(B, tamamla ? "PORTALI TAMAMLA (buraya)" : "PORTALI AÇ (" + YETENEKLER.portal.maliyet + ")", "a_h_portal", CX + 190, 160, 160, 28, tamamla ? 0x1f8c5e : 0x1a5fb5);
```
