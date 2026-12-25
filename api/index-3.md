# Mappet API sınıfları

[← Master](../wiki.md)

Parça 3/4 · [önceki](index-2.md) · [sonraki](index-4.md)

## İçerik ve sunucu ayarları (yeni sürüm)

- [IMappetFunctionBuilder](IMappetFunctionBuilder/index.md): Paneldeki görsel fonksiyonu kuran nesne (`mappet.createFunctionBuilder`): girdiler, değişken, dönüş değeri (yeni sürüm)
- [IMappetServerSettings](IMappetServerSettings/index.md): Sunucu ve Forge tetikleri (`c.getServer().getSettings()`): tetiği adıyla alma, listeleme, script adımlarını temizleme (yeni sürüm)
- [IMappetTrigger](IMappetTrigger/index.md): Tek bir tetik: script, event, komut, ses, state, eşya adımı ekleme, değiştirme, silme (yeni sürüm)

## Menü kurma

- [IMappetUIBuilder](IMappetUIBuilder/index.md): Menüyü kuran nesne (`mappet.createUI`): bileşen ve yerleşim ekler
- [IMappetUIContext](IMappetUIContext/index.md): Açık menünün bilgisi: son dokunulan bileşen, girilen değerler, bileşene ulaşma
- [UIComponent](UIComponent/index.md): Bütün bileşenlerin ortak yöntemleri: kimlik, konum, boyut, ipucu, tuş
- [UIParentComponent](UIParentComponent/index.md): İçinde başka bileşen taşıyanların ortak sınıfı
- [UILabelBaseComponent](UILabelBaseComponent/index.md): Yazısı olan bileşenlerin ortak sınıfı: metin ve renk
- [UILayoutComponent](UILayoutComponent/index.md): Bileşenleri sütun, satır ya da ızgaraya dizen kutu; kaydırılabilir
- [IScriptTextureInfo](IScriptTextureInfo/index.md): Dokunun boyutu ve kare bilgisi; resmi doğru oranda çizmek için (yeni sürüm)

## Menü bileşenleri

- [UIButtonComponent](UIButtonComponent/index.md): Yazılı düğme
- [UIIconButtonComponent](UIIconButtonComponent/index.md): Simgeli düğme
- [UILabelComponent](UILabelComponent/index.md): Tek satır yazı
- [UITextComponent](UITextComponent/index.md): Çok satırlı yazı
- [UITextboxComponent](UITextboxComponent/index.md): Tek satırlık yazı kutusu
