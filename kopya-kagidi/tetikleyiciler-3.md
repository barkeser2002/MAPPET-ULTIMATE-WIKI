# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/5 · [önceki](tetikleyiciler-2.md) · [sonraki](tetikleyiciler-4.md)

- `player_item_toss` iptal edilince eşya envantere dönmez, yok olur. Atmayı engellemek istiyorsan iptal ettikten sonra `p.giveItem(c.getValue("entityItem").getItem())` ile geri ver.
- `block_click`, `player_open_container` ve `player_close_container` Mappet 1.3.38'den itibaren sunucuda da çalışacak biçimde yazıldı. Eski sürümlerde yalnızca oyunun içinde açılan dünyada (tek oyunculu, LAN) çalışır; orada `block_interact` ve `block_break` kullan.
- Bu üçü gerçek oyunda denendi, ama ayrı çalışan sunucuda henüz denenmedi. `inventory` üretim masası gibi kaplarda gelmeyebilir. Oyuncu kendi envanterini kapatınca da `player_close_container` gelir.
- Panel `block_click` için "yalnızca hayatta kalma" der; koda göre yaratıcı kipte de gelir (oyunda denenmedi).

## Varlık

| Tetikleyici | Subject ve object | Değerler | İptal |
| --- | --- | --- | --- |
| `entity_attacked` | vurulan, vuran | `damage`, `damageType` | evet |
| `entity_damaged` | hasar alan, saldıran | `damage`, `damageType`, `attacker` | evet |
| `entity_death` | ölen, öldüren | `damageType`, varsa `killer` | evet |
| `living_knockback` | itilen, iten | `strength`, `ratioX`, `ratioZ`, `attacker` | evet |
| `projectile_impact` | mermi, çarptığı varlık | `pos`, `entity`, `projectile`, `thrower` | evet |
| `living_equipment_change` | kuşanan varlık | `item`, `previous`, `slot` | hayır |
