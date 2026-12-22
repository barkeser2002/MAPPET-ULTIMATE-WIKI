# PolatCiftPortal.js — kare() (satır 799)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kare-2.md)

```javascript
// ---------------------------------------------------
//  HER KARE: portalları çiz, yere indi mi bak, sıradaki kareyi planla
// ---------------------------------------------------
function kare(c, ad, kimlik, S, tick, dunya, url)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;   // oyuncu çıktı, döngü biter

    var st = q.getStates();

    if (sayi(st, K_AKTIF) !== 1 || sayi(st, K_LOOP) !== kimlik) return;   // kapatıldı ya da yeni döngü

    st.setNumber(K_NABIZ, Date.now());

    // Oyuncu öldüyse döngü biter
    if (olduMu(q))
    {
        durdur(c, ad, "oyuncu öldü");

        return;
    }

    try
    {
        var world = dunya ? dunya : c.getWorld();
        var adim = tick / FRAME_TICKS;

        // Üst portal ve alt portal (sabit konumda)
        portalCiz(world, S.x, S.y0 + KAFA_UZUNLUK + UST_Y, S.z, adim * DONUS_UST, url);
        portalCiz(world, S.x, S.y0 + ALT_Y, S.z, adim * DONUS_ALT, url);

        // Döngü boyunca partikül efektleri: bağ halkaları, yörünge küreleri, enerji hattı (v3)
        donguEfekti(world, q, S, adim);

        // Süzülürken portalın dikey hattından uzaklaştıysa (savrulma, itme) geri çek
        var pp0 = q.getPosition();
        var ox = pp0.x - S.x;
        var oz = pp0.z - S.z;

        if (ox * ox + oz * oz > 0.36)   // 0.6 bloktan fazla saptıysa
        {
            q.setPosition(S.x, pp0.y, S.z);
            hiziSifirla(q);
        }

        // Süzülürken düşme hasarı birikmesin
        try { q.getMinecraftEntity().field_70143_c = 0; } catch (e1) {}

        // Alt portala (yere) ulaştı mı?
        var gecen = tick - S.son;
        var yerde = false;
```
