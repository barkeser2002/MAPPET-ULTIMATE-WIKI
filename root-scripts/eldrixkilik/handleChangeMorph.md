# eldrixkilik.js — handleChangeMorph() (satır 195)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleChangeMorph(c, uiContext) {
    var p = c.getSubject();
    var selectedName = getSelectedName(c);

    if (selectedName === null || selectedName === undefined || selectedName === "") {
        showStatus(uiContext, "§cÖnce bir oyuncu seçin!");
        return;
    }

    var server = c.getServer();
    if (server === null || server === undefined) {
        showStatus(uiContext, "§cSunucuya ulaşılamıyor.");
        return;
    }

    var target = server.getPlayer(selectedName);
    if (target === null || target === undefined) {
        showStatus(uiContext, "§c'" + selectedName + "' adlı oyuncu çevrimiçi değil.");
        return;
    }

    var morph = null;
    try {
        morph = target.getMorph();
    } catch (ex) {
        morph = null;
    }

    if (morph === null || morph === undefined) {
        showStatus(uiContext, "§c" + selectedName + " adlı oyuncunun bir morph'u yok!");
        return;
    }

    var morphToApply = morph;
    try {
        if (typeof morph.copy === "function") {
            morphToApply = morph.copy();
        }
    } catch (copyEx) {
        morphToApply = morph;
    }

    try {
        p.setMorph(morphToApply);
        p.send("§6§l[MORPH] §f" + selectedName + " §fadlı oyuncunun morph'una başarıyla dönüştün!");
        clearStatus(uiContext);
    } catch (setEx) {
        showStatus(uiContext, "§cMorph uygulanamadı.");
    }
}
```
