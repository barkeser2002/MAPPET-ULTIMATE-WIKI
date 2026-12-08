# Script editörü: bul / değiştir ve satıra git

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](bul-degistir-2.md) · [sonraki](bul-degistir-4.md)

- Sorgu düz metin olarak aranır. Regex yoktur.
- Arama satırlar arasında yapılmaz; her eşleşme tek satır içinde.
- Eşleşmeler soldan sağa bulunur ve birbirini örtmez (`abaaa` içinde `aa` için 2 eşleşme).
- Büyük/küçük harf varsayılan olarak **duyarsızdır**. `Aa` düğmesi açılınca duyarlı olur. Düğme duyarsız modda gri, duyarlı modda normal renktedir.
- Boş sorgu hiçbir şey bulmaz.
- Sonraki/önceki eşleşme, imlecin (ya da seçimin) konumuna göre seçilir. Sona gelince başa sarar, başta iken sona sarar.

**Değiştir mantığı** (`GuiTextSearchBar.replaceCurrent`):

- Seçim, sorguyla tam olarak eşleşiyorsa seçili metin değiştirilir ve bir sonraki eşleşmeye geçilir.
- Seçim eşleşmiyorsa (ilk basış) değiştirme yapılmaz, yalnızca sonrakine geçilir. Böylece görmeden bir şey değişmez.

**Tümünü değiştir** (`replaceEverything`):

- Eşleşme sayısını alır, sıfırsa "Eşleşme yok" gösterir.
- Bütün metni `replaceText` ile tek bir geri alınabilir işlemde değiştirir. İmleç ve kaydırma (scroll) konumu korunur. Metin geçmişi silinmez, `Ctrl+Z` ile geri alınabilir.
- Sonuç: `N yer değiştirildi`.
- Değiştirme metni olduğu gibi yazılır, tekrar aranmaz.

**Açılış koşulları** (`canOpen`):

- Ctrl+F / Ctrl+G yalnızca şu durumlarda çalışır: hiçbir element odakta değilse, odak editördeyse, ya da odak çubuğun kendi kutularındaysa.
- Ekranda başka bir metin kutusu (ör. isim alanı) odaktayken Ctrl+F çubuğu açmaz. Bu sayede başka alanlara yazılırken çubuk araya girmez.
- Editör gizliyken tuşlar hiç kontrol edilmez.

**Kapanma** (`close`):
