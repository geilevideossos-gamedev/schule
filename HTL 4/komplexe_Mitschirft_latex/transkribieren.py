import datetime
import inspect
import os
import re
import shutil
import sys
import time
from pathlib import Path

BASIS = Path(__file__).resolve().parent
EINGANG = BASIS / "Eingang"
ORDNER_AUFNAHMEN = "Sound_recordings"
ORDNER_TRANSKRIPTE = "Traskkripte"
ENDUNGEN = ("mp3", "m4a", "wav")
MODELL = "medium"
GERAET = "cpu"

FAECHER = {
    "wr": {
        "name": "WR",
        "ordner": "Wirtscht&Recht_4",
        "prompt": "Unterricht Wirtschaft und Recht in Österreich: Rechtsordnung, ABGB, Geschäftsfähigkeit, Deliktsfähigkeit, Sachenrecht, Paragraph.",
        "hotwords": [
            "Rechtsordnung", "Rechtssubjekt", "Rechtsobjekt", "Rechtsfähigkeit",
            "Geschäftsfähigkeit", "geschäftsunfähig", "mündig", "unmündig",
            "Deliktsfähigkeit", "Schadenersatz", "Gewährleistung", "Urheberrecht",
            "Eigentumserwerb", "Sachenrecht", "Privatgut", "freistehend",
            "vertretbar", "unvertretbar", "Pfandrecht", "Grundbuch",
            "Stufenbau", "Verfassungsgesetz", "Verordnung", "Völkerrecht",
            "Rechtsprechung", "Obsorge", "Arbeitsrecht", "Finanzierung",
            "ABGB", "UGB", "AGB", "OGH", "EMRK", "JGG", "Paragraph",
        ],
    },
    "mtrs": {
        "name": "MTRS",
        "ordner": "MTRS_4",
        "prompt": "Unterricht Messtechnik und Regelungstechnik: Regelkreis, Übertragungsfunktion, Sprungantwort, PID-Regler, Oszilloskop.",
        "hotwords": [
            "Regelkreis", "Regelabweichung", "Stellgröße", "Führungsgröße",
            "Störgröße", "Regelstrecke", "Istwert", "Sollwert",
            "Übertragungsfunktion", "Sprungantwort", "PT1", "PT2", "Totzeit",
            "PID-Regler", "Proportionalbeiwert", "Nachstellzeit", "Vorhaltzeit",
            "Bode-Diagramm", "Amplitudengang", "Phasengang", "Laplace",
            "Oszilloskop", "Tastkopf", "Messabweichung", "Messbereich",
            "Effektivwert", "Spitzenwert", "Multimeter", "Messbrücke",
            "Abtastrate", "MATLAB", "Simulink",
        ],
    },
    "ksn": {
        "name": "KSN",
        "ordner": "KSN_4",
        "prompt": "Unterricht Kommunikationssysteme und Netze: OSI-Modell, TCP/IP, IP-Adresse, Subnetz, Router, Switch.",
        "hotwords": [
            "OSI-Modell", "TCP/IP", "TCP", "UDP", "IP-Adresse", "IPv4", "IPv6",
            "Subnetz", "Subnetzmaske", "MAC-Adresse", "Router", "Switch",
            "Gateway", "DHCP", "DNS", "ARP", "NAT", "Ethernet", "VLAN",
            "WLAN", "Routing", "Port", "Protokoll", "Bitübertragungsschicht",
            "Sicherungsschicht", "Vermittlungsschicht", "Transportschicht",
            "Anwendungsschicht", "Frame", "Paket", "Bandbreite", "Latenz",
            "Topologie", "Wireshark", "Packet Tracer", "Cisco",
        ],
    },
}

MUSTER = re.compile(r"^([a-z]+)_(\d+)(?:_(\d+))?$", re.IGNORECASE)


def add_nvidia_dlls():
    if os.name != "nt":
        return
    for base in sys.path:
        nvidia = Path(base) / "nvidia"
        if not nvidia.is_dir():
            continue
        for bin_dir in nvidia.glob("*/bin"):
            os.environ["PATH"] = str(bin_dir) + os.pathsep + os.environ.get("PATH", "")
            try:
                os.add_dll_directory(str(bin_dir))
            except OSError:
                pass


def wach_halten(an):
    if os.name != "nt":
        return
    import ctypes
    flags = 0x80000000 | (0x00000001 if an else 0)
    ctypes.windll.kernel32.SetThreadExecutionState(flags)


