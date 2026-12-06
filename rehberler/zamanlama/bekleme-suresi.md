# Rehber: Bekleme süresi (cooldown)

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bekleme-suresi-2.md)

Bir gücün art arda kullanılmasını engellemek için son kullanım zamanı oyuncunun state'ine yazılır.

```javascript
var BEKLEME_MS = 3000;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var simdi = Date.now();
    var gecen = simdi - st.getNumber("dash_son");

    if (gecen < BEKLEME_MS)
    {
        var kalan = Math.ceil((BEKLEME_MS - gecen) / 1000);

        p.sendActionBar("§cŞarj oluyor: §e" + kalan + " sn");

        return;
    }

    st.setNumber("dash_son", simdi);

    // ... güç burada
}
```

- `getNumber` kayıt yoksa 0 döner; ilk kullanımda `gecen` çok büyük çıkar ve güç çalışır. Ayrıca `has` kontrolü gerekmez.
- `Date.now()` gerçek saattir; sunucu kapalıyken de ilerler. Günlük ödül, 5 dakikalık kaynak dağıtımı ([`codemankasilma.js`](../../root-scripts/codemankasilma/index.md)) gibi uzun süreler için doğru seçim.
- Oyun içi süre istiyorsan `p.getWorld().getTotalTime()` kullan (tick sayar, sunucu duraklayınca durur).

Zamanla azalan değer için sayaç döngüsü kurmaya gerek yok; geçen süreden hesapla. `darbeemilimi.js` biriken enerjiyi her 60 saniyede yüzde 10 sızdırır ama bunu yalnızca enerji kullanılacağı an hesaplar:

```javascript
var gecen = Date.now() - st.getNumber("darbe_zaman");
var sizma = Math.floor(gecen / 60000);

if (sizma > 0) enerji = enerji * Math.pow(0.9, sizma);
```

Eşyaya bağlı güçlerde oyunun kendi bekleme göstergesi de kullanılabilir ([IScriptPlayer](../../api/IScriptPlayer/index.md)):

```javascript
p.setCooldown(p.getMainItem(), 60);   // eşya ikonunda 3 saniyelik gri örtü
```

Bu yalnızca görseldir ve eşya türüne uygulanır; asıl kontrolü yine state ile yap.
