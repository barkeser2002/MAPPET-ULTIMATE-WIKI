# SSS: Eşya, hasar ve NPC sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](esya-ve-npc-sorunlari.md) · [sonraki](esya-ve-npc-sorunlari-3.md)

## Oyuncu yerinde kilitli kaldı

`lockPosition` kilidi oyuncu çıkıp girse de sürer; kilidi açacak zamanlanmış çağrı ise eski oyuncu nesnesine işler. Kilidi açarken oyuncuyu adıyla yeniden bul ve girişte de bitiş zamanını denetle ([hata avı H9](../calismalar/hata-avi/bayat-oyuncu.md), [çalışma O2](../calismalar/orta/sureli-dondurma.md)). Acil çözüm: `/mp script eval c.getSubject().unlockPosition()`.

## Hasar scripti iki kez çalışıyor ya da kendini tetikliyor

Hasar tetikleyicisine bağlı script içinde hasar verirsen o hasar da tetikleyiciyi çalıştırır. Kendi verdiğin hasarı işaretle (`mappet.set` ile kısa ömürlü bayrak) ve işaret varken çık ([hasarı yakalama](../rehberler/hasar/hasari-yakalama.md)).

## Ölünce state ya da etki sıfırlanıyor

İksir etkileri ölünce silinir; state silinmez. Açık kalması gereken etkiyi `player_respawn` tetikleyicisinde yeniden ver ([ölüm ve doğma](../rehberler/hasar/olum-ve-dogma.md)).

## NPC bulunamıyor

- `c.getNPC()` yalnızca subject ya da object bir Mappet NPC'siyse dolu gelir.
- Çağırdığın NPC'yi sonra bulmak için kimliğini (`getUniqueId()`) state'e yaz ve `c.getServer().getEntity(kimlik)` ile ara. NPC'nin bulunduğu bölge yüklü değilse bulunamaz.
- `spawnNpc` içindeki ad, Mappet panelindeki NPC adıyla aynı olmalıdır ([NPC çağırma](../rehberler/npc/npc-cagirma.md)).

## Çağırdığım NPC'ler birikiyor

Her çağrı yeni NPC yaratır. Çağırmadan önce eskisinin yaşayıp yaşamadığına bak, ömür ver ve sahibi çıkınca kaldır ([çalışma İ5](../calismalar/ileri/npc-nobetci.md), [ordu yönetimi](../rehberler/npc/ordu-yonetimi.md)).
