# IScriptEntity

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 9/10 · [önceki](index-8.md) · [sonraki](index-10.md)

## Yapay zekâ

- [`getTarget`](getTarget.md): Yaratığın ya da NPC'nin saldırı hedefini döndürür; yoksa `null`
- [`setTarget`](setTarget.md): Yaratığın ya da NPC'nin saldırı hedefini belirler
- [`isAIEnabled`](isAIEnabled.md): Yapay zekâ açık mı, söyler
- [`setAIEnabled`](setAIEnabled.md): Yapay zekâyı açar ya da kapatır; kapalıyken varlık yürümez ve saldırmaz
- [`observe`](observe.md): Yaratık ya da NPC'nin sürekli verilen varlığa bakmasını sağlar
- [`addEntityPatrol`](addEntityPatrol.md): Yaratığa devriye noktası ekler; her çağrı yeni bir nokta koyar
- [`clearEntityPatrols`](clearEntityPatrols.md): `addEntityPatrol` ile eklenen bütün devriye noktalarını siler
- [`setRotationsAI`](setRotationsAI.md): Yaratığın ya da NPC'nin yapay zekâsını verilen yöne baktırır; açı sürekli korunur
- [`clearRotationsAI`](clearRotationsAI.md): `setRotationsAI` ile verilen bakışı kaldırır
- [`executeRepeatingCommand`](executeRepeatingCommand.md): Yaratık ya da NPC adına, `frequency` tick'te bir komut çalıştırır
- [`removeRepeatingCommand`](removeRepeatingCommand.md): Tekrarlanan tek bir komutu durdurur
- [`clearAllRepeatingCommands`](clearAllRepeatingCommands.md): Varlığın tekrarlanan komutlarının hepsini siler; hepsi hemen durur

## Komut ve script

- [`executeCommand`](executeCommand.md): Komutu bu varlık çalıştırıyormuş gibi yürütür: `@s` ve `~ ~ ~` ona göre çözülür
- [`executeScript`](executeScript.md): Bu varlık özne olacak biçimde başka bir script çalıştırır
- [`shootBBGunProjectile`](shootBBGunProjectile.md): Varlığın baktığı yöne Blockbuster silah mermisi atar
