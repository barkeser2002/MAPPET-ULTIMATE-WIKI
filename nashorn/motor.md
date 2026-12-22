# Script motoru: Nashorn'a giriş

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 1/5 · [sonraki](motor-2.md)

Mappet'teki scriptler JavaScript olarak Java'nın kendi Nashorn motorunda çalışır. Harita yapımcısı script yazar ve tetikleyicilerden çağırır; sunucu sahibi komutla çalıştırır ya da hata kayıtlarına bakar. Bu bölüm motorun nasıl kurulduğunu, scriptin hangi bağlamda yaşadığını ve hata durumunda ne olduğunu anlatır. Metot listesi için [Script yenilikleri](../yenilikler/script/index.md) ve [Mappet API sınıfları](../wiki.md#mappet-api-sınıfları) sayfalarına bakın.

## Scriptler nerede saklanır

- Tüm scriptler dünya klasörü içindeki `scripts` klasöründe tutulur (`Mappet.java:689`: `new File(mappetWorldFolder, "scripts")`).
- Bir script kaydedildiğinde kodu `<id>.js` dosyasına yazılır. Kodun kendisi NBT'ye yazılmaz (`ScriptManager.save`, kod dosyaya gider).
- Uzantısız bir id (`ana`) otomatik olarak `ana.js` olur. Noktalı bir id (`ana.js`, `yardimci.txt`) kendi uzantısını taşır.
- Uzantı motoru seçer. `js` ve bilinmeyen uzantılar Nashorn'a gider. `.kts` (Kotlin) ve `.py` (Jython) motorları güvenlik nedeniyle kapalıdır; bu uzantılı dosya çalışmaz (`ScriptUtils.getEngineByExtension`).
- Yani pratikte tek desteklenen dil JavaScript'tir.

## Script biçimi: `main(c)` ve diğer fonksiyonlar

Bir script, adı verilen fonksiyonlardan oluşan bir dosyadır:

```js
function main(c)
{
    c.getPlayer().send("Merhaba!");
}

function kapiAc(c)
{
    // başka bir tetikleyici bu fonksiyonu adıyla çağırabilir
}
```

- Fonksiyon adı verilmezse `main` çalışır (`Script.execute`: boş ad `main` yapılır).
- Fonksiyona verilen tek parametre `c` (`ScriptEvent`) nesnesidir. Kendi argümanları yoktur; veri `c` üzerinden gelir.
- Fonksiyonların dışındaki kod, motor kurulurken bir kez çalışır: **Benzersiz** scriptte ilk başlatmada, ötekilerde her çağrıda.
