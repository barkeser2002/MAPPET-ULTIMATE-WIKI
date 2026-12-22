# NPCPolat.js — main() (satır 1599)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  1) ANA MENÜ
// ---------------------------------------------------
function main(c)
{
    // Chat tetikleyicisi "main"e bağlıysa menü AÇMA, komutu chat() işlesin
    var gelen = null;

    try { gelen = c.getValue("message"); } catch (err) {}

    if (gelen !== null && gelen !== undefined)
    {
        chat(c);

        return;
    }

    var player = c.getSubject();

    // Yetkili ama şifreyi henüz girmediyse önce şifre ekranı açılır (bir kez girilir)
    if (yetkiTemel(c, player) && !sifreOnayli(c, player))
    {
        sifreEkraniAc(c);

        return;
    }

    if (!yetkiKontrol(c)) return;

    var ui = mappet.createUI(c, "menuHandler").background();

    var baslik = ui.label("Kendi Botunu Oluştur");
    baslik.rxy(0.5, 0.5).wh(160, 20).anchor(0.5, 1).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var olustur = ui.button("Bot Oluştur").id("olustur");
    olustur.rxy(0.5, 0.5).ry(0.5, 8).wh(160, 20).anchorX(0.5);

    var imha = ui.button("Tüm Botları İmha Et").id("imha");
    imha.rxy(0.5, 0.5).ry(0.5, 32).wh(160, 20).anchorX(0.5);

    // Sağ üst köşe
    var komut = ui.button("Bota Komut Ver").id("komut");
    komut.rx(1, -125).y(10).wh(115, 20);

    // Sol alt köşe: sahip ve TAM YETKİLİLERDE "NPC Yönetim Ekleme" görünür
    if (sahipMi(player) || tamYetkiliMi(c, player))
    {
        var yonetim = ui.button("NPC Yönetim Ekleme").id("yonetim");
        yonetim.rx(0, 10).ry(1, -30).wh(140, 20);
    }

    // Onun hemen ÜSTÜNDE: SADECE sahipte "Tam Yetki Ver" görünür
    if (sahipMi(player))
    {
        var tam = ui.button("Tam Yetki Ver").id("tamyetki");
        tam.rx(0, 10).ry(1, -54).wh(140, 20);
    }

    player.openUI(ui);
}
```
