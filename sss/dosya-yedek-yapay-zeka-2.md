# SSS: Dosya, yedek ve yapay zekâ

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/4 · [önceki](dosya-yedek-yapay-zeka.md) · [sonraki](dosya-yedek-yapay-zeka-3.md)

Ad seçerken yalnızca İngilizce harf, rakam ve alt çizgi kullan. Boşluk komutta adı ikiye böler, Türkçe harf başka bir bilgisayarda bozulabilir.

## Eski sürüme nasıl dönerim?

Mappet 1.3.38 ve üstünde script panelindeki **Sürüm geçmişi...** simgesini kullan: [sürüm geçmişi](../rehberler/temeller/surum-gecmisi.md). Eski sürümlerde geçmiş yoktur, kendin tut:

- En basit yol: büyük bir değişiklikten önce scripti panelde kopyala, sonuna tarih yaz (`market_2212`). Kopyaları tetikleyiciye bağlama.
- Daha iyisi: `mappet/scripts/` klasörünü Git ile izle. Her çalışan halde bir kayıt al, not yaz ("indirim eklendi"). Hangi satırın ne zaman değiştiğini görürsün.
- Depoyu herkese açık yapacaksan önce oyuncu adlarını, şifreleri ve gizli koordinatları ara ve çıkar. Silinen satır eski kayıtlarda durmaya devam eder.

## Yanlışlıkla sildim, geri gelir mi?

Oyundaki silme işlemini geri alan bir düğmeye güvenme. Dosyanın yedeği yoksa sunucu bilgisayarının kendi yedeklerine bak. Dosya duruyor ama panelde görünmüyorsa uzantısını ve klasörünü denetle: `mappet/scripts/` altında, `.js` ile bitmeli. Yanında ayar dosyası da durmalı (`ad.js` için `ad.js.json`).

## Yapay zekâya script yazdırabilir miyim?

Evet, ama ona Mappet'i öğretmen gerekir. Mappet API'sini ezberden bilen asistan azdır; bilmeyen, Bukkit'e benzeyen ve burada olmayan çağrılar uydurur. Sohbetin başında şunu ver:

```
https://raw.githubusercontent.com/barkeser2002/MAPPET-ULTIMATE-WIKI/main/llms.txt
Bu sayfadaki kurallara göre Mappet scripti yaz. API özetinde olmayan yöntem kullanma.
```

Asistan bağlantı açamıyorsa `llms-full.txt` dosyasını indirip sohbete yükle.
