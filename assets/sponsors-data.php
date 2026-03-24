<?php
/**
 * sponsors-data.php
 * Scanne images/sponsors/ et génère SPONSORS_DATA en JavaScript.
 * Inclus comme <script src="assets/sponsors-data.php"></script>
 *
 * Convention de nommage :
 *   TOP_nom.png  → Partenaire titre
 *   OFF_nom.png  → Partenaire officiel
 *   PRI_nom.png  → Partenaire principal
 *   LOC_nom.png  → Partenaire local
 *   nom.png      → Autres (affiché en dernier)
 */

header('Content-Type: application/javascript; charset=utf-8');
header('Cache-Control: no-cache');

$dir      = __DIR__ . '/../images/sponsors';
$prefixes = ['TOP_' => 'titre', 'OFF_' => 'officiel', 'PRI_' => 'principal', 'LOC_' => 'local'];
$exts     = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
$result   = ['titre' => [], 'officiel' => [], 'principal' => [], 'local' => [], 'autre' => []];

function makeName($filename) {
    global $prefixes;
    $name = pathinfo($filename, PATHINFO_FILENAME);
    foreach (array_keys($prefixes) as $prefix) {
        if (str_starts_with($name, $prefix)) {
            $name = substr($name, strlen($prefix));
            break;
        }
    }
    $name = preg_replace('/[-_]+/', ' ', $name);
    return ucwords(strtolower(trim($name)));
}

if (is_dir($dir)) {
    $files = scandir($dir);
    sort($files);
    foreach ($files as $fname) {
        if ($fname[0] === '.') continue;
        $ext = strtolower(pathinfo($fname, PATHINFO_EXTENSION));
        if (!in_array($ext, $exts)) continue;

        $tier = 'autre';
        foreach ($prefixes as $prefix => $t) {
            if (str_starts_with($fname, $prefix)) { $tier = $t; break; }
        }
        $result[$tier][] = ['file' => $fname, 'name' => makeName($fname)];
    }
}

echo "const SPONSORS_DATA = " . json_encode($result, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT) . ";\n";
?>
