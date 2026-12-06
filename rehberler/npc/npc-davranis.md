# Rehber: NPC davranışını ayarlama

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](npc-davranis-2.md)

NPC'nin panodaki ayarlarının çoğu scriptten de değiştirilir. En çok kullanılanlar:

```javascript
npc.setAIEnabled(true);          // yapay zekâyı aç ya da kapat
npc.setWander(false);            // boşta dolaşmasın
npc.setLookAtPlayer(false);      // oyunculara dönüp bakmasın
npc.setLookAround(false);        // etrafa bakınmasın
npc.canPickUpLoot(false);        // yerden eşya toplamasın
npc.setNpcSpeed(1.2);            // yürüme hızı
npc.setDamage(8);                // vuruş hasarı
npc.setPathDistance(32);         // hedefi ne kadar uzaktan izlesin
npc.setKillable(true);           // öldürülebilir
npc.setInvincible(false);        // hasar alır
```

Saldırı ve takip:

```javascript
npc.setTarget(dusman);           // bu varlığa saldır
npc.setTarget(null);             // saldırıyı bırak
npc.follow("OyuncuAdi");         // bu oyuncuyu takip et ("@r" rastgele oyuncu)
npc.follow("");                  // takibi bırak
```

Devriye: NPC verilen noktalar arasında yürür.

```javascript
npc.clearEntityPatrols();
npc.addEntityPatrol(100, 64, 200, 1.0, true, "");
npc.addEntityPatrol(110, 64, 200, 1.0, true, "");
npc.addEntityPatrol(110, 64, 210, 1.0, true, "");
```

Değerler: konum, hız, noktalar bitince başa dönsün mü, noktaya varınca çalışacak komut (boş bırakılabilir).

Durum değiştirme: şablonda birden çok durum tanımlıysa (sakin, öfkeli) script aralarında geçiş yapar. Durum, NPC'nin bütün ayar takımıdır: morph, hız, hasar, hizip.

```javascript
npc.setNpcState("ofkeli");
```

Belirli bir noktaya yürütme: API'de doğrudan "şuraya yürü" yoktur. [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md) oyunun yol bulucusuna erişir:
