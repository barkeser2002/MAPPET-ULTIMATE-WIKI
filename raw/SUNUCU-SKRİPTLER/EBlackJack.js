// Ezoic
var _BG     = 0xff0a1a0a;
var _PANEL  = 0xff0f2a0f;
var _PANEL2 = 0xff143514;
var _LINE   = 0xff1a4a1a;
var _TEXT   = 0xfff0f0f8;
var _TEXTDM = 0xff9090a0;
var _GOLD   = 0xffffcc00;
var _GREEN  = 0xff44ff88;
var _RED    = 0xffff4444;
var _BLUE   = 0xff5aa9ff;
var _KART_BG = 0xffffffff;
var _KART_K  = 0xffcc2222;
var _KART_S  = 0xff111111;

var _DEGERLER = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
var _SEMBOLLER = ["♥","♦","♣","♠"];

function _desteCraft()
{
    var deste = [];
    for (var s = 0; s < 4; s++)
        for (var d = 0; d < 13; d++)
            deste.push(s * 13 + d);
    return deste;
}

function _karistir(deste)
{
    for (var i = deste.length - 1; i > 0; i--)
    {
        var j = Math.floor(Math.random() * (i + 1));
        var t = deste[i]; deste[i] = deste[j]; deste[j] = t;
    }
    return deste;
}

function _kartDeger(kart)
{
    var d = kart % 13;
    if (d === 0) return 11;
    if (d >= 10) return 10;
    return d + 1;
}

function _kartSembol(kart) { return _SEMBOLLER[Math.floor(kart / 13)]; }
function _kartIsim(kart) { return _DEGERLER[kart % 13]; }
function _kartRenk(kart) { var s = Math.floor(kart / 13); return (s === 0 || s === 1) ? _KART_K : _KART_S; }

function _elPuani(el)
{
    var toplam = 0;
    var aslar = 0;
    for (var i = 0; i < el.length; i++)
    {
        var d = _kartDeger(el[i]);
        if (d === 11) aslar++;
        toplam += d;
    }
    while (toplam > 21 && aslar > 0) { toplam -= 10; aslar--; }
    return toplam;
}

function _ds(d) { return d.join(","); }
function _sd(s) { if (s === "") return []; var p = s.split(","); var d = []; for (var i = 0; i < p.length; i++) d.push(parseInt(p[i])); return d; }

// Ezoic
function _kartCiz(g, kart, x, y, gizli)
{
    if (gizli)
    {
        g.rect(x, y, 44, 64, 0xff1a3a1a);
        g.rect(x+2, y+2, 40, 60, 0xff224422);
        g.text("?", x+22, y+24, _GREEN, 0.5, 0.0);
        return;
    }
    var renk = _kartRenk(kart);
    g.rect(x, y, 44, 64, _KART_BG);
    g.rect(x+1, y+1, 42, 62, 0xfff8f8f8);
    g.text(_kartIsim(kart), x+4, y+4, renk, 0.0, 0.0);
    g.text(_kartSembol(kart), x+22, y+26, renk, 0.5, 0.0);
    g.text(_kartIsim(kart), x+40, y+50, renk, 1.0, 0.0);
}

