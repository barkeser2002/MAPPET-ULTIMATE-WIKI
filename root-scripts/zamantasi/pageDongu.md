# zamantasi.js — pageDongu() (satır 1736)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageDongu(ui, g, st)
{
    g.text("HEDEF", 100, 36, K_GOLD);
    g.text("DÖNGÜ SÜRESİ (sn)", 218, 36, K_GOLD);
    g.text("TEKRAR", 218, 68, K_GOLD);
    g.text("ÇAĞ DEĞİŞTİR", 218, 148, K_GOLD);

    targetList(ui, st, 100, 46, 112, 104);

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 154, 112, 12, 0xc8ffc8);
    g.text("Yaşlandırma yarıçapı", 100, 174, K_DIM);
    g.text("Akış sekmesinden gelir.", 100, 185, K_DIM);

    var lp = ui.trackpad(st.lp).id("lp").limit(3, 12, true);

    pos(lp, 218, 46, 114, 16);
    lp.tooltip("Her döngünün süresi");

    var lc = ui.trackpad(st.lc).id("lc").limit(1, 10, true);

    pos(lc, 218, 78, 114, 16);
    lc.tooltip("Kaç kez başa dönecek");

    mkBtn(ui, "Döngüye Hapset", "d_loop", 218, 102, 114, 20, 0x1f8a4a, "Hedef her dönüşte konumuna ve canına sıfırlanır");
    mkBtn(ui, "Döngüyü Bitir", "d_end", 218, 126, 114, 16, 0x4a5a1a);

    mkBtn(ui, "Yaşlandır", "d_age", 218, 158, 55, 18, 0x6a4a1a, "Taş > kırık/yosunlu taş");
    mkBtn(ui, "Gençleştir", "d_young", 277, 158, 55, 18, 0x1f8a4a, "Yaşlı taş > taze taş");

    var perm = ui.toggle("Kalıcı", st.perm).id("tg_perm");

    pos(perm, 218, 180, 114, 14);
    perm.tooltip("Açıkken yaşlandırma geri dönmez");

    mkBtn(ui, "DÖNGÜYE HAPSET", "side_main", 10, 148, 80, 28, 0x1fa04e, "Döngüye hapset (Enter)");
    mkBtn(ui, "Listeyi Yenile", "refresh", 10, 180, 80, 20, 0x444444, "Yakındaki hedefleri yeniden tara");
}
```
