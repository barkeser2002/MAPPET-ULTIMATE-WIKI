# SSS: Nasıl yaparım

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/6 · [önceki](nasil-yaparim.md) · [sonraki](nasil-yaparim-3.md)

## Mesaj, ses, görüntü

- **Sohbete nasıl yazarım?** Bir kişiye `p.send("...")`, herkese `c.send("...")`. [mesaj gönderme](../rehberler/temeller/mesaj-gonderme.md)
- **Yazıyı nasıl renklendiririm?** Başına kod koy: `"§aYeşil §lkalın"`. [renk kodları](../kopya-kagidi/renk-kodlari.md)
- **Ekranın ortasına nasıl yazarım?** `p.sendTitle("§6Başla");` ve altına `p.sendSubtitle("...");`
- **Can çubuğunun üstüne nasıl yazarım?** `p.sendActionBar("...");`
- **Ses nasıl çalarım?** `p.playStaticSound("minecraft:entity.player.levelup", 1, 1);` [ses çalma](../rehberler/efektler/ses-calma.md)
- **Parçacık nasıl çıkarırım?** `dunya.spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 20, 0.3, 0.3, 0.3, 0);` [parçacık temelleri](../rehberler/efektler/parcacik-temelleri.md)
- **Blok kırmadan nasıl patlatırım?** `dunya.explode(x, y, z, 4, false, false);` [patlama](../rehberler/efektler/patlama-ve-yildirim.md)
- **İksir etkisi nasıl veririm?** `p.applyPotion(mappet.getPotion("speed"), 200, 1, true);` 200 tick 10 saniyedir. [iksir etkileri](../rehberler/efektler/iksir-etkileri.md)