function _ekranCiz(uiContext, states)
{
    var g = uiContext.get("panel");
    g.removeAll();

    var oyuncuEl = _sd(states.getString("oyuncu_el"));
    var krupiyeEl = _sd(states.getString("krupiye_el"));
    var durum = states.getString("durum");
    var bakiye = states.getString("bakiye");
    var bahis = states.getString("bahis");
    var mesaj = states.getString("mesaj");
    var mesajRenk = parseInt(states.getString("mesaj_renk"));

    // arka plan
    g.rect(0, 0, 460, 380, _BG);
    g.gradient(0, 0, 460, 380, 0xff0a1a0a, 0xff051005);

    // başlık
    g.rect(0, 0, 460, 36, _PANEL);
    g.rect(0, 35, 460, 2, _LINE);
    g.text("♠ E-BLACKJACK ♠", 230, 10, _GREEN, 0.5, 0.0);
    g.text("Bakiye: $" + bakiye, 450, 10, _GOLD, 1.0, 0.0);
    g.text("Bahis: $" + bahis, 10, 10, _BLUE, 0.0, 0.0);

    // krupiye alanı
    g.rect(10, 42, 440, 22, _PANEL2);
    g.rect(12, 46, 6, 14, _GREEN);
    g.text("KRUPIYE", 28, 48, _TEXT, 0.0, 0.0);
    var krupiyePuan = durum === "oyun" ? "?" : ("" + _elPuani(krupiyeEl));
    g.rect(380, 46, 60, 14, _PANEL);
    g.text("Puan: " + krupiyePuan, 440, 48, _GOLD, 1.0, 0.0);

    // krupiye kartları
    for (var i = 0; i < krupiyeEl.length; i++)
    {
        var gizli = (durum === "oyun" && i === 1);
        _kartCiz(g, krupiyeEl[i], 15 + i * 50, 68, gizli);
    }

    // orta çizgi
    g.rect(10, 178, 440, 1, _LINE);

    // mesaj alanı
    if (mesaj !== "")
    {
        g.rect(100, 182, 260, 22, _PANEL);
        g.rect(101, 183, 258, 20, _PANEL2);
        g.text(mesaj, 230, 187, mesajRenk, 0.5, 0.0);
    }

    // oyuncu alanı
    g.rect(10, 208, 440, 22, _PANEL2);
    g.rect(12, 212, 6, 14, _BLUE);
    g.text("SEN", 28, 214, _TEXT, 0.0, 0.0);
    g.rect(380, 212, 60, 14, _PANEL);
    g.text("Puan: " + _elPuani(oyuncuEl), 440, 214, _GOLD, 1.0, 0.0);

    // oyuncu kartları
    for (var i = 0; i < oyuncuEl.length; i++)
        _kartCiz(g, oyuncuEl[i], 15 + i * 50, 234, false);

    // bahis seçimi
    if (durum === "bahis")
    {
        g.rect(10, 310, 440, 60, _PANEL2);
        g.rect(10, 310, 440, 2, _LINE);
        g.text("Bahis Sec:", 230, 318, _TEXT, 0.5, 0.0);
        g.rect(15, 330, 70, 28, _PANEL);   g.text("$10",  50, 339, _GOLD, 0.5, 0.0);
        g.rect(92, 330, 70, 28, _PANEL);   g.text("$25",  127, 339, _GOLD, 0.5, 0.0);
        g.rect(169, 330, 70, 28, _PANEL);  g.text("$50",  204, 339, _GOLD, 0.5, 0.0);
        g.rect(246, 330, 70, 28, _PANEL);  g.text("$100", 281, 339, _GOLD, 0.5, 0.0);
        g.rect(323, 330, 70, 28, _PANEL);  g.text("Tumu", 358, 339, _GOLD, 0.5, 0.0);
        g.rect(400, 330, 50, 28, 0xff1a3a1a); g.text("DEAL", 425, 339, _GREEN, 0.5, 0.0);
    }
}

