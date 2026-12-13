# Factory manuals and parts catalogs we can read

Free, readable sources for factory specs, by make. Use these before vendor pages or forums. Record the manual, page and link next to every value (see `docs/specs/`).

How to read them from a cloud session:
- **chevy.oldcarmanualproject.com**: each page is an HTML wrapper around a scanned image (`images/<page>.jpg` or `.gif`). Download the image and read it; OCR (tesseract) is good enough to find pages, but read values off the image.
- **archive.org**: OCR text is at `https://archive.org/stream/<id>/<file>_djvu.txt`, where `<file>` is the exact (URL-quoted) file name from `https://archive.org/metadata/<id>`; use it to find pages only, because spec tables come out scrambled. For values, download the PDF from the item's mirror host (`d2` and `dir` in the metadata: `https://<d2>/<dir>/<file>.pdf`), render pages with `pdftoppm` and read the image. Only mirror hosts added to the environment's network allowlist work (ia800901, ia801500, ia801800 so far). Cite pages as `https://archive.org/details/<id>/page/n<PDF page - 1>`. "Lending" items can't be read.

## Chevrolet (chevy.oldcarmanualproject.com)

| Document | Covers | Link |
|---|---|---|
| 1948-51 Chevrolet Truck Shop Manual | 1948-51 trucks, all sections | https://chevy.oldcarmanualproject.com/1948_51truckshop/index.htm |
| 1954 Chevrolet Truck Shop Manual | 1954 trucks | https://chevy.oldcarmanualproject.com/shop/1954truck/index.html |
| 1955 Chevrolet Truck 2nd Series Shop Manual | 1955-2nd Task Force trucks | https://chevy.oldcarmanualproject.com/shop/1955truck2/index.htm |
| 1956 Supplement to the 1955 Truck Shop Manual | 1956 trucks | https://chevy.oldcarmanualproject.com/shop/1956sctsm/index.html |
| 1959 Chevrolet Truck Shop Manual Supplement | 1959 trucks | https://chevy.oldcarmanualproject.com/shop/1959trucksup/index.html |
| 1961 Chevrolet Truck Shop Manual Supplement | 1961 trucks | https://chevy.oldcarmanualproject.com/shop/1961ctsms/index.html |
| 1949-53 Passenger Car Shop Manual w/1954 Supplement | 1949-54 cars | https://chevy.oldcarmanualproject.com/shop/1949_53/index.htm |
| 1955 Passenger Car Shop Manual | 1955 cars (first small-block V8) | https://chevy.oldcarmanualproject.com/shop/1955/index.html |
| 1959-60 Passenger Car Shop Manual Supplement | 1959-60 cars | https://chevy.oldcarmanualproject.com/shop/1959_60/index.htm |
| 1957 Corvette Service Operations | 1957 Corvette | https://chevy.oldcarmanualproject.com/manuals/1957csoc/index.html |
| 1929-54 Master Parts & Accessories Catalog | GM part numbers, cars and trucks to 1954 | https://chevy.oldcarmanualproject.com/parts/1929_54/index.htm |
| 1929-57 Master Parts & Accessories Catalog | GM part numbers to 1957 | https://chevy.oldcarmanualproject.com/1929_57chevyparts/index.htm |
| 1958 Parts and Accessories Catalog | 1958 | https://chevy.oldcarmanualproject.com/parts/1958/index.htm |
| 1969 Chevrolet Truck Data Book | 1969 truck specs | https://chevy.oldcarmanualproject.com/data/1969-Chevrolet-Truck-Data-Book-1969-04-01/index.html |
| 1958 Rochester Carburetors and Fuel Injection | Rochester B, 2G, 4GC, FI | https://oldcarmanualproject.com/manuals/Carbs/Rochester/1958_Rochester_Carbs_And_Fuel_Inection/index.html |
| 1951 Rochester Model B and BC bulletin | Model B rebuild | https://oldcarmanualproject.com/manuals/Carbs/Rochester/B/index.htm |
| Rochester carburetor bulletins, pre-1960 | | https://chevy.oldcarmanualproject.com/carb/Rochester/index.htm |
| Wiring diagrams 1923-60 cars and trucks | | https://chevy.oldcarmanualproject.com/electrical/wiring/index.htm |

