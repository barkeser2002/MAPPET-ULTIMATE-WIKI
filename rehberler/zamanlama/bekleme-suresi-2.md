# Rehber: Bekleme süresi (cooldown)

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](bekleme-suresi.md)

Kalıcı olması gerekmeyen kısa beklemeyi state yerine geçici bellekte tutabilirsin. [`sekmeasasiwhiteezoic.js`](../../root-scripts/sekmeasasiwhiteezoic/index.md) ve [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md) gücün yeniden hazır olacağı zamanı yazar:

```javascript
var anahtar = "guc.hazir." + p.getUniqueId();
var kalan = Number(mappet.get(anahtar)) - Date.now();

if (kalan > 0)
{
    p.sendActionBar("§7Hazır değil: §f" + Math.ceil(kalan / 1000) + " sn");

    return;
}

mappet.set(anahtar, Date.now() + 5000);
```

Kayıt yokken `Number(null)` 0 verir ve güç çalışır. Bellek sunucu kapanınca silinir, yani bekleme de sıfırlanır; state'e yazılmadığı için `state_changed` tetiklenmez, bkz. [geçici bellek](../veri-saklama/gecici-bellek.md).

Kısa süreli tekrar kilidi (bir vuruş bir kez saysın) için tick sayacı yeter: `denemeke.js` döngüde `bekleme` sayısını 6'dan geriye sayar ve sıfır olmadan yeni vuruşu algılamaz.

Kaynak scriptler: `atraindash.js`, `amasyalielleme.js`, `darbeemilimi.js`, [`codemankasilma.js`](../../root-scripts/codemankasilma/index.md), `KaranlikKollar.js`, [`sekmeasasiwhiteezoic.js`](../../root-scripts/sekmeasasiwhiteezoic/index.md), [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md)