// Ezoic
function main(c)
{
    var states = c.getSubject().getStates();
    states.setString("bakiye", "1000");
    states.setString("bahis", "0");
    states.setString("durum", "bahis");
    states.setString("oyuncu_el", "");
    states.setString("krupiye_el", "");
    states.setString("deste", "");
    states.setString("mesaj", "Bahis sec ve DEAL'e bas!");
    states.setString("mesaj_renk", "" + _BLUE);

    var ui = mappet.createUI(c, "handler").background().notClosable();
    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");
    var cikis = ui.icon("close").id("kapat");
    var hitBtn   = ui.button("HIT").id("hit");
    var standBtn = ui.button("STAND").id("stand");
    var yeniBtn  = ui.button("YENİ EL").id("yeni");

    panel.rxy(0.5, 0.5).wh(460, 380).anchor(0.5);
    click.rxy(0.5, 0.5).wh(460, 380).anchor(0.5);
    cikis.rx(0.5, 208).ry(0.5, -187).wh(20, 20).tooltip("Kapat", 1);

    hitBtn.rx(0.5, -160).ry(0.5, 155).wh(80, 26).visible(false);
    standBtn.rx(0.5, -70).ry(0.5, 155).wh(80, 26).visible(false);
    yeniBtn.rx(0.5, 20).ry(0.5, 155).wh(90, 26).visible(false);

    // ilk çizim
    panel.rect(0, 0, 460, 380, _BG);
    panel.gradient(0, 0, 460, 380, 0xff0a1a0a, 0xff051005);
    panel.rect(0, 0, 460, 36, _PANEL);
    panel.rect(0, 35, 460, 2, _LINE);
    panel.text("♠ E-BLACKJACK ♠", 230, 10, _GREEN, 0.5, 0.0);
    panel.text("Bakiye: $1000", 450, 10, _GOLD, 1.0, 0.0);
    panel.text("Bahis: $0", 10, 10, _BLUE, 0.0, 0.0);
    panel.rect(10, 310, 440, 60, _PANEL2);
    panel.rect(10, 310, 440, 2, _LINE);
    panel.text("Bahis Sec:", 230, 318, _TEXT, 0.5, 0.0);
    panel.rect(15, 330, 70, 28, _PANEL);   panel.text("$10",  50, 339, _GOLD, 0.5, 0.0);
    panel.rect(92, 330, 70, 28, _PANEL);   panel.text("$25",  127, 339, _GOLD, 0.5, 0.0);
    panel.rect(169, 330, 70, 28, _PANEL);  panel.text("$50",  204, 339, _GOLD, 0.5, 0.0);
    panel.rect(246, 330, 70, 28, _PANEL);  panel.text("$100", 281, 339, _GOLD, 0.5, 0.0);
    panel.rect(323, 330, 70, 28, _PANEL);  panel.text("Tumu", 358, 339, _GOLD, 0.5, 0.0);
    panel.rect(400, 330, 50, 28, 0xff1a3a1a); panel.text("DEAL", 425, 339, _GREEN, 0.5, 0.0);
    panel.rect(100, 182, 260, 22, _PANEL);
    panel.rect(101, 183, 258, 20, _PANEL2);
    panel.text("Bahis sec ve DEAL'e bas!", 230, 187, _BLUE, 0.5, 0.0);

    c.getSubject().openUI(ui);
}

// Ezoic
function handler(c)
{
    var uiContext = c.getSubject().getUIContext();
    if (!uiContext || uiContext.isClosed()) return;

    var last = uiContext.getLast();
    var states = c.getSubject().getStates();

    if (last === "kapat") { c.getSubject().closeUI(); return; }

    if (last === "click")
    {
        var durum = states.getString("durum");
        if (durum !== "bahis") return;

        var data = uiContext.getData();
        var list = data.getList("click");
        var mx = Math.floor(list.getFloat(0));
        var my = Math.floor(list.getFloat(1));

        if (my < 330 || my > 358) return;

        var bahis = parseInt(states.getString("bahis"));
        var bakiye = parseInt(states.getString("bakiye"));
        var ekle = 0;

        if (mx >= 15 && mx <= 85)   ekle = 10;
        else if (mx >= 92 && mx <= 162)  ekle = 25;
        else if (mx >= 169 && mx <= 239) ekle = 50;
        else if (mx >= 246 && mx <= 316) ekle = 100;
        else if (mx >= 323 && mx <= 393) ekle = bakiye - bahis;
        else if (mx >= 400 && mx <= 450)
        {
            // DEAL
            if (bahis === 0)
            {
                states.setString("mesaj", "Once bahis sec!");
                states.setString("mesaj_renk", "" + _RED);
                _ekranCiz(uiContext, states);
                return;
            }

            var deste = _karistir(_desteCraft());
            var oyuncuEl = [];
            var krupiyeEl = [];

            oyuncuEl.push(deste.pop());
            krupiyeEl.push(deste.pop());
            oyuncuEl.push(deste.pop());
            krupiyeEl.push(deste.pop());

            states.setString("deste", _ds(deste));
            states.setString("oyuncu_el", _ds(oyuncuEl));
            states.setString("krupiye_el", _ds(krupiyeEl));
            states.setString("durum", "oyun");
            states.setString("mesaj", "");

            uiContext.get("hit").visible(true);
            uiContext.get("stand").visible(true);
            uiContext.get("yeni").visible(false);

            if (_elPuani(oyuncuEl) === 21)
            {
                _bitisKontrol(uiContext, states, true);
                return;
            }

            _ekranCiz(uiContext, states);
            return;
        }

        if (ekle > 0)
        {
            bahis += ekle;
            if (bahis > bakiye) bahis = bakiye;
            states.setString("bahis", "" + bahis);
            states.setString("mesaj", "Bahis: $" + bahis + " — DEAL'e bas!");
            states.setString("mesaj_renk", "" + _GOLD);
            _ekranCiz(uiContext, states);
        }
        return;
    }

    if (last === "hit")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;

        var deste = _sd(states.getString("deste"));
        var oyuncuEl = _sd(states.getString("oyuncu_el"));

        oyuncuEl.push(deste.pop());
        states.setString("deste", _ds(deste));
        states.setString("oyuncu_el", _ds(oyuncuEl));

        var puan = _elPuani(oyuncuEl);

        if (puan > 21)
        {
            var bakiye = parseInt(states.getString("bakiye"));
            var bahis = parseInt(states.getString("bahis"));
            bakiye -= bahis;
            if (bakiye < 0) bakiye = 0;
            states.setString("bakiye", "" + bakiye);
            states.setString("durum", "bahis");
            states.setString("mesaj", "BUST! $" + bahis + " kaybettin!");
            states.setString("mesaj_renk", "" + _RED);
            states.setString("bahis", "0");
            uiContext.get("hit").visible(false);
            uiContext.get("stand").visible(false);
            uiContext.get("yeni").visible(true);
            _ekranCiz(uiContext, states);
            return;
        }

        if (puan === 21) { _bitisKontrol(uiContext, states, false); return; }

        _ekranCiz(uiContext, states);
        return;
    }

    if (last === "stand")
    {
        var durum = states.getString("durum");
        if (durum !== "oyun") return;
        _bitisKontrol(uiContext, states, false);
        return;
    }

    if (last === "yeni")
    {
        states.setString("durum", "bahis");
        states.setString("oyuncu_el", "");
        states.setString("krupiye_el", "");
        states.setString("bahis", "0");
        states.setString("mesaj", "Bahis sec ve DEAL'e bas!");
        states.setString("mesaj_renk", "" + _BLUE);
        uiContext.get("hit").visible(false);
        uiContext.get("stand").visible(false);
        uiContext.get("yeni").visible(false);
        _ekranCiz(uiContext, states);
        return;
    }
}

