# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](_analiz-7.md) · [sonraki](_analiz-9.md)

## Otomatik tuşlar, sesler ve görünüm (Aralık 2026)

**Tuşlar kendiliğinden kurulur.** Yeni Mappet'teki `c.getServer().setHotkey(kod, script, fonksiyon, toggle)` ile script, tuş tetikleyicilerini sunucu ayarlarına kendisi ekler ([tusKur()](tusKur.md)). Her tuş kendi fonksiyonunu çağırır: `tus_main`, `tus_blink` ... Böylece hangi tuşun hangi yetenek olduğu sunucu ayarlarında durur; panelden başka tuşa taşınan kayıt da çalışır ve HUD harfi ona uyar ([etiketYenile()](etiketYenile.md)).

- İstenen tuş başka bir script'teyse ona dokunulmaz, `CFG.tusYedek`'teki ilk boş tuş alınır ve sohbete yazılır.
- [main()](main.md) ve [giris()](giris.md) en çok 10 saniyede bir eksik tuşu ekler ([otoTus()](otoTus.md)).
- `/mp script exec ~ doom kur` tuşları `CFG.tuslar`'a göre baştan dizer, `tusSil` hepsini siler.
- Eski Mappet'te `getHotkeys` yoktur: [kur()](kur.md) bunu söyler, elle kurulmuş `tus` kayıtları çalışmaya devam eder.

**Özel sesler.** [efekt()](efekt.md) `world/mappet/sounds/doom/<ad>.ogg` dosyasını `playAudio` ile çalar; çalamazsa `SES` tablosundaki Minecraft seslerine döner. Kalkan, telekinezi, ışın ve uçuşta oyuncuyu izleyen döngü sesi vardır ([dongu()](dongu.md), [donguDur()](donguDur.md)). Sesler Aralık 2026'da ElevenLabs ile üretilen efektlerle değiştirildi (adlar aynı).

**Doom görünümü.** [morphGiy()](morphGiy.md) mod açılınca oyuncunun morph'unu state'e yazar ve `DOOM_MORPH`'u (Blockbuster) giydirir; [morphCikar()](morphCikar.md) kapanınca eskisini geri koyar.
