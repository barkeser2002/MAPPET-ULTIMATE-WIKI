# Örnek scriptleri kurma

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kurulum-2.md)

Bu bölümdeki bütün örnekler aynı yolla kurulur. Her örnek sayfasının başında tam dosyanın bağlantısı vardır; dosya kendi başına çalışır, başka script ya da mod dosyası istemez.

## 1. Dosyaları koy

- Tam dosyayı indir ve dünya klasöründeki `mappet/scripts/` içine koy: `alev-kilici.js`.
- Yanına aynı adla ayar dosyasını koy: `alev-kilici.js.json`. Hazırı [raw/ornekler/guc-efekt](../../raw/ornekler/guc-efekt/) klasöründedir. İçinde `Unique: 1b` olmalı; aç/kapa kayıtları ve sayaçlar buna dayanır. Ayrıntı: [ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md).
- Dosyayı UTF-8 olarak kaydet, yoksa `§` ve Türkçe harfler bozulur.

## 2. Tetikleyiciye bağla

- **Sağ tık:** eşyayı eline al, scriptli eşya düzenleyicisini aç. `InteractWithAir`, `InteractWithBlock` ve `InteractWithEntity` tetikleyicilerinin üçüne de aynı script bloğunu ekle; yoksa yere ya da birine bakarken çalışmaz. Nedeni: [sağ tıkın üç tetikleyicisi](../../rehberler/esya-tetikleyici/sag-tik.md).
- **Vuruş:** `AttackEntity` tetikleyicisi. Vurulan subject, vuran object olur.
- **Sunucu tetikleyicileri** (`entity_attacked`, `player_login`): Mappet panelinde Ayarlar altında, bkz. [tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md).
- `Function` alanı boşsa `main` çalışır.

**Sağ tıkın kör noktası:** hayatta kalma modunda 3 ile 5 blok arasındaki bir canlıya bakarken sağ tık hiç çalışmaz. Oyun o uzaklığı erişim dışı sayar, Mappet ise orada bir varlık gördüğü için havaya tıklamayı da çalıştırmaz. Bir adım yaklaş ya da uzaklaş.
