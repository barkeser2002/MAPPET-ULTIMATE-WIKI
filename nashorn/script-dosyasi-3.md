# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 3/6 · [önceki](script-dosyasi-2.md) · [sonraki](script-dosyasi-4.md)

Her kütüphane, dosyası okunup kodun başına eklenir. Aynı kütüphane iki kez eklenmez, scriptin kendi id'si de atlanır. Bir kütüphane dosyası okunamazsa konsola `Script library <id>.js failed to load...` yazılır ve birleştirme devam eder.

Hata satırı doğru yere gösterilir. Hata birleşik kodun bir satırında çıkarsa, satır numarası ait olduğu kütüphanenin ya da scriptin satırına çevrilir. Panelde hata, kütüphanedeyse "başka script" bildirimiyle gösterilir.

## Kütüphane ile `require()` farkı

| | Kütüphane | `require('ad')` |
|---|---|---|
| Ne ekler | Dosyanın tamamını, script başına, sırayla | Yalnız `module.exports` ile dışa verilen kısmı |
| Nasıl seçilir | Panelde (`libraries` listesi) ya da genel kütüphane olarak | Kodda metin sabitiyle: `require('lib/util')` |
| Kapsam | Ortak global alan; kütüphanedeki her tanım scriptte görünür | Modül kendi kapsamında çalışır, yalnız dönen değer scripte gelir |
| Önbellek | Yok, her başlatmada birleştirilir | Modül bir kez çalıştırılır, sonra önbellekten döner |
| Açıklama | Eski ve basit yöntem | `scripts.allow_require` açıksa (varsayılan açık) ayrı bir ön işlemle çalışır |

`require()` yalnız `.js` scriptleri modül olarak alır. Ad, script klasörünün kökündeki id'dir: `lib/util`, `lib/util.js` ve `./lib/util.js` aynı modüldür. Ad çalışma anında oluşturulursa (değişken, birleştirme) "bulunamadı" hatası verir. Script başına en fazla 64 modül kullanılabilir. Değişen modüller için `/mp script reload` gerekir.

## Satır içi script ile dosya script farkı

Tetikleyici bloğunun (`ScriptTriggerBlock`) iki biçimi vardır:
