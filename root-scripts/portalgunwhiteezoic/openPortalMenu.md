# portalgunwhiteezoic.js — openPortalMenu() (satır 118)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openPortalMenu-2.md)

```javascript
function openPortalMenu(c, player, data) {
    var everyone = portalEveryone(player);
    var linked = !!(data.a && data.b);
    var status = linked ? "BAĞLI" : "BEKLEMEDE";
    var subtitle = "İki nokta seçerek bağlantıyı kur.";

    if (linked) {
        subtitle = portalDistance(data.a, data.b).toFixed(1) +
            " blok uzaklık  |  İki yönlü geçiş";

        if (data.a.dim !== Number(player.getDimension())) {
            status = "BAŞKA BOYUTTA";
        } else if (!portalReady(player.getWorld(), data.a) ||
                   !portalReady(player.getWorld(), data.b)) {
            status = "DURAKLATILDI";
            subtitle = "Portallardan biri kapalı veya yüklü değil.";
        }
    }

    var ui = mappet.createUI(c, "portalMenu").background();
    var panel = ui.graphics();
    panel.rxy(0.5, 0.5).wh(302, 184).anchor(0.5);
    panel.gradient(0, 0, 302, 184, 0xff211b35 | 0, 0xff101422 | 0);
    panel.gradient(0, 0, 302, 2, 0xffae82ff | 0, 0xffffac64 | 0, true);
    panel.text("PORTAL ÇİFTİ", 14, 13, 0xfff5efff | 0);
    panel.text(status, 288, 13, (status === "BAĞLI" ? 0xff70e8b8 : 0xffbdafcb) | 0, 1, 0);
    panel.text(subtitle, 14, 29, 0xffc1b6d7 | 0);

    drawPortalCard(panel, 14, "A  /  MOR PORTAL", data.a, 0xffb89aff);
    drawPortalCard(panel, 156, "B  /  TURUNCU PORTAL", data.b, 0xffffaf72);

    panel.text("GEÇİŞ İZNİ", 14, 94, 0xffc1b6d7 | 0);
    portalButton(ui, "owner", "Sadece Ben", 14, 107, 134, !everyone, 0x594178);
    portalButton(ui, "everyone", "Herkes", 156, 107, 132, everyone, 0x594178);
    portalButton(ui, "place", linked ? "Yeniden Kur" : "Portal Kur",
        14, 137, 100, true, 0x594178);
    portalButton(ui, "unlink", "Bağlantıyı Kes",
        120, 137, 96, linked, 0x6a344e);
```
