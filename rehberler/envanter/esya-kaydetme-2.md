# Rehber: Eşya kaydetme ve geri yükleme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](esya-kaydetme.md) · [sonraki](esya-kaydetme-3.md)

```javascript
function yedekle(p, anahtar)
{
    var inv = p.getInventory(), liste = [];

    for (var i = 0; i < inv.size(); i++) liste.push(metne(inv.getStack(i)));

    p.getStates().setString(anahtar, JSON.stringify(liste));
}

function geriYukle(p, anahtar)
{
    var st = p.getStates();

    if (!st.has(anahtar)) return false;

    var liste = JSON.parse(st.getString(anahtar));
    var inv = p.getInventory();

    for (var i = 0; i < inv.size() && i < liste.length; i++) inv.setStack(i, esyaya(liste[i]));

    st.reset(anahtar);

    return true;
}
```

Kullanım yerleri: arenaya girerken envanteri sakla ve çıkışta geri ver; etkinlik için geçici takım ver; ölümde eşyaları koru (`player_death` tetikleyicisinde yedekle, `player_respawn` tetikleyicisinde geri yükle).

Yaz ve doğrula kalıbı (`yedekenvanterwhitegoku.js`): değerli eşya taşırken her adımdan sonra sonucun beklenen olduğunu sına, değilse eskiye dön.

```javascript
var eski = inv.getStack(i).copy();

inv.setStack(i, yeni);

if (parmakIzi(inv.getStack(i)) !== parmakIzi(yeni))
{
    inv.setStack(i, eski);          // yazılamadı, geri al
    return false;
}
```

Dikkat edilecekler:

- Geri yüklemeden sonra yedeği sil (`reset`), yoksa aynı yedek ikinci kez yüklenip eşyalar çoğaltılabilir.
- Yedek varken yeni yedek alma: üstüne yazarsan ilk yedek kaybolur. Önce `has` ile bak.
- Oyuncu state'i oyuncu verisiyle birlikte saklanır; çok büyük envanterlerde (özel verili onlarca eşya) metin büyür. Sorun olursa her yuvayı ayrı anahtarda tut.
- Sürüm değişikliğinde kaldırılan bir modun eşyası metinden üretilemez ve boş döner. Geri yüklemede boş dönen dolu kayıtları logla.
