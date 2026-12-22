# NPCPolat.js — duzenleEkraniAc() (satır 2187)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](duzenleEkraniAc-2.md)

```javascript
function duzenleEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var states = player.getStates();
    var kuvvet = Number(states.getNumber(KEY_KUVVET));
    var hiz = Number(states.getNumber(KEY_HIZ));
    var skin = String(states.getString(KEY_SKIN));

    if (!(kuvvet > 0)) kuvvet = VARSAYILAN_HASAR;
    if (!(hiz >= MIN_HIZ)) hiz = YURUME_HIZ;
    if (skin === "null" || skin === "undefined") skin = "";

    var ui = mappet.createUI(c, "duzenleHandler").background();

    var baslik = ui.label("Botu Düzenle");
    baslik.rxy(0.5, 0.5).ry(0.5, -125).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var kl = ui.label("Kuvvet");
    kl.rxy(0.5, 0.5).ry(0.5, -98).wh(220, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    kl.color(0xffffff);

    var kk = ui.textbox(String(kuvvet), 6).id("kuvvet");
    kk.rxy(0.5, 0.5).ry(0.5, -80).wh(220, 20).anchor(0.5, 0.5);
    kk.tooltip("Vuruş hasarı: 1 - " + MAX_KUVVET + " (2 = 1 kalp)", 0);

    var hl = ui.label("Hız");
    hl.rxy(0.5, 0.5).ry(0.5, -52).wh(220, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    hl.color(0xffffff);

    var hk = ui.textbox(String(hiz), 6).id("hiz");
    hk.rxy(0.5, 0.5).ry(0.5, -34).wh(220, 20).anchor(0.5, 0.5);
    hk.tooltip("Yürüme hızı: " + MIN_HIZ + " - " + MAX_HIZ + " (normal " + YURUME_HIZ + ")", 0);

    var kv = ui.button("Kuvvetlendir").id("kuvvetlendir");
    kv.rxy(0.5, 0.5).ry(0.5, -6).wh(220, 20).anchor(0.5, 0.5);
```
