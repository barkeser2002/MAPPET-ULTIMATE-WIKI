# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](_analiz-2.md)

## Ne yapar
Oyuncuya zırh (Tech) ve büyü (Magic) adlı iki enerji havuzuyla çalışan bir güç seti verir: 11 yetenek, üç kademeli uçuş, sol üstte resimli bir HUD ve ikonlu bir ayar paneli. Aralık 2026 Mappet sürümü için yazıldı: tuşlar `CFG.tuslar` tablosundadır, mod açıkken tuş bypass'ı tuşların Minecraft işini kapatır, resimler sunucunun doku kütüphanesinden (`mp.tex:`) gelir. Her yetenek yine ayrı bir fonksiyondur; tuş yerine eşyaya, NPC'ye ya da komuta da bağlanabilir.

## Denenme durumu
Bu script oyun içinde henüz denenmedi. Yalnızca ES5 sözdizimi denetiminden (ESLint, 0 hata) ve Mappet API'sini taklit eden Node sınamalarından geçti. HUD resimlerinin ekrandaki yeri ve boyutu, tuş tetikleyicileri, NPC şablonu, sesler ve seri vuruş gibi oyuna bağlı kısımlar ilk kurulumda gözle denetlenmelidir.

## Kurulum
1. Dosyaları dünyanın `mappet` klasörüne koy: [doom.js](../../raw/doom.js) ve [doom.js.json](../../raw/doom.js.json) `scripts/` içine, [doom_hud.json](../../raw/doom_hud.json) ve [doom_hud_yazi.json](../../raw/doom_hud_yazi.json) `huds/` içine, `raw/doom-dokular/` içindeki resimler `textures/doom/` içine. Sonra konsolda `/mp textures refresh`. Yan dosyada `Unique: 1b` olmalıdır.
2. Tuşlar: Sunucu ayarları > "Tetikleyici kısayol tuşlarını düzenle..." listesine her tuş için bir kayıt ekle: Script bloğu, script `doom`, fonksiyon [tus()](tus.md). Q, Z ve X kayıtlarında "Aç/kapat modu" işaretli olmalı. Hazır liste: [doom_tuslar.json](../../raw/doom_tuslar.json) (sunucu kapalıyken `settings.json` içindeki `Hotkeys` alanına eklenir).
3. `player_login` ve `player_respawn` tetikleyicilerine [giris()](giris.md) fonksiyonunu bağla (önerilir). İstersen `entity_damaged` tetikleyicisine [hasar()](hasar.md).
