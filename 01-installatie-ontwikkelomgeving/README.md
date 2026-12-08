# 01 Installatie van de ontwikkelomgeving

**Leerdoel:** Na dit hoofdstuk staan Visual Studio Code, Node.js, npm en Git op je computer en weet je waarvoor elk hulpmiddel dient.

## Nieuwe begrippen

- **Code-editor**: Een programma waarin je code schrijft. Wij gebruiken Visual Studio Code, kort VS Code.
- **Terminal**: Een venster waarin je commando's typt in plaats van te klikken. In Windows heet het programma PowerShell.
- **Node.js**: Een programma dat JavaScript uitvoert buiten de browser.
- **npm**: De package manager die samen met Node.js geïnstalleerd wordt. Een package is een stuk code van iemand anders dat je in je project kan gebruiken.
- **Git**: Een programma dat versies van je code bijhoudt.
- **Absoluut en relatief pad**: Een absoluut pad begint bij de schijf, zoals `C:\react\techstore`. Een relatief pad vertrekt vanuit de map waarin je nu staat, zoals `src\App.tsx`.

## Benodigde voorkennis

Je kan werken met Windows Verkenner en een browser.

## Verwacht resultaat

Je ziet drie versienummers en geen rode foutmelding.

## Bekende foutmeldingen

- **node : De term 'node' wordt niet herkend als de naam van een cmdlet.** Oorzaak: De terminal stond al open tijdens de installatie, of de installatie is niet voltooid. Oplossing: Sluit VS Code volledig en open het opnieuw. Werkt het nog niet, voer de installatie van Node.js opnieuw uit.
- **npm : Kan bestand npm.ps1 niet laden omdat het uitvoeren van scripts is uitgeschakeld op dit systeem.** Oorzaak: Windows blokkeert standaard PowerShell-scripts. Oplossing: Typ in de terminal `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, druk op Enter en probeer `npm --version` opnieuw.

## Controle

- [ ] VS Code start op.
- [ ] `node --version`, `npm --version` en `git --version` tonen elk een versienummer.
- [ ] Mijn naam en e-mailadres zijn ingesteld in Git.
- [ ] De map `C:\react` bestaat.
- [ ] Ik kan in mijn eigen woorden uitleggen wat ik in dit hoofdstuk deed.

## Antwoord kennischeck

Juiste antwoord: B. Omdat de hulpmiddelen die ons React-project starten en bouwen op Node.js draaien.
