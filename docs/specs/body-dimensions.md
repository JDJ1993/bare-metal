# Body dimensions used by the 3D likenesses

Published figures behind `public/js/likeness*.js`. Everything not listed here (panel curves, window outlines, lamp and grille positions, overhang split) was shaped by eye against photos on Wikimedia Commons, which are used as reference only and are not in this repo. Status: **sourced** = read from the linked page; **by eye** = no published figure found.

| Vehicle | Wheelbase | Length | Width | Height | Front / rear tread | Status and source |
|---|---|---|---|---|---|---|
| 1965-66 Mustang hardtop | 108 in | 181.6 in | 68.2 in | 51.1 in (2+2: 51.2) | 56 / 56 in (V8) | sourced for 1965: [The Henry Ford specs page (archived)](https://ophelia.sdsu.edu:8443/henryford_org/03-23-2014/exhibits/showroom/1965/specs.html) |
| 1967-68 Camaro | 108 in | 184.6 in | 72.3 in | 50.9 in | 59.0 / 58.9 in | sourced for 1968: [Over-Drive Magazine fact sheet](https://over-drive-magazine.com/2024/03/25/1968-chevrolet-camaro-fact-sheet) |
| 1969 Camaro | 108 in | 186 in | 74 in | 51.1 in | 1968 figures reused | sourced: [carsized.com](https://www.carsized.com/en-us/cars/chevrolet-camaro-1969-coupe/); 1969 tread not found |
| 1967-72 C10 Fleetside short | 115 in | 188.5 in | by eye (about 79 in) | 71 in | 63.1 / 61.1 in | wheelbase and length: [Wikipedia](https://en.wikipedia.org/wiki/Chevrolet_C/K_(second_generation)); height and tread for 1967: [Over-Drive Magazine](https://over-drive-magazine.com/2024/03/31/1967-chevrolet-pickup-suburban-fact-sheet/), which lists 186-3/4 in length |
| 1968-72 Chevelle sport coupe | 112 in | 196.9 in (1969), 197.5 in (1970) | 75.4 in | 52.2 in (1969), 52.7 in (1970) | 60 / 59.9 in | 1969: [chevellestuff.net](https://www.chevellestuff.net/1969/misc/dimensions.htm); 1970: [auto-data.net](https://www.auto-data.net/en/chevrolet-chevelle-ii-sport-coupe-facelift-1970-5.7-turbo-fire-v8-270hp-57552). One shell is used for all five years |
| 1968-70 Charger | 117 in | 208 in | 76.7 in | 53 in | by eye (about 59.5 in) | sourced for 1969: [ultimatespecs.com](https://www.ultimatespecs.com/car-specs/Dodge/M12853/Charger-R-T-(XS29)-1969); no published tread found |
| 1967-72 F-100 Styleside short | 115 in | 191.3 in | by eye (about 79 in) | 70.9 in | 60.4 in (cab and chassis figure) | sourced for 1967: [fordification.com](https://alternatorparts.fordification.com/tech/dimensions.htm) |
| 1966-77 Bronco wagon | 92 in | 152.1 in | 68.5 in | 71.6 in | 57.4 in | length: [Over-Drive Magazine](https://over-drive-magazine.com/2023/06/02/1966-ford-bronco-fact-sheet/) (which lists 68.0 in width); the rest: [blueovaltrucks.com](https://www.blueovaltrucks.com/?p=14639) (which lists 151.5 in length) |
| 1968-72 Nova coupe | 111 in | 189.5 in | 72.5 in | 52.5 in | 59 / 59 in | sourced for 1970: [uniquecarsandparts.com.au](https://www.uniquecarsandparts.com.au/specifications/chevrolet/1970_chevrolet_nova) |
| 1970-74 Challenger hardtop | 110 in | 191.3 in | 76.1 in | 50.9 in | 59.7 / 61.6 in | sourced for 1970: [auto-data.net](https://auto-data.net/en/dodge-challenger-5.6-v8-275hp-42831). The 1973-74 bumper guards are drawn, but the length is not changed for them |
| 1969-72 K5 Blazer | 104 in | 177.5 in | 79 in | drawn at 70.9 in | C10 figures reused | wheelbase and length: [ck5.com](https://ck5.com/forums/resources/k5-blazer-specifications-1969-1979.9/updates); width: [ultimatespecs.com](https://www.ultimatespecs.com/car-specs/Chevrolet/122816/Chevrolet-Blazer-1969-250-4WD.html). The two pages disagree on height (68.7 and 72.8 in), so the model sits between them |
| 1972-75 D100 Sweptline short | 115 in | by eye (about 190 in) | by eye (about 79 in) | by eye (about 70 in) | by eye | wheelbase: [Dodge D series article](https://wikiland.org/wiki/Dodge_D_Series). No other published figure found |

C10 year changes (large rear window and side markers from 1968, blunter hood and new grille for 1969, egg-crate grille for 1971) follow the Wikipedia article above.

Charger year changes (undivided grille and round lamps for 1968, divided grille and long lamps for 1969, wraparound chrome loop for 1970) follow [Wikipedia](https://en.wikipedia.org/wiki/1969_Dodge_Charger) and photos. F-100 changes (reflectors from 1968, new grille for 1969, wraparound signals from 1970) follow [Wikipedia](https://en.wikipedia.org/wiki/Ford_F-Series_(fifth_generation)) and photos. Chevelle changes (honeycomb 1968 grille, straight bars for 1969, single lamps and round tail lamps for 1971-72) follow photos and [itstillruns.com](https://itstillruns.com/differences-between-1968-1969-chevelle-7577036.html). The 1971 Chevelle was not checked against a photo of that exact year, only the 1972.

Challenger grille and tail-lamp changes (1970, 1971, 1972-74) follow photos. The D100 article above gives a refreshed grille for 1974; the two D100 fronts follow photos of trucks whose exact year was not confirmed. The narrow 1968-69 Nova tail lamps were drawn without a photo to check against.

Rules: no manufacturer logos, badges, script or plate text on any body, and reference images never go in `public/`.
