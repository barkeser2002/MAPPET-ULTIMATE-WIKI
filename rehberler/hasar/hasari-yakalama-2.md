# Rehber: Hasarı yakalama ve engelleme

[← Hasar, can ve ölüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](hasari-yakalama.md) · [sonraki](hasari-yakalama-3.md)

```javascript
function main(c)
{
    var kurban = c.getSubject();
    var st = kurban.getStates();

    if (st.getNumber("azalt_icinde") === 1) return;       // bu bizim hasarımız, dokunma
    if (st.getNumber("zirh_acik") !== 1) return;

    var hasar = c.getValue("damage");

    c.cancel();

    st.setNumber("azalt_icinde", 1);
    kurban.setHp(Math.max(0.5, kurban.getHp() - hasar * 0.5));
    st.setNumber("azalt_icinde", 0);
}
```

Burada `setHp` kullanıldığı için tetikleyici zaten yeniden çalışmaz; bayrak, `damage` ya da `damageAs` kullanırsan gerekir.

Saldırana tepki: saldıran varsa ona karşılık ver.

```javascript
if (saldiran && !saldiran.isSame(kurban))
{
    saldiran.damageAs(kurban, hasar * 0.3);        // yüzde 30 yansıt
    saldiran.addMotion(0, 0.4, 0);
}
```

Hasar türüne göre davranma: `damageType` değerleri oyunun hasar kaynağı adlarıdır. En sık görülenler: `player`, `mob`, `arrow`, `fall`, `inFire`, `onFire`, `lava`, `drown`, `magic`, `explosion`, `explosion.player`, `outOfWorld`, `indirectMagic`, `thrown`. Scriptten `damage()` ile verilen hasar `outOfWorld`, `damageAs` ile verilen `mob` türünde gelir.

İkinci bir tetikleyici daha var: `entity_attacked` hasar hesaplanmadan önce, saldırı anında çalışır (değerler: `damage`, `damageType`). Vuruşu zırh hesabından önce durdurmak için bunu, alınan gerçek hasarı ölçmek için `entity_damaged` kullan.

Dikkat edilecekler:

- Bu tetikleyici çok sık çalışır. İçinde ağır iş yapma; erken çık.
- İptal edilen hasarda vurulma animasyonu da olmaz. Oyuncuya bir işaret ver (ses, parçacık, aksiyon çubuğu).
