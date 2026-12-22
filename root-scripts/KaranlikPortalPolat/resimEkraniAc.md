# KaranlikPortalPolat.js — resimEkraniAc() (satır 1377)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Portal resmi ekranı: herkes KENDİ portalının resmini ayarlar
function resimEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();
    var mevcut = resimUrl(p);

    krediYaz(ui);
    ortaYazi(ui, "Portal Resmini Düzenle", -80);
    ortaYazi(ui, "PNG resminin doğrudan linkini yapıştır (https://...png)", -56);

    var url = ui.textbox(mevcut === IMG_URL ? "" : mevcut);

    url.id("resim_url");
    url.maxLength(200);
    url.updateDelay(100);
    url.tooltip("Örn: https://i.hizliresim.com/xxxx.png", 0);
    url.rx(0.5, -150).ry(0.5, -38).wh(300, 20);

    ortaYazi(ui, "", -12, "durum");

    dugme(ui, "Kaydet", "resim_kaydet", -150, 12, 145);
    dugme(ui, "Varsayılana Dön", "resim_sifirla", 5, 12, 145);
    dugme(ui, "Geri", "duzenle", -150, 36, 300);

    p.openUI(ui);
}
```
