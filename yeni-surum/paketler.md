# Yeni sürüm: Paket dışa/içe aktarma ve script bütünlüğü

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Paketleri yalnızca sunucu konsolundan dışa ve içe aktarabilirsin. İçeri alınan scriptler onaysız kalır.

```text
/mp pack export <ad> [türler...]    # <dünya>/mappet-packs/<ad>.zip oluşturur
/mp pack import <ad> [overwrite]    # zip'i içeri alır; scriptler onaysız kalır
/mp security approve <script|all>   # onaysız scripti onaylar
/mp script dts                      # config/mappet/mappet.d.ts yazar (editör tamamlaması için)
```

- Tür yazmazsan bütün içerik türleri pakete girer. 1.3.38 ve üstünde [kilitli scriptler](../yenilikler/paket-guvenlik/script-kilidi.md) pakete girmez; komut kaç tanesinin dışarıda kaldığını yazar.
- `overwrite` yazmazsan dünyada zaten olan dosyalar atlanır.
- İçe aktarma bitince konsol, her script için onay komutunu yazar. Script bütünlüğü (`ScriptIntegrity`) varsayılan `log` kipindeyken onaysız script yine çalışır, yalnızca uyarı yazılır; `enforce` kipinde onaylanana kadar çalışmaz.

## Deneme adımları

1. Bir paketi dışa aktar (`/mp pack export deneme`). Dosyanın `mappet-packs` klasöründe olduğunu gör.
2. Bir script içeren paketi başka bir dünyada içe aktar. Scriptlerin onaysız olarak bildirildiğini kontrol et; `enforce` kipinde onaylamadan çalışmamalı.
3. `mappet.d.ts` dosyasını bir kod editörüne ekle ve `mappet.` yazınca tamamlamanın çıktığını gör.