On archive.org (free text): 1965 Corvair chassis (`1965-chassis-shop-manual`), 1973 light duty truck specifications (`manualzilla-id-7384195`). Lending only, not readable: 1967 Chevrolet Truck Chassis Service Manual (`bwb_O5-MPX-018`).

Gap: no free factory manual found yet for 1960-64 or 1966-72 Chevrolet cars and C10s, Chevelle, Camaro, Nova.

## Ford (archive.org, free text)

| Document | Covers | archive.org id |
|---|---|---|
| 1959 Ford F-100 Shop Manual | 1959 F-100 | `1959-ford-f-100-shop-manual` |
| 1959 Ford Truck Shop Manual, engine section (223 six) | 1959 trucks | `Ford_223ci_1959_Ford_Truck_Shop_Manual_Engine_section_only_Demo20059` |
| 1966 Ford Cougar, Falcon, Fairlane and Mustang Shop Manual | 1966 | `1966-falcon-shop-manual` |
| 1967 Ford Cougar, Falcon, Fairlane and Mustang Shop Manual | 1967 | `1967shopmanual` |
| 1973 Ford Truck Shop Manual (procedures only; specs are in a separate Specifications Book) | 1973 F-series, Bronco | `1973-ford-truck-shop-manual-ford-motor-company` |
| 1975-76 Ford Car Shop Manual, Vol. I Chassis | 1975-76 cars | `ford19751976carshopmanualvolumevchassisfps36512676aocr532pages` |
| 1958 Ford Car and Truck Service Tools Catalog | tool numbers | `1958-ford-service-tools-catalog` |

Lending only: 1955 Ford Car Shop Manual, 1965 Ford and Mercury Shop Manual, 1966 Thunderbird, 1968 Ford and Mercury Truck Shop Manual, 1972 Ford Car Shop Manual vol. 5.

## Chrysler, Dodge, Plymouth (archive.org, free text)

| Document | Covers | archive.org id |
|---|---|---|
| 1957 Chrysler and Imperial Service Manual | 1957 Chrysler (Hemi/poly-era chassis) | `1957-chrysler-imperial-service-manual` |
| 1960 Chrysler and Imperial Service Manual | 1960 | `manualzilla-id-6026180` |
| 1964 Plymouth-Valiant Service Manual | 1964 Valiant (A-body) and full-size Plymouth; slant six, poly 318 and B/RB V8s (no LA engine), A-904 and A-727 TorqueFlite | `1964-plymouth-valiant-service-manual` |
| TM 9-808, 3/4-ton 4x4 Dodge (1944) | WC-series, ancestor of the Power Wagon | `TM9-808-nsia` |

Gap: no free factory Dodge truck (B/C, D100, Power Wagon) or Coronet/Charger manual found yet.

## Spec pages already used in plates

| Manual | Pages | Plate |
|---|---|---|
| 1948-51 Chevrolet Truck Shop Manual | 3-7 to 3-16, 4-5 to 4-8, 5-2 to 5-36, 6-47/48, 6-58 to 6-63, 7-13 | 3-1, 5-1, 5-2, 5-3, 6-1, 1-1, 7-1 |
| 1929-54 Chevrolet MPC | 200-201, 293, 296, 321, 385-386 | 3-1, 5-1, 5-2, 5-3, 6-1 |
| 1955 Chevrolet Passenger Car Shop Manual | 6-48, 6-89 to 6-92 | 1-2 (265) |
| 1966 Ford Shop Manual | 2-40/41, 3-49/50, 4-32/33, 7-82, 7-84, 8-109 to 8-113 | 5-4, 3-4, 4-2, 7-3, 1-3 (289) |
| 1964 Plymouth-Valiant Service Manual | 2-1, 2-2, 2-4, 21-25, 21-27, 21-30 | 3-5, 7-4 |
