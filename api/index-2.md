# Mappet API sınıfları

[← Master](../wiki.md)

Parça 2/4 · [önceki](index.md) · [sonraki](index-3.md)

## Dünya ve bloklar

- [IMappetSchematic](IMappetSchematic/index.md): Bir bölgeyi kopyalama, yapıştırma ve dosyaya kaydetme
- [IScriptRayTrace](IScriptRayTrace/index.md): Bakış ışınının sonucu: çarpılan blok, varlık ve nokta
- [ScriptVector](ScriptVector/index.md): Uzayda bir nokta ya da yön: `x`, `y`, `z`
- [ScriptBox](ScriptBox/index.md): Uzayda bir kutu: en küçük ve en büyük köşe

## Eşya ve envanter

- [IScriptItemStack](IScriptItemStack/index.md): Eşya yığını: adet, ad, açıklama, büyü, NBT, dayanıklılık
- [IScriptItem](IScriptItem/index.md): Eşyanın türü ve kimliği
- [IScriptInventory](IScriptInventory/index.md): Oyuncunun ya da bloğun envanteri: yuva okuma ve yazma

## Kayıt ve veri

- [IMappetStates](IMappetStates/index.md): Kalıcı kayıt: oyuncunun, NPC'nin ve sunucunun sayı ve yazı değerleri
- [IScriptStorage](IScriptStorage/index.md): Script'in kendi kalıcı deposu (`c.getStorage()`): metin, sayı, `true`/`false` (yeni sürüm)
- [IMappetQuests](IMappetQuests/index.md): Oyuncunun görevleri: ekleme, tamamlama, bırakma
- [INBT](INBT/index.md): Bütün NBT türlerinin ortak yöntemleri
- [INBTCompound](INBTCompound/index.md): Anahtarlı NBT: menü verisi, eşya ve morph ayarları
- [INBTList](INBTList/index.md): Sıralı NBT listesi

## Menü kurma

- [IMappetUIBuilder](IMappetUIBuilder/index.md): Menüyü kuran nesne (`mappet.createUI`): bileşen ve yerleşim ekler
- [IMappetUIContext](IMappetUIContext/index.md): Açık menünün bilgisi: son dokunulan bileşen, girilen değerler, bileşene ulaşma
- [UIComponent](UIComponent/index.md): Bütün bileşenlerin ortak yöntemleri: kimlik, konum, boyut, ipucu, tuş
- [UIParentComponent](UIParentComponent/index.md): İçinde başka bileşen taşıyanların ortak sınıfı
