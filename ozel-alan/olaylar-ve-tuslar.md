# Özel alan: Olaylar, tuşlar ve zamanlayıcı

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/5 · [sonraki](olaylar-ve-tuslar-2.md)

Özel scripti neyin başlattığı ve bunların nereden ayarlandığı.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

| Başlatan | Nereden |
| --- | --- |
| Çalıştır düğmesi | Script editörü; `main` çalışır |
| Komut | `/alan calistir ad` ya da `/alan calistir ad fonksiyon` |
| Tuş | **Script ayarları** penceresi ya da **Tuşlar** bölümü |
| Zamanlayıcı | **Script ayarları** penceresi |
| Olay | **Script ayarları** penceresi, 28 olay |
| Eşya, blok, NPC, bölge, sunucu ayarı | **Kişisel script** adımı, bkz. [eşyaya koyma](esyaya-koyma.md) |
| Arayüz düğmesi | [Arayüz editörü](arayuz-editoru.md) |
| Başka bir script | `c.getSubject().executeScript('ad', 'fonksiyon')`, bkz. [koddan başlatma](olaylar-ve-tuslar-5.md) |
| Kodun kendisi | `c.scheduleScript('fonksiyon', 20)`; süre tick cinsindendir, 20 tick bir saniyedir |

## Script ayarları penceresi

Scripti aç, dişli simgesine bas. Pencere kapanınca ayarlar kaydedilir.

| Ayar | Ne yapar |
| --- | --- |
| **Olayları, tuşu ve zamanlayıcısı açık** | Üçünü birden açar ya da kapatır; açık gelir. Kapalıyken script elle yine çalışır |
| **Başkaları için de çalışır (eşya, blok, NPC, server)** | Açık gelir, bkz. [eşyaya koyma](esyaya-koyma.md) |
| **Tuşla** | Tuş ve çağrılacak fonksiyon |
| **Zamanlayıcı: her ... saniyede bir (0: kapalı)** | Saniye ve çağrılacak fonksiyon |
| **Olaylar: server settings'teki tetikleyiciler, benim için** | 28 olayın her biri için bir anahtar ve bir fonksiyon |

**Fonksiyon** kutusu boşsa `main` çalışır.
