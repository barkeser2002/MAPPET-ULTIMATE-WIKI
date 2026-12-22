# amasyalisakinelleme.js — analiz

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Hedefin konumu ve bakışı kilitlenir. Tetikleyicilere bağlanan ek fonksiyonlar, donuk oyuncunun yaptığı eşya kullanma, blok kırma ve saldırı olaylarını iptal eder.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [yeBoot()](yeBoot.md): oyuncu girişi ve sunucu başlangıcı tetikleyicisi.
- [onAction()](onAction.md): eşya, tuş, blok ve etkileşim tetikleyicileri.
- [onAttack()](onAttack.md): hasar ya da saldırı tetikleyicisi.
- [yeReset()](yeReset.md): herkesi çözer ve güçleri kapatır.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `CFG.RANGE` (`40`): Varsayılan bakış menzili (en fazla 50)
- `CFG.AIM_ASSIST` (`true`): Bakış çizgisine yakın canlıyı da yakala
- `CFG.AIM_RADIUS` (`0.9`): Nişan yardımı yarıçapı (blok)
- `CFG.MAX_TARGETS` (`30`): Aynı anda en fazla hedef
- `CFG.TICK_INTERVAL` (`1`): Döngü sıklığı (tick)
- `CFG.ENFORCE_MS` (`250`): Kilit/efekt tazeleme aralığı (ms)
- `CFG.AFFECT_NPCS` (`true`): Mappet NPC'leri
- `CFG.AFFECT_MOBS` (`true`): Vanilla / mod mobları
- `CFG.OWNERS_IMMUNE` (`true`): Gücü açık oyuncular birbirini donduramaz
- `CFG.EXEMPT_PLAYERS` (`[]`): Asla dondurulmayacaklar, örn: ["Admin1"]
- `CFG.ALLOWED_PLAYERS` (`[]`): Boş = herkes kullanabilir; doluysa sadece bunlar
- `CFG.LOCK_LOOK` (`true`): Hedefin kamerasını kilitle
- `CFG.LOCK_GAMEMODE` (`true`): Oyuncuyu Macera moduna al, bırakınca geri ver
- `CFG.CLOSE_UI` (`true`): Donuk oyuncunun açık GUI'sini kapat

## Dikkat
- Dosya başlığı script adı olarak `sari_gozler` önerir; kod bu adı kullanmaz, yalnızca başka scriptten `yeReset` çağırırken kendi verdiğiniz adı yazın.
