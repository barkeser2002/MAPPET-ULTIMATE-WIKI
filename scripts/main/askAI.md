# main.js — askAI() (satır 208)

[← main.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](askAI-2.md)

```javascript
function askAI(player, s) {
    var url = API_URL + "?key=" + s.apiKey;

    var payload = {
        systemInstruction: {
            parts: [{
                text: "Sen Athena Studios RP sunucusu için bir yardımcı asistansın. "
                    + "Sadece Türkçe konuşursun. Cevapların kısa, net ve Minecraft "
                    + "(özellikle 1.12.2) konularında uzman olur. Maksimum 4-5 cümle."
            }]
        },
        contents: s.history.slice(-MAX_HISTORY)
    };

    var Thread = Java.type("java.lang.Thread");
    var Runnable = Java.type("java.lang.Runnable");
    var URL = Java.type("java.net.URL");
    var Scanner = Java.type("java.util.Scanner");
    var OutputStreamWriter = Java.type("java.io.OutputStreamWriter");

    var uuid = player.getUUID().toString();

    new Thread(new Runnable({
        run: function () {
            var t0 = Date.now();
            try {
                var conn = new URL(url).openConnection();
                conn.setRequestMethod("POST");
                conn.setRequestProperty("Content-Type", "application/json; charset=utf-8");
                conn.setDoOutput(true);
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);

                var w = new OutputStreamWriter(conn.getOutputStream(), "UTF-8");
                w.write(JSON.stringify(payload));
                w.flush(); w.close();

                var code = conn.getResponseCode();
                var stream = (code >= 200 && code < 300) ? conn.getInputStream() : conn.getErrorStream();
                var sc = new Scanner(stream, "UTF-8").useDelimiter("\\A");
```
