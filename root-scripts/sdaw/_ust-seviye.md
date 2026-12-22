# sdaw.js — üst seviye kod

[← sdaw.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
/**
 * ================================================================
 *  SKILL MENÜSÜ (Yetenek Kumanda Merkezi)
 * ================================================================
 *  - Dinamik yetenek listesi (CFG.SKILLS içine ekle/çıkar, menü
 *    otomatik güncellenir)
 *  - Mana/enerji sistemi (zamanla otomatik yenilenir)
 *  - Cooldown YOK, sınırsız kullanım (yalnızca mana yeter mi diye
 *    bakılır)
 *  - Bir yeteneğe tıklanınca ayrı bir Mappet script'i (subscript)
 *    çağrılır: IScriptEntity.executeScript(scriptName, function)
 *
 *  KURULUM:
 *  1) Bu dosyayı mappet/scripts/ klasörüne "skill_menu.js" olarak
 *     kaydet (veya CFG.SELF_SCRIPT değerini kendi dosya adınla
 *     güncelle).
 *  2) CFG.SKILLS listesindeki her yetenek için ayrı bir script
 *     dosyası oluştur (örn: skill_fireball.js) ve içine
 *     function main(c) { ... } yaz. c.getSubject() yeteneği
 *     kullanan oyuncudur.
 *  3) Menüyü bir NPC diyaloğundan / komuttan / itemden bu script'in
 *     main fonksiyonunu çağırarak aç.
 * ================================================================
 */
var CFG = {
    SELF_SCRIPT: "skill_menu",
    STORAGE_MANA_PREFIX: "skillMenu.mana.",
    STORAGE_SELECTED_PREFIX: "skillMenu.selected.",
    DEFAULT_MAX_MANA: 100,
    MANA_REGEN_AMOUNT: 2,
    MANA_REGEN_INTERVAL_MS: 1000,
    LIST_X: 0.28,
    DETAIL_X: 0.73,
    LIST_W: 220,
    LIST_H: 250,
    ROW_H: 22,
    DETAIL_W: 230,
    COLOR_TITLE: 0xFFFFC94D,
    COLOR_SUBTITLE: 0xFF9FB4C7,
    COLOR_TEXT: 0xFFE0E0E0,
    COLOR_SELECTED: 0xFF63E6BE,
    COLOR_ERROR: 0xFFFF6B6B,
    COLOR_MANA: 0xFF4DABF7,
    MANA_BAR_LENGTH: 20,
    MANA_BAR_FILLED_CHAR: "❙",
```
