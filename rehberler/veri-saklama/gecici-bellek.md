# Rehber: Geçici bellek: mappet.set ve mappet.get

[← Veri saklama: state ve JSON](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gecici-bellek-2.md)

`mappet.set(anahtar, değer)` ve `mappet.get(anahtar)` bütün scriptlerin paylaştığı bellek içi bir tablodur. State'ten farkı: diske yazılmaz, sunucu kapanınca silinir, ve değer olarak herhangi bir nesne konabilir.

```javascript
function load(name)
{
    var raw = mappet.get("g48.s." + name);

    if (raw === null || raw === undefined) return null;

    try { return JSON.parse(String(raw)); }
    catch (e) { return null; }
}

function save(name, s)
{
    mappet.set("g48.s." + name, JSON.stringify(s));
}
```

Ne için uygun:

- Oyun oturumu: `2048.js` ve `Tetris.js` tahtayı her hamlede buraya yazar. Sunucu kapanırsa oyun sıfırlanır ama rekor state'te kalır.
- Menü adımları arasında seçim taşıma: `amasyalielleme.js` seçilen oyuncunun adını `mappet.set(onek + p.getName(), ad)` ile tutar.
- Scriptler arası bayrak: `birak.js` sohbet komutuyla `mappet.set("koruma_aktif", false)` yazar; NPC'lerin tick scripti bu bayrağı okur.
- Döngü nabzı: bkz. [nabız kontrolü](../zamanlama/nabiz-kontrolu.md).

Ne için uygun değil: kalıcı olması gereken her şey (para, yetki, rekor, ayar). Bunlar [state](state-temelleri.md)'e gider.

Notlar:

- Anahtarı oyuncu adıyla bitir (`"g48.s." + name`). Tablo ortaktır; adsız anahtar bütün oyuncular için tek değer demektir.
- Nesneyi doğrudan koymak yerine JSON dizgisi koymak, okuyan tarafın elindeki kopyayı değiştirince kaydın da değişmesi sürprizini önler.
- Üst seviye `var` değişkeni de bellek içidir ama yalnızca o scriptin içinden görünür ve ayar dosyasındaki Unique ayarına bağlıdır. `mappet.set` her koşulda ve her scriptten çalışır, bkz. [ayar dosyası](../temeller/ayar-dosyasi.md).
