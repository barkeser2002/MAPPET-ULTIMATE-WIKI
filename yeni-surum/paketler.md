# Yeni sürüm: Paket dışa/içe aktarma ve script bütünlüğü

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Paketleri yalnızca sunucu konsolundan dışa ve içe aktarabilirsin. İçeri alınan script'ler onaysız kalır.

```text
/mp pack export <ad> [türler...]    # <dünya>/mappet-packs/<ad>.zip oluşturur
/mp pack import <ad> [overwrite]    # zip'i içeri alır; script'ler onaysız kalır
/mp security approve <script|all>   # onaysız script'i onaylar
/mp script dts                      # config/mappet/mappet.d.ts yazar (editör tamamlaması için)
```

- Tür yazmazsan bütün içerik türleri pakete girer.
- `overwrite` yazmazsan dünyada zaten olan dosyalar atlanır.
- İçe aktarma bitince konsol, her script için onay komutunu yazar. Script bütünlüğü (`ScriptIntegrity`) varsayılan `log` kipindeyken onaysız script yine çalışır, yalnızca uyarı yazılır; `enforce` kipinde onaylanana kadar çalışmaz.

## Deneme adımları

1. Bir paketi dışa aktar (`/mp pack export deneme`). Dosyanın `mappet-packs` klasöründe olduğunu gör.
2. Bir script içeren paketi başka bir dünyada içe aktar. Script'lerin onaysız olarak bildirildiğini kontrol et; `enforce` kipinde onaylamadan çalışmamalı.
3. `mappet.d.ts` dosyasını bir kod editörüne ekle ve `mappet.` yazınca tamamlamanın çıktığını gör.
