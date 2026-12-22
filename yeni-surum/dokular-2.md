# Yeni sürüm: Doku kütüphanesi (mp.tex)

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](dokular.md)

## Deneme adımları

1. Panelde GÖRSEL > Dokular bölümüne gir. Yalnızca TEXTURES (Dokular) izni olan oyuncular yükleyebilir.
2. Küçük bir PNG'yi kendi Minecraft klasöründeki `config/mappet/texture_upload/` klasörüne koy (**Klasörü aç**) ve **Yenile**'ye bas, ya da **Dosya seç...** ile doğrudan bilgisayarından seç. Sonra kimlik ver ve **Yükle**'ye bas. Kart listeye düşmeli.
3. **Adresi kopyala** ile `mp.tex:<kimlik>.png` metnini kopyala.
4. Bir blok ya da varlık editöründe bu adresi doku alanına yapıştır. Oyunda texture'ın göründüğünü kontrol et.
5. Eski bir https doku adresi kullandıysan artık ona oyuncunun bilgisayarından değil sunucudan erişiliyor. Doku yer tutucu olarak göründüyse birkaç saniye bekle.

## Scriptten

- `mappet.texture("zemin/tas_01.png")` adresi verir: `mp.tex:zemin/tas_01.png`.
- `mappet.loadTexture("tabela/logo.png", "https://...")` bir adresteki resmi kütüphaneye alır; hazır olunca `mappet.isTextureReady("tabela/logo.png")` true döner.

Dünyanın `mappet/textures` klasörüne konan resimler de kütüphaneye girer.
