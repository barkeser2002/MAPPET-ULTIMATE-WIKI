# kaosparcalama.js — ayarOku() (satır 204)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR (oyuncuya \u00f6zel)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        sure: num(st, "zk_s_sure", 10),             // kopma s\u00fcresi (sn)
        zirh: num(st, "zk_s_zirh", 1),              // 0 k\u0131r, 1 d\u00fc\u015f\u00fcr, 2 dokunma
        son: num(st, "zk_s_son", 0),                // 0 yerde tut, 1 \u00f6ld\u00fcr, 2 hemen toparla
        tut: num(st, "zk_s_tut", 30),               // yerde en fazla (sn), 0 = s\u0131n\u0131rs\u0131z
        fx: clamp(num(st, "zk_s_fx", 2), 1, 3),
        gizle: num(st, "zk_s_gizle", 0) === 1,      // ger\u00e7ek g\u00f6vdeyi gizle
        aci: num(st, "zk_s_aci", 1) === 1,
        poz: num(st, "zk_s_poz", 1) === 1,          // yerde yat\u0131\u015f pozu (Blockbuster)
        notify: num(st, "zk_s_notify", 1) === 1
    };
}
```
