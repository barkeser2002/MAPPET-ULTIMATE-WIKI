# amasyalimentalhistory.js — sinyalYok() (satır 1513)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   EKRAN: FİLM
// =====================================================================
function sinyalYok(B, ad, tarama)
{
    B.g.rect(CX, 36, CW, 208, argb(0x05030b, 255));

    for (var i = 0; i < 140; i++)
    {
        var rx = CX + Math.floor(Math.random() * (CW - 4));
        var ry = 36 + Math.floor(Math.random() * 206);

        B.g.rect(rx, ry, 1 + Math.floor(Math.random() * 6), 1, argb(0xb8a8ff, 30 + Math.floor(Math.random() * 70)));
    }

    B.g.rect(CX, 36, CW, 1, argb(C_MOR, 255));
    B.g.rect(CX, 243, CW, 1, argb(C_MOR, 255));

    var t = ad === "" ? "§l§7SİNYAL YOK\n\n§8Önce Bağlantı sekmesinden bir denek bağla." : "§l§dTARAMA SÜRÜYOR... §f%" + Math.floor(tarama) + "\n\n§8Ekran, tarama bitince otomatik açılır.";

    yazi(B, t, CX + 70, 120, 230, 60);
}
```
