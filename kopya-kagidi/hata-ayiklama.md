# Kopya kâğıdı: Hata ayıklama

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](hata-ayiklama-2.md)

Sıra her zaman aynıdır: hatayı **gör**, yerini **daralt**, değeri **yazdır**, tek şeyi **değiştir**. Belirtiden arama: [sık sorulanlar](../sss/index.md).

## Çalıştırma yolları

| Yol | Ne zaman |
| --- | --- |
| `/mp script exec @s ad` | Scriptin tamamı. Hata sohbete satır numarasıyla yazılır. |
| `/mp script exec @s ad odulVer` | Yalnızca bir fonksiyon; ona da `c` verilir. |
| `/mp script exec @s ad main {x:10,tur:"altin"}` | Dışarıdan değer verme; `c.getValue("tur")` ile okunur. |
| `/mp script eval c.getSubject().send("a")` | Tek satır deneme, script açmadan. |
| Paneldeki oynat düğmesi | Kaydeder ve `main` fonksiyonunu çalıştırır. |
| Paneldeki REPL | Satır satır deneme. `c`, `s` (sen) ve `mappet` hazırdır, değişkenler kalır. |

Yeni bir çağrıyı scripte yazmadan önce REPL'de dene: `s.getMainItem().getItem().getId()`.

## Nereye yazdırmalı

| Çağrı | Kim görür |
| --- | --- |
| `p.send("...")` | Yalnızca o oyuncu |
| `c.send("...")` | Bütün oyuncular; özne yokken de çalışır |
| `p.sendActionBar("...")` | Sürekli değişen değer: döngüde sohbeti doldurmaz |
| `mappet.getLogger().info("...")` | Mappet günlüğü; tetikleyicide ve kimse çevrimiçi değilken |

Günlük dosyaları dünya klasöründe `mappet/logs/` altındadır. Satırın başına scriptin adını yaz.
