# Hata avı H5: Hızlanan efekt

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cift-dongu.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var jeton = st.getNumber("hale_jeton") + 1;

    st.setNumber("hale_jeton", jeton);               // her basış eski döngüyü geçersiz kılar

    if (st.getNumber("hale_acik") === 1) { st.setNumber("hale_acik", 0); return; }

    st.setNumber("hale_acik", 1);
    dongu(c, String(p.getName()), jeton);
}

function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var st = p.getStates();

    if (st.getNumber("hale_acik") !== 1 || st.getNumber("hale_jeton") !== jeton) return;

    var pos = p.getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, pos.x, pos.y + 2.2, pos.z, 6, 0.3, 0, 0.3, 0);
    c.scheduleScript(10, function (e) { dongu(e, ad, jeton); });
}
```

## Ders

- Zamanlanmış çağrı iptal edilemez; yalnızca çalıştığında "hâlâ geçerli miyim" diye kendine sordurulabilir. Jeton bu sorunun cevabıdır.
- Jeton her döngüyü tanımlar: döngü kendi numarasını kapanışta taşır, state'teki numara değiştiyse çıkar.
- Aynı desen: [O2](../orta/sureli-dondurma.md) (bitiş anı jeton olarak), [İ3](../ileri/canli-menu.md) (menü döngüsü), [nabız kontrolü](../../rehberler/zamanlama/nabiz-kontrolu.md) (tersine: ölen döngüyü diriltme).
- Oyuncu çıkıp girince bayrak 1 kalır ama döngü ölmüştür. Girişte bayrağı sıfırla ya da döngüyü yeniden başlat.
