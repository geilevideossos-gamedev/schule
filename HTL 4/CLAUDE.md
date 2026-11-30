# HTL 4: mbed-Projekte mit PlatformIO

Diese Regeln gelten für PlatformIO-Projekte mit `framework = mbed`.

## Nie zwei Builds gleichzeitig

Der Nutzer baut und lädt oft selbst über VS Code. Zwei Builds im selben Projekt kompilieren alles doppelt und bremsen sich gegenseitig (gemessen: 528 s statt 331 s).

Prüfe vor jedem `pio run`, auch mit `--target upload`, ob schon ein Build läuft:

```powershell
Get-CimInstance Win32_Process | Where-Object { ($_.Name -match '^(pio|platformio)\.exe$' -and $_.CommandLine -match '\srun\b') -or $_.Name -match '^cc1(plus)?\.exe$' } | Select-Object Name, ProcessId
```

Gibt der Befehl etwas aus, starte keinen Build. Warte, bis er nichts mehr ausgibt, oder sag dem Nutzer, dass noch ein Build läuft. Beende laufende Builds nicht.

## `.mbedignore` in mbed-Projekten

Fehlt im Stammordner eines mbed-Projekts (neben `platformio.ini`) die Datei `.mbedignore`, lege sie mit genau diesem Inhalt an. Das gilt besonders für neue Projekte:

```text
# Beschleunigt den Build: Netzwerk- und Funk-Stacks werden nicht mitkompiliert
# (Ethernet, TCP/UDP, WLAN, Bluetooth, Mobilfunk, LoRa, NFC, TLS).
# mbed.h, Threads, Interrupts, Serial, SPI, I2C, CAN usw. sind davon nicht betroffen.
# Wird Netzwerk gebraucht: diese Datei loeschen, dann wird wieder alles gebaut.
connectivity/*
```

- Lege sie nicht an, wenn das Projekt Netzwerk nutzt (zum Beispiel `EthernetInterface`, `TCPSocket`).
- Blende nichts Weiteres aus. Der Nutzer will sichergehen, dass alles aus `mbed.h` funktioniert, darum bleiben `storage` und `features` drin.
- Meldet der Linker `undefined reference` zu Netzwerk, `randLIB`, `mbed_trace_ipv6` oder `mbed-client-cli`, lösche die `.mbedignore` des Projekts. Der nächste Build kompiliert dann das Fehlende nach.

## Vollständige Builds sind normal

PlatformIO löscht `.pio/build`, wenn sich `platformio.ini` oder die Liste der `.c`-, `.cpp`- und `.h`-Dateien in `src`, `include` oder `lib` ändert. Danach läuft ein vollständiger Build von etwa anderthalb Minuten. Das ist kein Fehler.
