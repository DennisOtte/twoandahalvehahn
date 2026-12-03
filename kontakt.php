<?php
// Kontaktformular twoandahalvehahn – verschickt Nachrichten per Mail (läuft bei All-Inkl).
declare(strict_types=1);

const EMPFAENGER = 'podcast@twoandahalvehahn.de';
const ABSENDER   = 'podcast@twoandahalvehahn.de'; // muss eine Adresse der eigenen Domain sein

header('Content-Type: application/json; charset=utf-8');

function antwort(int $code, string $text): void {
    http_response_code($code);
    echo json_encode(['ok' => $code === 200, 'message' => $text], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    antwort(405, 'Nur POST erlaubt.');
}

// Spam-Falle: echtes Publikum füllt dieses versteckte Feld nie aus
if (!empty($_POST['_gotcha'])) {
    antwort(200, 'Danke!');
}

$name  = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$text  = trim((string)($_POST['message'] ?? ''));
$ok    = !empty($_POST['datenschutz']);

// Zeilenumbrüche aus Kopfzeilen-Werten entfernen (Schutz vor Header-Injection)
$name = preg_replace('/[\r\n]+/', ' ', $name);

if ($name === '' || $text === '' || !$ok || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(422, 'Bitte fülle alle Felder korrekt aus.');
}
if (mb_strlen($name) > 100 || mb_strlen($text) > 5000) {
    antwort(422, 'Die Nachricht ist zu lang.');
}

$betreff = '=?UTF-8?B?' . base64_encode('Biertalk-Post von ' . $name) . '?=';
$inhalt  = "Neue Nachricht über twoandahalvehahn.de\n\n"
         . "Name: {$name}\n"
         . "Mail: {$email}\n\n"
         . "{$text}\n";

$kopf = [
    'From: twoandahalvehahn Website <' . ABSENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

$gesendet = mail(EMPFAENGER, $betreff, $inhalt, implode("\r\n", $kopf), '-f' . ABSENDER);

if (!$gesendet) {
    antwort(500, 'Versand fehlgeschlagen.');
}
antwort(200, 'Danke!');
