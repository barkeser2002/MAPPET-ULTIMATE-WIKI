# Çalışma İ5: Nöbetçi NPC

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](npc-nobetci-4.md)

## Kendini sına

1. Doğma noktası duvarın içine düşebilir. [NPC çağırma](../../rehberler/npc/npc-cagirma.md) tarifindeki `zemin` fonksiyonunu ekle; yer yoksa çağırma.
2. Sunucu yeniden başlarsa döngü ölür ama NPC dünyada kalır. `player_login` tetikleyicisine bağlanan bir `giris` fonksiyonu yaz: kayıtlı nöbetçi varsa kaldırsın.
3. Sahibi bir canlıya vurduğunda da nöbetçi o canlıya saldırsın. Hangi değerler yer değiştirir? Bkz. [vuruş tetikleyicisi](../../rehberler/esya-tetikleyici/vurus.md).
4. Tek nöbetçiyi dört kişilik ekibe çevir: [muhafız ekibi projesi](../projeler/muhafiz-ekibi.md).

Kaynak scriptler: `knullarmy.js`, `birak.js`, [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md)
