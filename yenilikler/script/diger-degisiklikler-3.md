# Diğer script API değişiklikleri (Aralık 2026)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](diger-degisiklikler-2.md) · [sonraki](diger-degisiklikler-4.md)

### `getStorage()` — `IScriptEvent` (yeni) → `IScriptStorage`

- Bu script'in kendi kalıcı değerlerini verir. Sunucu yeniden başlasa da kalır, yalnızca bu script'e aittir.
- Hata verir (`IllegalStateException`):
  - script adı boşsa (satır içi trigger kodu, REPL): `Only a saved script has storage (not inline trigger code or the REPL)`
  - dünya çalışmıyorsa: `Script storage is only there while a world is running`
- Dönen nesne bir `ScriptStorageView`'dır ([Script kalıcı depolama](depolama.md) sayfasına bakın).

```js
function main(c) {
    var storage = c.getStorage();
    storage.set("lastPlayer", c.getSubject().getName());
}
```

### `getScript()` — `IScriptEvent`

- Değişmedi. Satır içi kodda boş string döner (`getStorage` ile birlikte düşünülmeli).

### Ses, doku ve http ile ilgili `mappet` (IScriptFactory) metotları

Ayrıntılar kendi bölümlerinde. Bu bölümde yalnızca eklendiklerini bilin:

- Ses: `loadAudio(String)`, `isAudioReady(String)`, `getAudioError(String)`.
- Doku: `texture(String)`, `loadTexture(String, String)`, `loadTexture(String)`, `isTextureReady(String)`, `getTextureInfo(String)` (`IScriptTextureInfo` döner).
- http: `IScriptEvent` üzerinde `httpGet(String, callback)` ve `httpPost(String, String, String, callback)`.

### `getMinecraftServer()` — `IScriptServer` (`ScriptServer`)

- Dönüş ve imza değişmedi. Eklendi: çağrıldığında `ScriptRawAccess.note` kaydı tutulur (yalnızca denetim kaydı; davranış değişmez).

### `getMinecraftRayTraceResult()` — `IScriptRayTrace` (`ScriptRayTrace`)

- Dönüş değişmedi. Aynı şekilde yalnızca denetim kaydı tutar.
