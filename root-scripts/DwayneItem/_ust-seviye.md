# DwayneItem.js — üst seviye kod

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  ENVANTER SEÇ + NPC GETİR (v1)
// ----------------------------------------------------------------------------
//  1. ÇALIŞTIRMA: Bir oyuncuya bak ve scripti çalıştır. O oyuncunun ENVANTERİ bir
//     paneli içinde açılır, üstte "Bir Eşya Seç" yazar. İstediğin eşyanın slotuna
//     tıkla: eşya kaydedilir ve panel OTOMATİK kapanır.
//  2. ÇALIŞTIRMA: Scripti tekrar çalıştırınca önüne bir NPC ("npcpolat") gelir.
//     NPC, envanterine baktığın oyuncunun GÖRÜNÜMÜNDE (morph/skin) olur ve
//     seçtiğin eşya otomatik olarak ELİNDE durur.
//  3. ÇALIŞTIRMA: Seçim temizlendiği için yine envanter paneli açılır (döngü başa döner).
//
//  İPUÇLARI:
//   * Seçimden vazgeçmek için SHIFT basılıyken scripti çalıştır (kayıtlı seçim silinir).
//   * Panel açıkken "İptal" butonuna basarak da kapatabilirsin (seçim yapılmaz).
//   * NPC'nin hazır olması için Mappet NPC panelinde NPC_ID ile aynı isimde bir NPC
//     önceden eklenmiş olmalı (senin "npcpolat").
// ============================================================================
var NPC_ID          = "npcpolat2";   // Mappet NPC panelindeki NPC ID
var TARAMA_MESAFE   = 15;           // bakılan oyuncuyu en fazla kaç blok uzaktan seçebilirsin
var NPC_MESAFE      = 2.5;          // NPC senin kaç blok önünde doğsun
var NPC_ISMI_GOSTER = true;         // true: NPC'nin ismi, görünümünü aldığı oyuncunun ismi olur
// Oyuncunun morph'u yoksa (vanilla görünüm) kullanılacak yedek model ve skin
var YEDEK_MODEL     = "blockbuster.steve";
```
