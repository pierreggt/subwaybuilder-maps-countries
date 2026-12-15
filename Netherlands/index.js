(function () {
    const api = window.SubwayBuilderAPI;
    const LOG = '[Netherlands Mod]';
    if (!api) { console.error(LOG, 'SubwayBuilderAPI not found!'); return; }

    const t = api.utils.i18n.create({
        en: {
            name: 'Nederland - The Netherlands',
            description: 'Map of the entire Netherlands (European part -- Amsterdam, Rotterdam, The Hague, Utrecht, Eindhoven, Groningen, Tilburg, Almere, Breda, Nijmegen, Maastricht...). Built from the CBS Vierkantstatistieken 100m population grid, the BAG national building/address registry, LISA municipal employment data, and the CBS 85481NED commute matrix. Airports (Schiphol using real origin-destination traffic, not total hub traffic), universities, university hospitals, Zuidas Amsterdam and the Port of Rotterdam included as special demand points. Note: no open address-level establishment register exists for the Netherlands -- jobs are anchored on real LISA municipal totals disaggregated onto BAG buildings, not individually snapped establishments, so the workplace side is coarser than the residential side.',
            notification: 'Welcome to the Netherlands!\n\nIf the map is blank, make sure run_mac-linux.sh (or run_windows.bat) is running from the mod folder. Keep the terminal window open, then restart the game.\n\nPress Ctrl + Shift + R (Cmd + Option + R on Mac) from the main menu to load mods.\n\nIMPORTANT: this map has no ocean depth data -- please uncheck "Ocean Foundations Depth" in the Layers panel, otherwise water will render as plain background color instead of blue.\n\nThis is by far the largest map in this creator\'s collection (7.1 million buildings) -- 3D building foundations are disabled entirely to keep memory usage manageable; if the game still runs low on memory on your machine, try closing other apps before loading this one.\n\nEnjoy, and report anything that looks off!'
        },
        fr: {
            name: 'Nederland - Pays-Bas',
            description: 'Carte de l\'ensemble des Pays-Bas (partie europeenne -- Amsterdam, Rotterdam, La Haye, Utrecht, Eindhoven, Groningue, Tilburg, Almere, Breda, Nimegue, Maastricht...). Construite a partir de la grille de population CBS Vierkantstatistieken 100m, du registre national des batiments/adresses BAG, des donnees d\'emploi municipales LISA, et de la matrice de trajets domicile-travail CBS 85481NED. Aeroports (Schiphol utilise le trafic origine-destination reel, pas le trafic total du hub), universites, hopitaux universitaires, Zuidas Amsterdam et le port de Rotterdam inclus comme points de demande speciaux. Note : il n\'existe pas de registre d\'etablissements ouvert a l\'adresse pres pour les Pays-Bas -- les emplois sont ancres sur de vrais totaux municipaux LISA desagreges sur les batiments BAG, pas des etablissements individuellement localises, donc le volet emploi est moins fin que le volet residentiel.',
            notification: 'Bienvenue aux Pays-Bas !\n\nSi la carte est vide, verifiez que run_mac-linux.sh (ou run_windows.bat) tourne depuis le dossier du mod. Gardez le terminal ouvert, puis redemarrez le jeu.\n\nUtilisez Ctrl + Shift + R (Cmd + Option + R sur Mac) depuis le menu principal.\n\nIMPORTANT : cette carte n\'a pas de donnees de profondeur oceanique -- decochez "Profondeur du fond oceanique" dans le panneau Calques, sinon l\'eau s\'affichera en gris uni au lieu de bleu.\n\nC\'est de loin la plus grosse carte de ce createur (7,1 millions de batiments) -- les fondations 3D des batiments sont totalement desactivees pour garder une consommation memoire raisonnable ; si le jeu manque quand meme de memoire sur ta machine, ferme d\'autres applications avant de charger cette carte.\n\nBon jeu, et signalez tout ce qui vous semble bizarre !'
        }
    });

    api.registerCity({
        name: t('name'),
        code: 'NLD',
        country: 'NL',
        description: t('description'),
        population: 18130208,
        initialViewState: { zoom: 7, latitude: 52.1, longitude: 5.4, bearing: 0 }
    });

    api.cities.registerTab({ id: 'netherlands', label: 'Netherlands', cityCodes: ['NLD'] });

    api.map.setTileURLOverride({
        cityCode: 'NLD',
        tilesUrl: 'http://127.0.0.1:8102/NLD/{z}/{x}/{y}.mvt',
        // foundationTilesUrl deliberately omitted: this map has 7.1M buildings
        // (by far the largest in this project), and 3D building foundation
        // geometry pushed memory usage high enough to crash the game on
        // lower-spec machines. The game already defaults "Building
        // Foundations" to hidden in the Layers panel, but not shipping the
        // tileset at all guarantees it's never fetched regardless of that
        // default. Players lose 3D foundation depth (barely visible at
        // country zoom anyway), in exchange for a meaningfully lighter map.
        maxZoom: 15
    });

    api.cities.setCityDataFiles('NLD', {
        buildingsIndex: '/data/NLD/buildings_index.bin.gz',
        demandData: '/data/NLD/demand_data.json.gz',
        roads: '/data/NLD/roads.geojson.gz',
        runwaysTaxiways: '/data/NLD/runways_taxiways.geojson.gz'
        // oceanDepthIndex/oceanDepthContours deliberately omitted: this build
        // used create_ocean_foundations=False (avoids the depot bathymetry
        // perf bug on complex coastlines -- Waddenzee, IJsselmeer, Zeeland
        // deltas, canals). See CLAUDE.md. Players must uncheck "Ocean
        // Foundations Depth" in the Layers panel (see notification text
        // above) -- no mod-side fix exists for this.
    });

    api.map.setLayerOverride({
        layerId: 'parks-large',
        sourceLayer: 'landuse',
        filter: ['in', ['get', 'kind'], ['literal',
            ['park','garden','nature_reserve','grass','cemetery','golf_course',
             'forest','wood','meadow','village_green','recreation_ground','pitch','zoo','allotments']]]
    });

    api.map.setLayerOverride({
        layerId: 'airports',
        sourceLayer: 'landuse',
        filter: ['==', ['get', 'kind'], 'aerodrome']
    });

    api.hooks.onCityLoad(function(cityCode) {
        if (cityCode === 'NLD') api.ui.showNotification(t('notification'), 'info');
    });

    console.log(LOG, 'Netherlands mod loaded successfully!');
})();