function _bitisKontrol(uiContext, states, anlikBlackjack)
{
    var deste = _sd(states.getString("deste"));
    var krupiyeEl = _sd(states.getString("krupiye_el"));
    var oyuncuEl = _sd(states.getString("oyuncu_el"));
    var bakiye = parseInt(states.getString("bakiye"));
    var bahis = parseInt(states.getString("bahis"));

    while (_elPuani(krupiyeEl) < 17) krupiyeEl.push(deste.pop());

    states.setString("krupiye_el", _ds(krupiyeEl));
    states.setString("deste", _ds(deste));
    states.setString("durum", "bitis");

    var oyuncuPuan = _elPuani(oyuncuEl);
    var krupiyePuan = _elPuani(krupiyeEl);
    var mesaj = "";
    var mesajRenk = _GREEN;

    if (anlikBlackjack)
    {
        var kazanc = Math.floor(bahis * 1.5);
        bakiye += kazanc;
        mesaj = "BLACKJACK! $" + kazanc + " kazandin!";
        mesajRenk = _GOLD;
    }
    else if (krupiyePuan > 21)
    {
        bakiye += bahis;
        mesaj = "Krupiye bust! $" + bahis + " kazandin!";
        mesajRenk = _GREEN;
    }
    else if (oyuncuPuan > krupiyePuan)
    {
        bakiye += bahis;
        mesaj = "Kazandin! $" + bahis + " kazandin!";
        mesajRenk = _GREEN;
    }
    else if (oyuncuPuan === krupiyePuan)
    {
        mesaj = "Beraberlik! Bahis iade edildi.";
        mesajRenk = _BLUE;
    }
    else
    {
        bakiye -= bahis;
        if (bakiye < 0) bakiye = 0;
        mesaj = "Kaybettin! $" + bahis + " kaybettin!";
        mesajRenk = _RED;
    }

    states.setString("bakiye", "" + bakiye);
    states.setString("mesaj", mesaj);
    states.setString("mesaj_renk", "" + mesajRenk);
    states.setString("bahis", "0");

    uiContext.get("hit").visible(false);
    uiContext.get("stand").visible(false);
    uiContext.get("yeni").visible(true);

    _ekranCiz(uiContext, states);
}