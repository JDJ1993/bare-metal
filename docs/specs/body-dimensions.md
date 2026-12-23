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

## Built from the shared kit (Dec 2026)

These shapes come from `likeness-kit.js` and one record per year group in `likeness-chevy.js`, `likeness-ford.js` and `likeness-dodge.js`. Two figures split by a slash are front and rear tread, or the years named. "Filled in" means the size was interpolated from the years around it. Fact sheets named without a link are from over-drive-magazine.com. Do not quote any "by eye" or "filled in" number as a specification.

| Vehicle | Wheelbase | Length | Width | Height | Front / rear tread | Source |
|---|---|---|---|---|---|---|
| 1950-55 Advance Design 3100 (first-series 1955) | 116 in | 191.3 in without a rear bumper, 196.6 in with one | 74.5 in | 75.6 in | 56.75 / 61 in | wheelbase: [Wikipedia](https://en.wikipedia.org/wiki/Chevrolet_Advance_Design), which also lists both lengths as the shortest of their year groups; 191.25 in length, width and tread for 1953: [itstillruns.com](https://itstillruns.com/1953-chevrolet-c3100-pickup-specs-7512840.html); 196.6 in length, width and 56.5 / 61 in tread for 1950: [Ataman museum](https://www.atamanmuseum.com/?p=7384); height for 1947: [carsized.com](https://www.carsized.com/en-us/cars/chevrolet-3100-1947-2-door-pickup/) |
| 1955-59 Task Force step-side | 114 in | by eye | by eye | by eye | by eye | wheelbase: Wikipedia; the rest by eye |
| 1960-66 C10 Fleetside short | 115 in | 186.9 in | 78.75 in | 71.25 in | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Chevrolet_C/K_(first_generation)) (it flags the length as self-published) |
| 1973-75 C10 Fleetside short | 117.5 in | 191.5 in | by eye (about 79.6 in) | 69.8 in | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Chevrolet_C/K_(third_generation)) |
| 1973-75 K5 Blazer | 106.5 in | by eye (184.4 in) | by eye | by eye | by eye | by eye apart from the shared C10 front |
| 1950-54 Bel Air / 210 two-door | by eye | by eye | by eye | by eye | by eye | no fact sheet read |
| 1955-57 Bel Air hardtop | 115 in | 195.6 / 200 in (1955 / 1957) | 72.5 / 73.9 in | 60.4 / 59.9 in | 58 / 58.8 in | [1955](https://over-drive-magazine.com/2023/05/23/1955-chevrolet-full-size-cars-fact-sheet/); 1957 sheet from the same site; 1956 in between by eye |
| 1958-64 Impala and full-size | 117.5 in (1958), 119 in | 209.1 / 210.9 / 209.3 / 209.9 in (1958 / 59 / 61 / 64) | 77.7 / 79.9 / 78.4 / 79.6 in | 56.4 / 54.4 / 55.5 / 55.5 in | 58.8 / 58.8 in (1958), 60.3 / 59.3 in | [1961](https://over-drive-magazine.com/2022/07/20/1961-chevrolet-full-size-cars/), [1964](https://over-drive-magazine.com/2022/08/02/1964-chevrolet-full-size-cars/); 1958 and 1959 sheets from the same site; 1960, 1962 and 1963 filled in |
| 1965-68 Impala and full-size | 119 in | 213.1 / 213.2 / 214.7 in (1965 / 67 / 68) | 79.6-79.9 in | 54.1-54.4 in | 62.5 / 62.4 in | 1965, 1967 and 1968 sheets, Over-Drive Magazine; 1966 filled in |
| 1969-75 Impala and full-size | 119 in, then 121.5 in from 1971 | 215.9 in (1969), 220.9 in (1971 on) | 79.8 / 79.5 in | 53.5 in | by eye | [1969 sedan](https://www.ultimatespecs.com/car-specs/Chevrolet/M15185/Impala-IV-Sedan-1969), [1971 on](https://www.ultimatespecs.com/car-specs/Chevrolet/M5843/Impala-V); later bumper growth by eye |
| 1953-62 Corvette | 102 in | 167 / 168 / 177.2 in (1953-55 / 56-57 / 58-62) | 72.2 / 70.5 / 72.8 in | 48.5 in, top down | 57 / 59 in | [1953](https://over-drive-magazine.com/2022/08/25/1953-corvette-fact-sheet/); 1957 and 1960 sheets from the same site |
| 1963-67 Corvette coupe | 98 in | 175.3 in | 69.6 in | 49.8 in | 56.3 / 57 in | 1964 sheet, Over-Drive Magazine |
| 1968-75 Corvette coupe | 98 in | 182.1 in (1968) | 69.2 in | 47.8 in | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Corvette_C3); 1973-75 length by eye |
| 1959-60 El Camino | 119 in | 210.9 in | 79.9 in | 56.4 in | 60.3 / 59.3 in | 1959 sheet, Over-Drive Magazine |
| 1964-67 Chevelle and El Camino | 115 in | 193.9 / 197 in (1964 / 1966) | 74.6 / 75 in | 54.0 / 51.9 in (El Camino 54.1 / 54.6) | 58 / 58 in | [1964](https://over-drive-magazine.com/2023/09/18/1964-chevrolet-mid-size-cars-fact-sheet/); 1966 sheet from the same site |
| 1968-72 El Camino | 116 in | 208 in | 75.4 in | 54.4 in | 60 / 59.8 in | [1970](https://over-drive-magazine.com/2024/02/23/1970-chevrolet-mid-size-cars-fact-sheet/); length: Wikipedia |
| 1973-75 Chevelle and El Camino | 112 / 116 in | about 5 in over 1972 | about 1 in over 1972 | by eye | by eye | [uniquecarsandparts.com.au](https://www.uniquecarsandparts.com.au/car_info_chev_chevelle_gen3) and Wikipedia |
| 1962-67 Chevy II | 110 in | 182.9 / 183.1 in (1964 / 1966) | 70.8 / 71.3 in | 54 / 52.8 in | 56.8 / 56.3 in | [1964](https://over-drive-magazine.com/2024/11/21/1964-chevrolet-chevy-ii-fact-sheet/); 1966 sheet from the same site |
| 1973-75 Nova | 111 in | by eye | by eye | about 52.5 in | by eye | wheelbase: Wikipedia |
| 1970-75 Camaro | 108 in | 188 in (1970), 7 in longer for 1974 | 74.4 in | 50.5 in | 61.3 / 60 in | [1970](https://over-drive-magazine.com/2024/06/21/1970-chevrolet-camaro-fact-sheet/); 1974 growth: Wikipedia |
| 1950-52 F-1 | 114 in | 188.8 in | 75.94 in | 75.63 in | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Ford_F-Series_(first_generation)) |
| 1953-56 F-100 | 110 in | 189.1 in | listed as 71.3 in, drawn at 76 in | 75.3 in | 60.6 / 60 in | [auto-data.net](https://www.auto-data.net/en/ford-f-series-f-100-ii-4.5-272-v8-167hp-40397); the listed width looked too narrow against photos |
| 1957-66 F-100 Styleside short | 110 in (1957-60), 114 in (1961-64), 115 in (1965-66) | by eye | by eye | by eye | by eye | wheelbases: auto-data.net and [Wikipedia](https://en.wikipedia.org/wiki/Ford_F-Series_(fourth_generation)) |
| 1973-75 F-100 Styleside short | by eye (116.8 in) | by eye | by eye | by eye | by eye | no figure read; no source line should quote these numbers |
| 1955-58 Fairlane | 115.5 / 118 in | 198.5 / 207.7 in (1955 / 1957) | 75.9 / 79 in | 60.1 / 56.2 in | 58 / 56, 59 / 56.4 in | [1955](https://over-drive-magazine.com/2025/08/25/1955-ford-cars-fact-sheet/); 1957 sheet from the same site; 1958 uses the 1957 size |
| 1959-64 Galaxie and full-size | 118 in (1959), 119 in | 208 / 213.7 / 209.9 / 209.9 in (1959 / 60 / 61 / 63) | 76.6 / 81.5 / 79.9 / 79.9 in | 56 / 54.5 / 55.5 / 55.5 in | 59 / 56.4 in (1959), 61 / 60 in | [1960](https://over-drive-magazine.com/2025/06/30/1960-ford-full-size-cars-fact-sheet/); 1959, 1961 and 1963 sheets from the same site; 1962 and 1964 filled in |
| 1965-68 Galaxie | 119 in | 210 / 213 in (1965 / 1967) | 77.3 / 79 in (1967 drawn at 78) | 54.7 in | 62 / 62 in | 1965 and 1967 sheets, Over-Drive Magazine; 1966 and 1968 filled in |
| 1969-74 Galaxie | 121 in | by eye | by eye | by eye | by eye | wheelbase: Wikipedia |
| 1957-59 Ranchero | 116 / 118 in | by eye | car width | by eye | car figures | wheelbases: Over-Drive Magazine 1957 sheet and Wikipedia |
| 1960-75 Ranchero | 109.5 to 118 in | by eye | by eye | by eye | car figures | car figures adapted by eye |
| 1955-57 Thunderbird | 102 in | 175.3 in (1955), 181.4 in by eye (1957) | 70.3 in | 52.2 in | 56 / 56 in | [1955](https://over-drive-magazine.com/2024/09/26/1955-ford-thunderbird-fact-sheet/) |
| 1958-63 Thunderbird | 113 in | 205.3 / 205 in | 76.9 / 75.9 in | 52.5 in | 60 / 57, 61 / 60 in | 1959 and 1961 sheets, Over-Drive Magazine |
| 1964-66 Thunderbird | 113.2 in | by eye | by eye | by eye | 1961 figures reused | wheelbase: Wikipedia |
| 1967-71 Thunderbird | 115 in | 206.9 in | 77.2 in | 52.8 in | by eye | Wikipedia and [vehiclesizes.com](https://vehiclesizes.com/cars/ford/thunderbird/thunderbird-v-coupe-1967/) |
| 1972-75 Thunderbird | 120.4 in | up to about 225 in | 79.7 in | by eye | by eye | Wikipedia (sixth generation) |
| 1962-65 Fairlane | 115.5 / 116 in | 197 / 199 in (1962 / 1965) | 73.8 in | 54.8 in | 57 / 56 in | [1965](https://over-drive-magazine.com/2024/09/13/1965-ford-fairlane-fact-sheet/); 1962: Wikipedia |
| 1966-71 Fairlane and Torino | 116 / 117 in | 197 / 201.1 / 206.2 in (1966 / 68 / 70) | 74 / 74 / 76.7 in | 54.3 / 53.5 / 52.3 in (fastback 51.1) | 58 / 58, 58.8 / 58.9, 60.5 / 60 in | [1967](https://over-drive-magazine.com/2023/01/24/1967-ford-fairlane-fact-sheet/), [1969](https://over-drive-magazine.com/2023/02/01/1969-ford-fairlane-torino-fact-sheet/); 1970 sheet from the same site |
| 1972-75 Torino | 114 in | 212-222 in listed; drawn at 207-212 in | 79-80 in | by eye | by eye | wheelbase: Wikipedia; size range: [conceptcarz.com](https://www.conceptcarz.com/s11713/ford-torino.aspx) |
| 1960-65 Falcon | 109.5 in | 181.2 in | 70.3 in | 54.5 in | 55 / 54.5 in | [1960](https://over-drive-magazine.com/2026/11/25/1960-ford-falcon-fact-sheet/); 1964-65 shell reuses it |
| 1966-70 Falcon | by eye | by eye | by eye | by eye | by eye | only an Australian listing found, so treated as unsourced |
| 1967-68 Mustang hardtop | 108 in | 183.6 in | by eye | 51.6 in | 58.5 / 58.5 in | [1968](https://over-drive-magazine.com/2023/07/31/1968-ford-mustang-fact-sheet/) |
| 1969-73 Mustang fastback | 108 / 109 in | 187.4 / 187.5 in | by eye (1971 is 3 in wider) | 50.3 / 50.6 in | 58.5 / 58.5, 61.5 / 60 in | 1969 and 1971 sheets, Over-Drive Magazine |
| 1950-53 Dodge B-series | 108 in | by eye | by eye | by eye | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Dodge_B_series) |
| 1954-60 Dodge C-series and D100 | by eye (108 in) | by eye | by eye | by eye | by eye | no figure found |
| 1961-71 D100 Sweptline | by eye (114 in short bed) | by eye | by eye | by eye | by eye | [Wikipedia](https://en.wikipedia.org/wiki/Dodge_D100) gives only the 8 ft bed wheelbases (122 and 128 in) |
| Flat-fender Power Wagon | 126 in | by eye | by eye | by eye | by eye | wheelbase: Wikipedia. **No usable photo found**, drawn from descriptions |
| 1950-54 Coronet | 123.5 in (1950-52), 119 in by eye | by eye | 74 in (1950-52) | by eye | by eye | Wikipedia |
| 1955-59 Coronet | 120 / 122 in | 212.1 / 212.2 in (1955 / 1957) | 74.5 / 74.6 in listed (1957 drawn at 78) | 60.3 / 56.6 in | 58.9 / 59.1, 60.9 / 59.7 in | [1955](https://over-drive-magazine.com/2026/02/27/1955-dodge-fact-sheet/); 1957 sheet from the same site; 1958-59 by eye |
| 1965-70 Coronet and Super Bee | 117 in | 204.2 / 203 / 206.6 in (1965 / 66 / 68) | 75 / 76.4 / 76.7 in | 54.2 / 52.8 / 53 in | 59.5 / 58.5 to 59.2 in | [1965](https://over-drive-magazine.com/2025/03/25/1965-dodge-mid-size-car-fact-sheet/); 1966 and 1969 sheets from the same site |
| 1971-74 Coronet sedan | 118 in | 207 in (1971) | 77.7 in | 53.8 in | 59.7 / 61.6 in | 1971 sheet, Over-Drive Magazine; 1973-74 length by eye |
| 1975 Coronet coupe | 115 in | 213.8 in | 77.4 in | 52.6 in | by eye | Wikipedia |
| 1960-62 Dart | 118 in, 116 in (1962) | 208.6 / 209.4 / 202 in | 78 / 78.7 / 76.6 in | 54.8 / 54.8 / 54 in | 61.5 / 60.1, 59.4 / 57.5 in | 1960 and 1961 sheets, Over-Drive Magazine; [1962](https://over-drive-magazine.com/2023/10/11/1962-dodge-mid-size-cars-fact-sheet/) |
| 1963-75 Dart | 111 in | 196.3 / 195.4 / 196.2 in (1963 / 67 / 70) | 70.8 / 69.7 in | 53.1 / 52.8 / 53 in | 55.9 / 55.6, 57.4 / 55.6 in | 1963: [motor-car.net](https://www.motor-car.net/dodge/item/26464-dodge-dart-1963-1966); 1967 and 1970 sheets, Over-Drive Magazine; 1973-75 length by eye |
| 1960-64 Polara | 122 in (1960-61), 116 in (1962), 119 in (1963-64) | 212.6 / 212.5 / 202 / 208.1 in | 78 / 78.7 / 76.6 / 76.5 in | 54.9 / 54.9 / 54 / 53.9 in | 61 / 59.7 to 59.5 / 57.5 in | [1963](https://over-drive-magazine.com/2023/11/13/1963-dodge-mid-size-cars-fact-sheet/) and the Dart sheets above |
| 1965-68 Polara | 122 in (1968); 121 in by eye for 1965-67 | 219 in (1968) | 80 in | 55.1 in | 62 / 60.7 in | 1968: [uniquecarsandparts.com.au](https://www.uniquecarsandparts.com.au/specifications/dodge/1968_dodge_polara_hardtop). **No photo of a U.S. 1967 or 1968 car found** |
| 1969-73 Polara | 122 in | about 220 in | about 79 in | by eye | by eye | Wikipedia |
| 1966-67 Charger | 117 in | 203.6 in drawn (203 in listed) | 76.4 in listed, drawn at 75.3 | 53 in | 59.5 / 58.6 in | 1966 sheet, Over-Drive Magazine |
| 1971-74 Charger and Super Bee | 115 in | 205.4 in (1971), 212.7 in (1974) | 76.9 / 77.1 in | 52.6 / 53 in | 59.7 / 62 in | 1971 sheet, Over-Drive Magazine; 1974: [encycarpedia.com](https://encycarpedia.com/dodge/74-charger-360-v8-coupe) |
| 1975 Charger | 115 in | 218 in | 78 in | by eye | by eye | [conceptcarz.com](https://www.conceptcarz.com/s30179/dodge-charger.aspx) |

Grille, lamp and trim changes by year follow photos and Wikipedia's year-by-year notes. One body style is drawn per line, usually the two-door hardtop, whatever trim is picked. Pickups are drawn with the short bed. Bel Air years from 1958 on use the Impala shell with plainer trim, although from 1971 on many were sold as sedans. The 1950-54 Chevrolet, 1953-54 Coronet, 1966-70 Falcon, 1954-71 Dodge pickup and 1973-75 F-100 shapes are the least certain sizes.

## Year changes on the hand-built shapes

Advance Design year changes:

- **Sourced:** vent windows from 1951; five-bar grille and two-pane windshield through 1953, crossbar grille and one-piece windshield from 1954; angled bed rails before 1954, flat after; round tail lamps from 1954; torque tube through 1954, open driveshaft in 1955 ([Wikipedia](https://en.wikipedia.org/wiki/Chevrolet_Advance_Design)). Driver-side cowl vent last used in 1950; 1952 bumpers and hubcaps painted gray and no rear bumper offered ([spotter's guide](https://hotrod.gregwapling.com/chev-trucks-47-55/advance-design-spotters-guide.html)).
- **Conflict:** that guide says parking lamps first appeared in 1954, but photos of 1951 trucks show small lamps at the top corners of the five-bar grille. They are drawn as in the photos.
- **By eye from photos:** all panel curves, the split of front and rear overhang, box height, grille bar spacing, lamp positions, the single left tail lamp before 1954, and the battery and master cylinder positions under the floor. A chrome grille, a rear bumper (except 1952) and the plain rear window without corner windows are drawn on every year, although some were options. The 3600 and 3800 are drawn as a 3100. Door handles do not change by year, and 1955 reuses the 1954 body.

C10 year changes (large rear window and side markers from 1968, blunter hood and new grille for 1969, egg-crate grille for 1971) follow the Wikipedia article above.

Charger year changes (undivided grille and round lamps for 1968, divided grille and long lamps for 1969, wraparound chrome loop for 1970) follow [Wikipedia](https://en.wikipedia.org/wiki/1969_Dodge_Charger) and photos. F-100 changes (reflectors from 1968, new grille for 1969, wraparound signals from 1970) follow [Wikipedia](https://en.wikipedia.org/wiki/Ford_F-Series_(fifth_generation)) and photos. Chevelle changes (honeycomb 1968 grille, straight bars for 1969, single lamps and round tail lamps for 1971-72) follow photos and [itstillruns.com](https://itstillruns.com/differences-between-1968-1969-chevelle-7577036.html). The 1971 Chevelle was not checked against a photo of that exact year, only the 1972.

Challenger grille and tail-lamp changes (1970, 1971, 1972-74) follow photos. The D100 article above gives a refreshed grille for 1974; the two D100 fronts follow photos of trucks whose exact year was not confirmed. The narrow 1968-69 Nova tail lamps were drawn without a photo to check against.

Rules: no manufacturer logos, badges, script or plate text on any body, and reference images never go in `public/`.
