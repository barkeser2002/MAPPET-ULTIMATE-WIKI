# SSS: Dosya, yedek ve yapay zekâ

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](dosya-yedek-yapay-zeka-2.md)

## Scriptlerimi nasıl yedeklerim?

Dünya klasöründeki `mappet` klasörünü kopyala. İçinde yalnızca scriptler değil NPC, görev, diyalog ve HUD'lar da vardır. Sunucu tetikleyicileri `mappet/settings.json`, sunucu state'leri `mappet/states.json` dosyasındadır; tek başına `scripts` klasörünü almak ikisini de dışarıda bırakır. Oyuncu state'leri ve [özel alanlar](../ozel-alan/index.md) (1.3.38 ve üstü) burada değildir, onlar için dünya klasörünün tamamını yedekle.

Kopyayı oyun ya da sunucu kapalıyken al. Açıkken alınan kopyada son değişiklikler eksik kalabilir.

## Scripti başka dünyaya nasıl taşırım?

1. `mappet/scripts/` içinden `ad.js` ve `ad.js.json` dosyalarını al, öteki dünyanın aynı klasörüne koy.
2. Kütüphane kullanıyorsa kütüphane scriptlerini de götür. Adlar `ad.js.json` içindeki `Libraries` listesindedir.
3. Tetikleyicileri yeni dünyada kur; onlar script dosyasının içinde değildir.
4. Scriptin beklediği NPC, HUD, olay ve state'lerin yeni dünyada olup olmadığına bak.
5. `/mp script exec @s ad` ile dene.

Sunucu klasörüne erişimin yoksa: [.js dosyasından yükle](../rehberler/temeller/js-dosyasi.md) (1.3.38 ve üstü).

Scriptli eşyalar kendi NBT'sinde yalnızca script adını taşır; script yoksa eşya sessiz kalır.

## Scriptin adını değiştirdim, eşyalar çalışmıyor

Yeniden adlandırmak dosyayı taşır ama adı kullanan yerleri düzeltmez. Elle bakılacaklar: sunucu tetikleyicileri, scriptli eşyalar, komut blokları, NPC'ler, başka scriptlerdeki `executeScript`, `scheduleScript` ve `createUI` adları, scriptin kendi içinde yazılı adı ([kod okuma K8](../calismalar/kod-okuma/bas-egdirme.md)). Yayındaki bir scriptin adını değiştirmek yerine içini değiştirmek daha ucuzdur.
