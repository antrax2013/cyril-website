$baseUrl = "https://cyril.cophignon.net"

$routes = @(
    "/geobiologie.html",
    "/agenda.html",
    "/vendor/",
    "/une-page-inexistante",
    "/une-page-inexistante.html",
    "/",
		"/geobiologie",
		"/mes-activites",
		"/initiations/geobiologie/explorateur-de-l-invisible",
		"/ateliers/geobiologie/perfectionnement-yvelines",
		"/sorties-terrain/geobiologie/sensorielles-yvelines",
		"/sorties-terrain/geobiologie/exploration-yvelines",
		"/mon-approche",
		"/explorations",
		"/etudes-geobiologie/yvelines/le-lavoir-de-la-source-aux-fees",
		"/etudes-geobiologie/yvelines/fontaine-saint-sauveur-maurepas",
		"/etudes-geobiologie/yvelines/fontaine-saint-martin-jouars-pontchartrain",
		"/mes-articles",
		"/articles/les-9-rites-munay-ki",
		"/articles/les-cupules",
		"/articles/la-communication-animale",
		"/articles/entretien-tambour-chamanique-peau",
		"/articles/lire-un-lieu",
		"/articles/portes-ouvertes-blowball-guyancourt-novembre-2026",
		"/articles/initiation-geobiologie-exploration-experience",
		"/articles/pratiquer-apres-initiation-geobiologie",
		"/agenda",
		"/contact",
		"/plan-du-site",
		"/erreur-404",
		"/politique-de-confidentialite"
)

foreach ($route in $routes) {
    $status = curl.exe -s -o NUL -w "%{http_code}" "$baseUrl$route"
    Write-Output "$status $route"
}

Write-Output "`nChecking titles for routes:"

$routes = @(
    "/geobiologie.html",
    "/agenda.html",
    "/vendor/",
    "/une-page-inexistante",    
    "/une-page-inexistante.html",
    "/",
		"/geobiologie",
		"/mes-activites",
		"/initiations/geobiologie/explorateur-de-l-invisible",
		"/ateliers/geobiologie/perfectionnement-yvelines",
		"/sorties-terrain/geobiologie/sensorielles-yvelines",
		"/sorties-terrain/geobiologie/exploration-yvelines",
		"/mon-approche",
		"/explorations",
		"/etudes-geobiologie/yvelines/le-lavoir-de-la-source-aux-fees",
		"/etudes-geobiologie/yvelines/fontaine-saint-sauveur-maurepas",
		"/etudes-geobiologie/yvelines/fontaine-saint-martin-jouars-pontchartrain",
		"/mes-articles",
		"/articles/les-9-rites-munay-ki",
		"/articles/les-cupules",
		"/articles/la-communication-animale",
		"/articles/entretien-tambour-chamanique-peau",
		"/articles/lire-un-lieu",
		"/articles/portes-ouvertes-blowball-guyancourt-novembre-2026",
		"/articles/initiation-geobiologie-exploration-experience",
		"/articles/pratiquer-apres-initiation-geobiologie",
		"/agenda",
		"/contact",
		"/plan-du-site",
		"/erreur-404",
		"/politique-de-confidentialite"
)

foreach ($route in $routes) {
    $html = curl.exe -s "$baseUrl$route" | Out-String
    $title = [regex]::Match($html, '<title[^>]*>(.*?)</title>').Groups[1].Value
    Write-Output "$route => $title"
}