# SSS: Performans ve takılma

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](performans-3.md)

- Kalabalık yalnızca görüntü içinse duran NPC ya da süreli morph kullan ([hologram](../rehberler/morph/hologram.md)).
- Yol bulma mesafesini düşür (`npc.setPathDistance`), gezinmeyi kapat (`npc.setWander(false)`).
- Her NPC'ye ömür ver ve çıkışta sil. Unutulan NPC'ler birikir ([birikiyor](esya-ve-npc-sorunlari.md)).
- Ondan ona çoğaltarak dene ve her adımda `/forge tps` değerine bak.

## Menü açıkken takılıyor

Menüyü her tick baştan kurup açıyorsundur. Yalnızca değişen yazıyı güncelle ve 10 tick'te bir gönder ([canlı güncelleme](../rehberler/arayuz/canli-guncelleme.md)). Arama kutusu olan menüde `updateDelay(150)` kullan; yoksa her harfte sunucuya gidilir.

## Sunucu açık kaldıkça ağırlaşıyor

Bir şey birikiyordur. Sırayla bak: durmayan döngüler (her girişte bir tane daha başlatılıyor mu?), silinmeyen NPC ve varlıklar, `mappet.set` ile konup hiç silinmeyen oyuncu kayıtları, sınırı olmayan listeler. Yeniden başlatınca düzelip saatler sonra dönüyorsa döngü ya da bellektir; yeniden başlatınca da sürüyorsa dünyadaki varlıklar ya da kayıttır.
