# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](ses-calma-2.md)

Mappet'in kendi ses motoruyla script'ten ses dosyası çalar. Harita yapımcısı, olay (event) ve tetikleyici scriptlerinde kullanır: karşılama sesi, ortam sesi, NPC konuşması, arka plan müziği. Ses sunucuda OGG'ye çevrilip oyunculara gönderilir; ses sistemi için ayrı bir ses sohbeti (voice chat) modu gerekmez.

## Nasıl kullanılır

- Üç ayrı çağrı yeri vardır, her biri farklı bir **mod** üretir:

| Çağrı | Nesne | Mod | Ses nereden gelir |
|---|---|---|---|
| `c.getWorld().playAudio(...)` | `IScriptWorld` | `LOCATIONAL` | Dünyada sabit bir nokta, mesafeyle azalarak |
| `c.getSubject().playAudio(...)` (varlık) | `IScriptEntity` (NPC, mob vb.) | `ENTITY` | Varlıktan, varlık hareket ettikçe takip eder |
| `player.playStaticAudio(...)` | `IScriptPlayer` | `STATIC` | Yalnız o oyuncunun kulağında, mesafe yok |
