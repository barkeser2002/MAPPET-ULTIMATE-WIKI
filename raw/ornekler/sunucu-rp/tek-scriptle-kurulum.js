// tek-scriptle-kurulum.js: karşılama event'i, puan fonksiyonu, market menüsü ve üç tetiği tek seferde kurar
// Tetikleyiciler: server_load -> main (ötekileri script kendisi bağlar). Scriptin adı "kurulum" olmalı
// Mappet 1.3.38 ve üstü gerekir

function main(c)
{
    var server = c.getServer();

    // 1) Event: karşıla, 2 saniye bekle, seviyeye göre ayrıl
    var hosgeldin = mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .timer(40)
        .condition("state(\"seviye\", subject) >= 5",
            mappet.createEventBuilder().script("kurulum", "odul", {altin: 10}),
            mappet.createEventBuilder().command("/tell @s Seviye 5 olunca ödül var"));

    server.getEvents().createFolder("gorev");
    server.getEvents().set("gorev/hosgeldin", hosgeldin);

    // 2) Fonksiyon: seviyeye göre puan
    server.getFunctions().set("puan", mappet.createFunctionBuilder()
        .description("Seviyeye göre puan")
        .inputs("seviye")
        .setVariable("taban", "seviye * 10")
        .returnValue("taban + 5"));

    // 3) Arayüz: düğmelerini bu scriptteki "market" fonksiyonu yönetir
    var ui = mappet.createUI("kurulum", "market").background();
    ui.button("Satın al").id("al").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);
    server.getUIs().set("market", ui);

    // 4) Tetikler
    var ayar = server.getSettings();
    ayar.getTrigger("player_login").addEvent({key: "hosgeldin", event: "gorev/hosgeldin"});
    ayar.getTrigger("player_chat").addScript({key: "sohbet", script: "kurulum", "function": "sohbet", data: {komut: "!market"}});
    ayar.getTrigger("player_death").addState({key: "olum", state: "olum", mode: "add", value: 1, target: "subject"});
}

function odul(c)
{
    c.getSubject().send("Ödülün: " + c.getValue("altin") + " altın, " + c.executeFunction("puan", "{seviye: 5}") + " puan");
}

function sohbet(c)
{
    if (c.getValue("message") == c.getValue("komut"))
    {
        c.cancel();
        c.getSubject().openUI(mappet.getUI("market"));
    }
}

function market(c)
{
    if (c.getSubject().getUIContext().getLast() == "al")
    {
        c.getSubject().send("Satın aldın");
    }
}
