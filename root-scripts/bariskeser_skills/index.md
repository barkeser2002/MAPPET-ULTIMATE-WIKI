# bariskeser_skills.js

[← Master](../../wiki.md) · Ham kod: [bariskeser_skills.js](../../raw/bariskeser_skills.js)

[Hector_Tudors](../../scripts/Hector_Tudors/index.md) setinin yeni sürümü: 100 yetenek, hasar ve bekleme süreleri aynı. Eklenenler: renkli toz ve şok halkası, büyük yeteneklerde çevredekilerin gökyüzünü ve sisini değiştirme, dondurmada bakışı da kilitleme, `stop` fonksiyonu.

**Çalıştırma:** Eşyanın sağ tıkına `main` bağlanır: eğilip sağ tık menü, düz sağ tık seçili yetenek. Durdurmak için: `/mp script exec @p bariskeser_skills stop`.

**Ayarlar:**

- `SKILLS`: yetenek tablosu; `cd` bekleme süresi (ms)

**Dikkat:**

- Yetki denetimi yok; yakındaki oyuncular da hedef olur.
- `stop` kalkanı, dönen halkaları ve aç/kapat yetenekleri keser; mermi ve alan sürer. Oyuncunun bütün iksirlerini de siler.
- Gökyüzü ve sis `skychanger_net` kanalını ister; kanal yoksa atlanır.

Java.type: `net.minecraftforge.fml.common.network.NetworkRegistry`, `net.minecraftforge.fml.relauncher.Side`, `net.minecraftforge.fml.common.network.FMLOutboundHandler`, `net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget`, `net.minecraftforge.fml.common.network.internal.FMLProxyPacket`, `net.minecraft.network.PacketBuffer`, `io.netty.buffer.Unpooled`, `java.nio.charset.StandardCharsets`, `java.lang.String`

Mappet API: `createUI`, `createMorph`, `getParticleType`, `getPotion`, `playSound`, `createBlockState`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (23 parça)
- [main()](main.md)
- [castSelected()](castSelected.md) (2 parça)
- [openMenu()](openMenu.md) (2 parça)
- [menuHandler()](menuHandler.md)
- [styleButton()](styleButton.md)
- [selLabel()](selLabel.md)
- [nowMs()](nowMs.md)
- [metaOf()](metaOf.md)
- [guard()](guard.md)
- [title()](title.md)
- [fx()](fx.md)
- [head()](head.md)
- [showHead()](showHead.md)
- [avatar()](avatar.md)

[sonraki → index-2](index-2.md)
