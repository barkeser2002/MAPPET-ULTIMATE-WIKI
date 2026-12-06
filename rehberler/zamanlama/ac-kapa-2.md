# Rehber: Aç/kapa döngüsü ve jeton

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ac-kapa.md)

- Sunucu yeniden başlarsa state `1` kalır ama döngü ölmüştür. Oyuncu tuşa basınca script "kapattım" der; ikinci basışta açılır. Bunu önlemek için `player_login` tetikleyicisinde bayrağı sıfırla ya da [nabız kontrolü](nabiz-kontrolu.md) kullan.

Sahne iptali ve kilit olarak state kullanımı [iptal jetonu](../../teknikler/iptal-jetonu.md) sayfasında daha ayrıntılı.

Kaynak scriptler: `denemeke.js`, `dashh.js`, `hologram2.js`, `gojo_skills.js`, `ZorlaBakis.js`, `BasEgdir.js`