def fmt(seconds):
    h = int(seconds // 3600)
    m = int(seconds % 3600 // 60)
    s = int(seconds % 60)
    return f"{h:02d}:{m:02d}:{s:02d}"


def zerlege(stem):
    m = MUSTER.match(stem)
    if not m:
        return None
    fach = m.group(1).lower()
    einheit = int(m.group(2))
    teil = int(m.group(3)) if m.group(3) else 1
    return fach, einheit, teil


def erkenne(dateiname):
    pfad = Path(dateiname)
    endung = pfad.suffix.lower().lstrip(".")
    teile = zerlege(pfad.stem)
    if teile is None or not endung:
        return None, "passt nicht ins Schema <fach>_<einheit>_<teil>.<endung>"
    if endung not in ENDUNGEN:
        return None, f"Endung .{endung} nicht unterstützt (nur {', '.join(ENDUNGEN)})"
    fach, einheit, teil = teile
    if fach not in FAECHER:
        return None, f"unbekanntes Fach '{fach}' (bekannt: {', '.join(FAECHER)})"
    if einheit < 1 or teil < 1:
        return None, "Einheit und Teil müssen ab 1 sein"
    return {"fach": fach, "einheit": einheit, "teil": teil}, None


def fach_ordner(fach):
    return BASIS / FAECHER[fach]["ordner"]


def ordner_anlegen():
    EINGANG.mkdir(parents=True, exist_ok=True)
    for fach in FAECHER:
        (fach_ordner(fach) / ORDNER_AUFNAHMEN).mkdir(parents=True, exist_ok=True)
        (fach_ordner(fach) / ORDNER_TRANSKRIPTE).mkdir(parents=True, exist_ok=True)


def vorhandene_transkripte(ordner):
    keys = set()
    if not ordner.is_dir():
        return keys
    for txt in ordner.glob("*.txt"):
        teile = zerlege(txt.stem)
        if teile:
            keys.add(teile)
    return keys


def sammle(eingang):
    kandidaten = []
    uebersprungen = []
    for pfad in sorted(eingang.iterdir()):
        if not pfad.is_file() or pfad.name.startswith(".") or pfad.name.endswith(".part"):
            continue
        info, grund = erkenne(pfad.name)
        if info is None:
            uebersprungen.append((pfad.name, grund))
            continue
        info["quelle"] = pfad
        info["key"] = (info["fach"], info["einheit"], info["teil"])
        info["txt"] = fach_ordner(info["fach"]) / ORDNER_TRANSKRIPTE / (pfad.stem + ".txt")
        kandidaten.append(info)

    zaehler = {}
    for k in kandidaten:
        zaehler[k["key"]] = zaehler.get(k["key"], 0) + 1

    cache = {}
    auftraege = []
    for k in kandidaten:
        if zaehler[k["key"]] > 1:
            uebersprungen.append((k["quelle"].name, "Fach/Einheit/Teil mehrfach im Eingang"))
            continue
        ordner = k["txt"].parent
        if ordner not in cache:
            cache[ordner] = vorhandene_transkripte(ordner)
        if k["txt"].exists() or k["key"] in cache[ordner]:
            uebersprungen.append((k["quelle"].name, f"Transkript existiert schon in {ordner.name}"))
            continue
        auftraege.append(k)

    auftraege.sort(key=lambda a: a["key"])
    return auftraege, uebersprungen


def parse_datum(text):
    teile = re.split(r"[.,/]", text.strip())
    if len(teile) != 3 or not all(t.isdigit() for t in teile) or len(teile[2]) != 4:
        return None
    try:
        return datetime.date(int(teile[2]), int(teile[1]), int(teile[0]))
    except ValueError:
        return None


def frage_datum(label, eingabe=input):
    heute = datetime.date.today()
    while True:
        antwort = eingabe(f"{label}: Heutiges Datum ({heute:%d.%m.%Y}) verwenden? [J/n] ").strip().lower()
        if antwort in ("", "j", "ja", "y", "yes"):
            return heute
        if antwort in ("n", "nein", "no"):
            break
        print("  Bitte J oder n eingeben.")
    while True:
        datum = parse_datum(eingabe("  Datum (TT.MM.JJJJ): "))
        if datum:
            return datum
        print("  Ungültiges Datum. Format TT.MM.JJJJ, Trennzeichen . , oder /")


def frage_daten(auftraege, eingabe=input):
    gruppen = {}
    for a in auftraege:
        gruppen.setdefault((a["fach"], a["einheit"]), []).append(a["teil"])
    daten = {}
    for (fach, einheit), teile in gruppen.items():
        label = f"{FAECHER[fach]['name']} Einheit {einheit} (Teil {', '.join(map(str, teile))})"
        daten[(fach, einheit)] = frage_datum(label, eingabe)
    for a in auftraege:
        a["datum"] = daten[(a["fach"], a["einheit"])]
    return daten


def lade_whisper(model_name, device):
    add_nvidia_dlls()
    import faster_whisper
    from faster_whisper import WhisperModel

    version = getattr(faster_whisper, "__version__", "unbekannt")
    hotwords_ok = "hotwords" in inspect.signature(WhisperModel.transcribe).parameters
    print(f"faster-whisper {version}")
    if not hotwords_ok:
        print("WARNUNG: diese Version kennt keine hotwords, es wird nur initial_prompt verwendet.")
        print("         Update mit: pip install -U \"faster-whisper>=1.0.0\"")

    compute_type = "float16" if device == "cuda" else "int8"
    print(f"Lade Modell '{model_name}' auf {device} ...")
    model = WhisperModel(model_name, device=device, compute_type=compute_type)

    if hotwords_ok:
        for fach, daten in FAECHER.items():
            try:
                n = len(model.hf_tokenizer.encode(" " + ", ".join(daten["hotwords"])).ids)
            except Exception:
                break
            if n >= 223:
                print(f"WARNUNG: hotwords von {fach} haben {n} Tokens, Whisper kürzt ab 223.")
    return model, hotwords_ok


def transkribiere(model, hotwords_ok, auftrag):
    fach = FAECHER[auftrag["fach"]]
    options = {
        "language": "de",
        "beam_size": 5,
        "vad_filter": True,
        "condition_on_previous_text": False,
        "initial_prompt": fach["prompt"],
    }
    if hotwords_ok:
        options["hotwords"] = ", ".join(fach["hotwords"])

    segments, info = model.transcribe(str(auftrag["quelle"]), **options)

    ziel = auftrag["txt"]
    part = ziel.with_name(ziel.name + ".part")
    start = time.time()
    print(f"Audiolänge: {fmt(info.duration)} -> {ziel}")

    fertig = False
    try:
        with open(part, "w", encoding="utf-8") as f:
            f.write(f"Fach: {fach['name']}\n")
            f.write(f"Einheit: {auftrag['einheit']}\n")
            f.write(f"Teil: {auftrag['teil']}\n")
            f.write(f"Datum: {auftrag['datum']:%d.%m.%Y}\n\n")
            for seg in segments:
                line = f"[{fmt(seg.start)}] {seg.text.strip()}"
                f.write(line + "\n")
                f.flush()
                pct = seg.end / info.duration * 100 if info.duration else 0
                print(f"{pct:5.1f}%  {line}")
        part.replace(ziel)
        fertig = True
    finally:
        if not fertig and part.exists():
            part.unlink()

    print(f"Fertig in {fmt(time.time() - start)}")


def verschiebe_aufnahme(auftrag):
    ziel = fach_ordner(auftrag["fach"]) / ORDNER_AUFNAHMEN / auftrag["quelle"].name
    if ziel.exists():
        return None
    shutil.move(str(auftrag["quelle"]), str(ziel))
    return ziel


def rel(pfad):
    try:
        return str(pfad.relative_to(BASIS))
    except ValueError:
        return str(pfad)


def uebersicht(erledigt, uebersprungen, fehler):
    print()
    print("=" * 60)
    print(f"Transkribiert: {len(erledigt)}")
    for a, aufnahme in erledigt:
        print(f"  {a['quelle'].name}  ->  {rel(a['txt'])}")
        if aufnahme:
            print(f"  {'':{len(a['quelle'].name)}}      Aufnahme -> {rel(aufnahme)}")
        else:
            print(f"  {'':{len(a['quelle'].name)}}      Aufnahme bleibt im Eingang (existiert schon im Ziel)")
    print(f"Übersprungen: {len(uebersprungen)}")
    for name, grund in uebersprungen:
        print(f"  {name}: {grund}")
    if fehler:
        print(f"Fehler: {len(fehler)}")
        for name, grund in fehler:
            print(f"  {name}: {grund}")
    print("=" * 60)


def main():
    if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help"):
        print("Aufruf: python transkribieren.py [modell] [cpu|cuda]")
        print(f"Aufnahmen in {EINGANG} legen, Schema <fach>_<einheit>_<teil>.<endung>")
        return

    model_name = sys.argv[1] if len(sys.argv) > 1 else MODELL
    device = sys.argv[2] if len(sys.argv) > 2 else GERAET

    ordner_anlegen()
    auftraege, uebersprungen = sammle(EINGANG)

    if not auftraege:
        print(f"Keine neuen Aufnahmen in {EINGANG}")
        uebersicht([], uebersprungen, [])
        return

    print(f"Gefunden: {len(auftraege)} Aufnahme(n)")
    for a in auftraege:
        print(f"  {a['quelle'].name}  ({FAECHER[a['fach']]['name']}, Einheit {a['einheit']}, Teil {a['teil']})")
    print()
    frage_daten(auftraege)
    print()

    wach_halten(True)
    try:
        lauf(auftraege, uebersprungen, model_name, device)
    finally:
        wach_halten(False)


def lauf(auftraege, uebersprungen, model_name, device):
    model, hotwords_ok = lade_whisper(model_name, device)

    erledigt = []
    fehler = []
    for i, a in enumerate(auftraege, 1):
        print()
        print(f"[{i}/{len(auftraege)}] {a['quelle'].name}")
        try:
            transkribiere(model, hotwords_ok, a)
        except KeyboardInterrupt:
            print("Abgebrochen.")
            uebersicht(erledigt, uebersprungen, fehler + [(a["quelle"].name, "abgebrochen")])
            sys.exit(1)
        except Exception as e:
            fehler.append((a["quelle"].name, str(e)))
            continue
        erledigt.append((a, verschiebe_aufnahme(a)))

    uebersicht(erledigt, uebersprungen, fehler)


if __name__ == "__main__":
    main()
