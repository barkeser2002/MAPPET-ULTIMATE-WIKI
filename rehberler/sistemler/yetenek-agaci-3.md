# Rehber: Yetenek ağacı

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](yetenek-agaci-2.md) · [sonraki](yetenek-agaci-4.md)

Ağaç ekrandan büyükse dallar sekmelere bölünür, bkz. [sekmeli panel](../arayuz/sekmeli-panel.md).

Etkileri hesaplama: açık düğümlerin toplamı her seferinde sıfırdan çıkarılır.

```javascript
function istatistik(v)
{
    var s = { can: 0, cev: 0, kuv: 0 };

    for (var i = 0; i < v.liste.length; i++)
    {
        var n = BYID[v.liste[i]];

        if (!n) continue;

        s.can += n.can;                          // toplanır
        s.cev += n.cev;

        if (n.kuv > s.kuv) s.kuv = n.kuv;        // en yüksek kademe geçerli
    }

    return s;
}
```

"Açınca ekle" yaklaşımında bir hata ya da çift çağrı kalıcı fazlalık bırakır. Toplamı düğümlerden yeniden hesaplayıp yazmak kendini düzeltir.

Etkileri uygulama: script can, hasar ve hız için iksir değil nitelik değiştirici (attribute modifier) kullanır. `setModifier` taban değere düz ekleme yapar ve aynı ad için ikinci çağrı öncekinin yerine geçer.

```javascript
function modAyarla(p, ad, deger)
{
    var m = Number(p.getModifier(ad)) || 0;

    if (Math.abs(m - deger) < 0.0001) return;        // zaten doğru, dokunma

    if (deger === 0) p.removeModifier(ad);
    else p.setModifier(ad, deger);
}

function bakimOyuncu(p)
{
    if (!(p.getHp() > 0)) return;                     // ölüm ekranındaki oyuncuya dokunma

    var s = istatistik(veriOku(p));

    modAyarla(p, "generic.maxHealth", s.can);         // +can puanı
    modAyarla(p, "generic.attackDamage", s.kuv * 3);  // kademe başına +3 hasar
    modAyarla(p, "generic.movementSpeed", s.cev * 0.02);   // taban 0.1; 0.02 yüzde 20 eder
}
```
