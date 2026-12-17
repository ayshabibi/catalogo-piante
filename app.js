const plantGroups = [
  {
    category: "Aromatiche",
    page: 1,
    names: [
      "rosmarinus lavandulaceus capri",
      "Rosmarino officinale prostrato",
      "rosmarinus offic. majorcan pink",
      "Salvia argentea",
      "Salvia icterina",
      "Salvia comune tricolor",
      "Origanum vulgare",
      "Origanum majorana",
      "Origanum Rosenkuppel",
      "Origanum virens",
      "origanum dictamnus",
      "Thymus vulgaris",
      "Thymus serpyllum",
      "Helichrysum italicum",
      "Helichrysum silver moon",
      "Perovskia atriplicifolia",
      "Santolina chamaecyparissus",
      "santolina etrusca",
      "artemisia absinthium",
      "capparis spinosa",
      "Aloe vera",
      "Lippia citrodora (CITRONELLA, VERBENA)",
      "melissa officinale",
      "Mentha aquatica",
      "Phlomis fructicosa",
      "Phlomis russeliana",
      "phlomis purpurea",
      "salvia officinale",
      "Timo serpillo",
      "timo longicaulis",
      "Verbena strisciante",
      "artemisia arbotanum",
      "artemisia powis castle",
      "artemisia silver lining",
      "artemisia stelleriana morris",
      "Rosmarinus officinalis",
      "Salvia pomifera",
      "Salvia candelabrum",
      "Salvia canariensis"
    ]
  },
  {
    category: "Arbusti e fioriture",
    page: 1,
    names: [
      "santolina africana",
      "pittosporum tenuifolium dark diva",
      "pittosporum tenuifolium irene patterson",
      "pittosporum tenuifolium kohuhu",
      "pittosporum tenuifolium tahwiwi gold",
      "myrtus communis ssp tarentina",
      "centaurea cineraria velvet",
      "Jasminum officinale",
      "Bougainvillea pink",
      "Calicanto - Chimonanthus florida",
      "carpobrotus edulis",
      "cornus sanguinea",
      "Festa glauca Ucthe",
      "Schinus molle",
      "Gazania rigens",
      "Aenium urbicim Schwartzkopf",
      "Ligustrum",
      "Ballota pseudodictamnus",
      "buddleja davidii nanho blue",
      "buddleja davidii summer beauty",
      "buddleja davidii",
      "buddleja davidii harlequin",
      "alyogyne huegelii",
      "athyrium filix femina",
      "athyrium niponicum burgundy lace",
      "caragana arborescens",
      "thumbalgia violacea",
      "Alocasia orecchio d’elefante",
      "Echeveria",
      "ECHIUM candicans",
      "ERIGERON karvinskianus",
      "escheveria curly",
      "escheveria rubra",
      "escheveria",
      "hypericum hidcote",
      "sterlizia nicolai",
      "Calycothome villosa, Link - Sparzio Spinoso",
      "Handroanthus impetiginosus",
      "Handroanthus chrisotricus",
      "Tecoma x smithii",
      "Cyathea sp. Ecuador grande",
      "Cyathea sp. Ecuador",
      "Cyathea cooperi",
      "Cyathea tomentosissima",
      "Cyathea lunulata",
      "Dicksonia antarctica",
      "Dicksonia fibrosa",
      "Cheniella corymbosa",
      "Bauhinia variegata",
      "Bauhinia hookeri",
      "Lagerstroemia speciosa",
      "Inga edulis",
      "Musa sp. (probabilmente zifui)",
      "Acacia cardiophylla",
      "Acacia elongata",
      "Acacia brachybotrya",
      "Acacia mearnsii",
      "Acacia macradenia",
      "Acacia lasiocarpa",
      "Acacia retinoides",
      "Acacia rigens",
      "Acacia colei colei",
      "Acacia claire de lune",
      "Acacia covenyi",
      "Acacia lanigera",
      "Tibouchina alpestris",
      "tibouchina sp Bolivia",
      "Tibouchina laxa",
      "Tibouchina mutabilis",
      "Meriania nobilis",
      "Meriania hernandoi",
      "Cistus heterophyllus",
      "Cistus creticus",
      "Cistus albidus",
      "Cistus salvifolium",
      "Cistus symphytifolius",
      "Cistus ladanifer",
      "Cistus populifolius",
      "Citus incanus",
      "Teline stenopetala",
      "Teline microphylla",
      "Teline maderensis",
      "Adenocarpus foliosus",
      "Genista aetnensis",
      "Hypericun empetrifolius",
      "Hypericum canariense",
      "Hypericum sp Laos",
      "Ptilostemon chamapeuce",
      "Argyrocytisus battandieri",
      "Retama monosperma",
      "Arum apulum (Carano) P. C. Boyce gigaro pugliese"
    ]
  },
  {
    category: "Aromatiche",
    page: 2,
    names: [
      "stachys lanata o byzantina",
      "PELARGONIUM CITRIODORUM",
      "PELARGONIUM HORT. RADULA",
      "PELARGONIUM ROYAL OAK"
    ]
  },
  {
    category: "Bulbi",
    page: 2,
    names: [
      "Agapanthus pitchoune white",
      "Agapanthus viola",
      "Agapanthus hybrid Bucaneer",
      "Iris",
      "Iris acquatica"
    ]
  },
  {
    category: "Arbusti e fioriture",
    page: 2,
    names: [
      "CISTUS hybridus (C. corbariensis)",
      "Cistus ALBIDUS",
      "Cistus SALVIIFOLIUS",
      "Gaura lindheimerii alba",
      "Gaura lindheimerii sisiyou pink",
      "Gaura lindheimerii red color",
      "Gaura lindheimerii crimson butterflies",
      "Gaura lindheimerii rosy jane",
      "Pittosporo nano",
      "Pittosporo tobira",
      "Eleagnus ebbingei",
      "Eugenia new port",
      "Eugenia myrtifolia",
      "Myrtus communis",
      "PHORMIUM",
      "PHORMIUM tenax Variegatum",
      "PHORMIUM tenax Rainbow Queen",
      "PHORMIUM tenax Atropurpureum",
      "ABELIA x grandiflora 'Prostata'",
      "ABELIA 'Edward Goucher'",
      "Cineraria maritima",
      "Centaurea cineraria",
      "Senecio - Brachyglottis greyi",
      "Senecio viravira",
      "Lantana camara",
      "Lantana sellowiana",
      "Lantana sellowiana alba",
      "Lantana sellowiana lutea"
    ]
  },
  {
    category: "Arbusti e fioriture",
    page: 3,
    names: [
      "Aster marina",
      "Asteriscus Maritimus",
      "Vinca Maior",
      "Vinca Minor",
      "Echium fastuosum",
      "Trachelospermum jasminoides",
      "jasminum nudiflorum",
      "Ginestra",
      "Teucrum fruticans",
      "Bosso - buxus",
      "Pistacia lentiscus",
      "Ligustro",
      "Alloro - Laurus nobilis",
      "Arbutus unedo",
      "Allium millenium",
      "Allium Giganteum",
      "Allium neapolitanum",
      "ALTHAEA ROSEA",
      "ALTHAEA ROSEA MARS MAGIC",
      "ALTHAEA ROSEA NIGRA",
      "ALTHAEA ROSEA BLACKNIGHT",
      "ALTHAEA PALLIDA",
      "ALTHAEA PLENA CHATERS RED",
      "ALTHAEA PLENA CHATERS YELLOW",
      "ALTHEA OFFICINALIS",
      "ALTHEA PLENA CHATERS PINK",
      "LUNARIA ANNUA",
      "Bougainvillea purple",
      "Amelopsis veitchii",
      "Lonicera caprifolium",
      "LUPINUS **"
    ]
  },
  {
    category: "Alberelli",
    page: 4,
    names: [
      "Acero rosso giapponese",
      "Calicanto - Chimonanthus praecox (L.)",
      "CALLISTEMON rigidus",
      "Nandina Domestica",
      "Acacia dealbata",
      "Acacia retinodes",
      "Celtis tournefortii",
      "Juniperus drupacea",
      "Juniperus oxycedrus",
      "Liquidambar orientalis",
      "Melia azederach",
      "Pistacia atlantica",
      "Pistacia terebinthus",
      "Pyrus persica",
      "Pyrus syriaca",
      "Quercus ilex",
      "Quercus ilex ballota",
      "Quercus suber",
      "Quercus suber occidentalis",
      "Tamarix africana",
      "Tamarix canariensis",
      "Prunus serrulata",
      "Prunus mume",
      "Ficus carica",
      "Punica granatum",
      "Citrus limon",
      "Citrus sinensis",
      "Prunus dulcis",
      "Prunus armeniaca",
      "Prunus persica",
      "Prunus avium",
      "Prunus cerasus",
      "Malus domestica",
      "Pyrus communis",
      "Cydonia oblonga",
      "Juglans regia",
      "Castanea sativa",
      "Corylus avellana",
      "Pistacia vera",
      "Eriobotrya japonica",
      "Ziziphus jujuba",
      "Diospyros kaki",
      "Morus alba",
      "Morus nigra",
      "Cercis siliquastrum",
      "Acer palmatum",
      "Magnolia grandiflora"
    ]
  },
  {
    category: "Graminacee e struttura",
    page: 4,
    names: [
      "Stipa tenuissima",
      "Calamagrostis Avalanche",
      "Carex Buchananii",
      "Ammophila Arenaria",
      "FESTUCA blauglut",
      "PANICUM virgatum",
      "Pennisetum alope hameln",
      "Dasylirion serratifolium",
      "Dasylirion longissimum",
      "Yucca rostratum",
      "Yucca filamentosa",
      "Washingtonia robusta",
      "Chamaerops humilis",
      "Agave americana",
      "Agave montana"
    ]
  },
  {
    category: "Graminacee e struttura",
    page: 1,
    names: [
      "calamagrostis brachytricha",
      "calamagrostis karl foerster",
      "calamagrostis overdam",
      "carex brunnea jubilo",
      "carex hachijoensis maxigold",
      "Carex Milk Chocolate",
      "Carex Oshimensis Evergold",
      "Carex Oshimensis Evergreen",
      "Carex Testacea",
      "carex testacea prairefire",
      "cortaderia rosea",
      "cortederia selloana",
      "cortaderia selloana goldengoblin",
      "festuca glauca intense",
      "festucaglauca azurit",
      "Pennisetum alopecuroides cassian",
      "Pennisetum alopecuroides japonicum",
      "Pennisetum Alopecuroides Little Bunny",
      "pennisetum alopecuroides moudry",
      "Pennisetum Alopecuroides RedHead",
      "pennisetum alopecuroides viridescens",
      "pennisetum karley rose",
      "pennisetum setaceum rubrum",
      "pennisetum villosum",
      "Pennisetum orientale Karleyrose",
      "aeonium urbicum",
      "agave americana variegata",
      "agave parryi",
      "dwarf yucca",
      "Stipa_austroitalica"
    ]
  },
  {
    category: "Zone umide",
    page: 4,
    names: [
      "Caltha palustris",
      "Canna Tropicanna - Durban",
      "Canna Wyoming",
      "Canna Yellow King Humbert",
      "Adiantum Pedatum",
      "ATHYRIUM FILIX FEMINA",
      "Petasites Officinalis- farfaccio maggiore",
      "matteuccia struthiopteris",
      "Juncus ensifolius",
      "ammophila arenaria",
      "Salix babylonica"
    ]
  },
  {
    category: "Karesansui",
    page: 4,
    names: [
      "Juniperus horizontalis"
    ]
  },
  {
    category: "Karesansui",
    page: 5,
    names: [
      "Juniperus communis",
      "Juniperus chinensis",
      "Juniperus chinensis blu alps",
      "Juniperus squamoso blue star",
      "Juniperus blue carpet",
      "Sedum pachyclados",
      "Sedum rubrotinctum",
      "Sempervivum tectorum"
    ]
  },
  {
    category: "Camminamenti",
    page: 5,
    names: [
      "dichondra repens"
    ]
  },
  {
    category: "Arbusti e fioriture",
    page: "",
    names: [
      "Red robin",
      "Viburnum Tinus"
    ]
  },
  {
    category: "Graminacee e struttura",
    page: "",
    names: [
      "muhlenbergia capillaris",
      "Muhlenbergia reverchioni",
      "Miscanthus Flamingo",
      "miscanthus memory",
      "miscanthus morning light",
      "miscanthus nepalensis shikola dorata",
      "miscanthus sinensis adagio",
      "miscanthus sinensis cut one",
      "miscanthus sinensis ferner osten",
      "miscanthus sinensis flamingo",
      "miscanthus sinensis ghana",
      "miscanthus sinensis gnome",
      "miscanthus sinensis gold bar",
      "miscanthus sinensis gracillimus",
      "miscanthus sinensis graziella",
      "miscanthus sinensis kleine silberspinne",
      "Miscanthus sinensis KleinFontane",
      "miscanthus sinensis malepartus",
      "miscanthus sinensis memory",
      "miscanthus sinensis morning light",
      "miscanthus sinensis purple fall",
      "miscanthus sinensis purpurascens",
      "miscanthus zebrato",
      "Agave Victoriae Reginae",
      "Agave attenuata Salm-Dyck"
    ]
  },
  {
    category: "Alberelli",
    page: "",
    names: [
      "Cupressus arizonica",
      "Cupressus funebris",
      "Cupressus macrocarpa",
      "Cupressus sempervirens",
      "Cupressus torulosa",
      "Abies alba",
      "Abies amabilis",
      "Abies balsamea",
      "Abies cephalonica",
      "Abies concolor",
      "Abies delavayi",
      "Abies firma",
      "Abies fraseri",
      "Abies grandis",
      "Abies homolepis",
      "Abies lasiocarpa",
      "Abies magnifica",
      "Abies mariesii",
      "Abies nordmanniana",
      "Abies pindrow",
      "Abies procera",
      "Abies recurvata",
      "Abies religiosa",
      "Abies sachalinensis",
      "Abies sibirica",
      "Abies spectabilis",
      "Abies squamata",
      "Abies veitchii",
      "Abies veitchii sikokiana",
      "Pinus halepensis",
      "Pinus sylvestris",
      "Pinus pinaster",
      "Pinus pinea",
      "Pinus nigra",
      "Pinus nigra laricio",
      "Pinus mugo",
      "Pinus cembra",
      "Pinus roxburghii",
      "Pinus sabiniana",
      "Pinus serotina",
      "Pinus strobus",
      "Pinus stropus pendula",
      "Pinus tabuliformis",
      "Pinus taeda",
      "Pinus aristata",
      "Pinus banksiana",
      "Pinus bungeana",
      "Pinus contorta",
      "Pinus coulteri",
      "Pinus densiflora",
      "Pinus ponderosa",
      "Ceratonia Siliqua"
    ]
  },
  {
    category: "Arbusti e fioriture",
    page: 4,
    names: [
      "Yucca aloifolia",
      "Nerium oleander",
      "Opuntia ficus-indica",
      "Vitex agnus-castus"
    ]
  }
];

const plantPhotos = {
  "rosmarinus lavandulaceus capri": "catalogo-piante-foto/rosmarinus lavandulaceus capri.png",
  "Rosmarino officinale prostrato": "catalogo-piante-foto/rosmarinus officinale prostratus.png",
  "rosmarinus offic. majorcan pink": "catalogo-piante-foto/rosmarinus offic majorcan pink 2.png",
  "Salvia argentea": "catalogo-piante-foto/SALVIA ARGENTEA.png",
  "Salvia icterina": "catalogo-piante-foto/salvia icterina.png",
  "Salvia comune tricolor": "catalogo-piante-foto/Salvia-officinalis-Tricolor.png",
  "Origanum vulgare": "catalogo-piante-foto/Origanum Vulgare.png",
  "Origanum majorana": "catalogo-piante-foto/Origanum majorana.png",
  "Origanum Rosenkuppel": "catalogo-piante-foto/Origanum Rosenkuppel.png",
  "Origanum virens": "catalogo-piante-foto/Origanum virens.png",
  "origanum dictamnus": "catalogo-piante-foto/origanum dictamnus.png",
  "Thymus vulgaris": "catalogo-piante-foto/thymus vulgaris.png",
  "Thymus serpyllum": "catalogo-piante-foto/timo serpillo.png",
  "Helichrysum italicum": "catalogo-piante-foto/helichrysum italicum.png",
  "Helichrysum silver moon": "catalogo-piante-foto/Helichrysum Silver moon.png",
  "Perovskia atriplicifolia": "catalogo-piante-foto/perovskia atriplicifolia.png",
  "Santolina chamaecyparissus": "catalogo-piante-foto/Santolina chamaecyparissus.png",
  "santolina etrusca": "catalogo-piante-foto/santolina etrusca 01.png",
  "santolina africana": "catalogo-piante-foto/santolina africana.png",
  "artemisia absinthium": "catalogo-piante-foto/artemisia absinthium.png",
  "capparis spinosa": "catalogo-piante-foto/Capparis spinosa.png",
  "Aloe vera": "catalogo-piante-foto/Aloe vera.png",
  "Lippia citrodora (CITRONELLA, VERBENA)": "catalogo-piante-foto/lippia citrodora.png",
  "melissa officinale": "catalogo-piante-foto/Melissa officinalis.png",
  "Mentha aquatica": "catalogo-piante-foto/Mentha-aquatica.png",
  "Phlomis fructicosa": "catalogo-piante-foto/phlomis fruticosa.png",
  "Phlomis russeliana": "catalogo-piante-foto/phlomis russeliana.png",
  "phlomis purpurea": "catalogo-piante-foto/phlomis purpurea.png",
  "stachys lanata o byzantina": "catalogo-piante-foto/stachys lanata o byzantina.png",
  "PELARGONIUM CITRIODORUM": "catalogo-piante-foto/Pelargonium-citriodorum_.png",
  "PELARGONIUM HORT. RADULA": "catalogo-piante-foto/Pelargonium Hort. Radula.png",
  "PELARGONIUM ROYAL OAK": "catalogo-piante-foto/PELARGONIUM ROYAL OAK.png",
  "Agapanthus pitchoune white": "catalogo-piante-foto/agapanthus pitchoune white.png",
  "Agapanthus viola": "catalogo-piante-foto/agapanthus africanus.png",
  "Agapanthus hybrid Bucaneer": "catalogo-piante-foto/Agapanthus hybrid Bucaneer.png",
  "CISTUS hybridus (C. corbariensis)": "catalogo-piante-foto/cistus hybridus c corbariensis 2.png",
  "Cistus ALBIDUS": "catalogo-piante-foto/cistus albidus.png",
  "Cistus SALVIIFOLIUS": "catalogo-piante-foto/CISTUS salviifoliuM.png",
  "Gaura lindheimerii alba": "catalogo-piante-foto/Gaura lindheimerii alba.png",
  "Gaura lindheimerii sisiyou pink": "catalogo-piante-foto/gaura lindheimeri siskiyou pink.png",
  "Gaura lindheimerii red color": "catalogo-piante-foto/Gaura lindheimerii red.png",
  "Gaura lindheimerii crimson butterflies": "catalogo-piante-foto/Gaura lindheimerii crimson butterflies.png",
  "Gaura lindheimerii rosy jane": "catalogo-piante-foto/Gaura lindheimerii rosy jane.png",
  "Pittosporo nano": "catalogo-piante-foto/Pittosporo nano nano.png",
  "Pittosporo tobira": "catalogo-piante-foto/Pittosporo tobira.png",
  "pittosporum tenuifolium dark diva": "catalogo-piante-foto/pittosporum tenuifolium dark diva.png",
  "pittosporum tenuifolium irene patterson": "catalogo-piante-foto/pittosporum tenuifolium irene patterson.png",
  "pittosporum tenuifolium kohuhu": "catalogo-piante-foto/pittosporum tenuifolium kohuhu.png",
  "pittosporum tenuifolium tahwiwi gold": "catalogo-piante-foto/pittosporum tenuifolium tahwiwi gold.png",
  "Eleagnus ebbingei": "catalogo-piante-foto/ELAEAGNUS ebbingei.png",
  "Eugenia new port": "catalogo-piante-foto/eugenia newport.png",
  "Eugenia myrtifolia": "catalogo-piante-foto/eugenia myrtifolia.png",
  "Myrtus communis": "catalogo-piante-foto/Myrtus communis.png",
  "myrtus communis ssp tarentina": "catalogo-piante-foto/myrtus communis ssp tarentina.png",
  "PHORMIUM": "catalogo-piante-foto/phormium 3d.png",
  "PHORMIUM tenax Variegatum": "catalogo-piante-foto/phormium tenax variegatum.png",
  "PHORMIUM tenax Rainbow Queen": "catalogo-piante-foto/phormium tenax rainbow queen.png",
  "PHORMIUM tenax Atropurpureum": "catalogo-piante-foto/phormium tenax atropurpureum 2.png",
  "ABELIA x grandiflora 'Prostata'": "catalogo-piante-foto/ABELIA x grandiflora 'Prostata'.png",
  "ABELIA 'Edward Goucher'": "catalogo-piante-foto/ABELIA 'Edward Goucher'.png",
  "Cineraria maritima": "catalogo-piante-foto/senecio cineraria maritima jacobaea.png",
  "Centaurea cineraria": "catalogo-piante-foto/Centaurea cineraria.png",
  "centaurea cineraria velvet": "catalogo-piante-foto/cineraria centaurea velvet.png",
  "Senecio - Brachyglottis greyi": "catalogo-piante-foto/Senecio - Brachyglottis greyi.png",
  "Senecio viravira": "catalogo-piante-foto/senecio viravira.png",
  "Lantana camara": "catalogo-piante-foto/lantana camara.png",
  "Lantana sellowiana": "catalogo-piante-foto/lantana-sellowiana.png",
  "Lantana sellowiana alba": "catalogo-piante-foto/lantana sellowiana alba.png",
  "Lantana sellowiana lutea": "catalogo-piante-foto/lantana sellowiana lutea.png",
  "Aster marina": "catalogo-piante-foto/aster marina viola.png",
  "Asteriscus Maritimus": "catalogo-piante-foto/asteriscus-maritimus-giallo-.png",
  "Vinca Maior": "catalogo-piante-foto/vinca maior.png",
  "Vinca Minor": "catalogo-piante-foto/vinca minor.png",
  "Echium fastuosum": "catalogo-piante-foto/ECHIUM fastuosum pride of madeira.png",
  "Trachelospermum jasminoides": "catalogo-piante-foto/Trachelospermum jasminoides riconspermo.png",
  "jasminum nudiflorum": "catalogo-piante-foto/Jasminum Nudiflorum.png",
  "Jasminum officinale": "catalogo-piante-foto/Jasminum officinale.png",
  "Ginestra": "catalogo-piante-foto/ginestra.png",
  "Teucrum fruticans": "catalogo-piante-foto/teucrum.png",
  "Bosso - buxus": "catalogo-piante-foto/bosso pavimentazione.png",
  "Pistacia lentiscus": "catalogo-piante-foto/lentisco-pistacia-lentiscus.png",
  "Ligustro": "catalogo-piante-foto/ligustrum lucidus.png",
  "Alloro - Laurus nobilis": "catalogo-piante-foto/Laurus Nobilis.png",
  "Arbutus unedo": "catalogo-piante-foto/Arbutus-unedo.png",
  "Allium millenium": "catalogo-piante-foto/ALLIUM Millenium .png",
  "Allium Giganteum": "catalogo-piante-foto/allium giganteum.png",
  "Allium neapolitanum": "catalogo-piante-foto/allium neapolitanum.png",
  "ALTHAEA ROSEA": "catalogo-piante-foto/Althaea rosea - Hollyhock.png",
  "ALTHAEA ROSEA MARS MAGIC": "catalogo-piante-foto/Althaea Rosea Mars Magic.png",
  "ALTHAEA ROSEA NIGRA": "catalogo-piante-foto/althaea rosea-var-nigra.png",
  "ALTHAEA ROSEA BLACKNIGHT": "catalogo-piante-foto/Althaea Rosea Blacknight .png",
  "ALTHAEA PALLIDA": "catalogo-piante-foto/althaea pallida.png",
  "ALTHAEA PLENA CHATERS RED": "catalogo-piante-foto/althaea plena chaters red.png",
  "ALTHAEA PLENA CHATERS YELLOW": "catalogo-piante-foto/althaea plena chaters yellow.png",
  "ALTHEA OFFICINALIS": "catalogo-piante-foto/althea officinalis.png",
  "ALTHEA PLENA CHATERS PINK": "catalogo-piante-foto/althea plena chaters pink.png",
  "LUNARIA ANNUA": "catalogo-piante-foto/lunaria annuaria.png",
  "Bougainvillea purple": "catalogo-piante-foto/purple-queen-bougainvillea.png",
  "Bougainvillea pink": "catalogo-piante-foto/bouganvillea pink.png",
  "Amelopsis veitchii": "catalogo-piante-foto/Ampelopsis Veitchii.png",
  "Lonicera caprifolium": "catalogo-piante-foto/Lonicera-caprifolium.png",
  "Acero rosso giapponese": "catalogo-piante-foto/acero rosso giapponese.png",
  "Calicanto - Chimonanthus praecox (L.)": "catalogo-piante-foto/Calicanto-praecox.png",
  "Calicanto - Chimonanthus florida": "catalogo-piante-foto/CALYCANTHUS floridus.png",
  "carpobrotus edulis": "catalogo-piante-foto/carpobrotus.png",
  "CALLISTEMON rigidus": "catalogo-piante-foto/callistemon-rigidus.png",
  "Nandina Domestica": "catalogo-piante-foto/Nandina domestica.png",
  "Stipa tenuissima": "catalogo-piante-foto/Stipa Tenuissima Pony Tails.png",
  "Calamagrostis Avalanche": "catalogo-piante-foto/Calamagrostis Avalanche.png",
  "calamagrostis brachytricha": "catalogo-piante-foto/calamagrostis brachytricha.png",
  "calamagrostis karl foerster": "catalogo-piante-foto/calamagrostis karl foerster.png",
  "calamagrostis overdam": "catalogo-piante-foto/calamagrostis overdam.png",
  "carex brunnea jubilo": "catalogo-piante-foto/carex brunnea jubilo.png",
  "carex hachijoensis maxigold": "catalogo-piante-foto/carex hachijoensis maxigold.png",
  "Carex Milk Chocolate": "catalogo-piante-foto/Carex Milk Chocolate.png",
  "Carex Oshimensis Evergold": "catalogo-piante-foto/Carex Oshimensis Evergold .png",
  "Carex Buchananii": "catalogo-piante-foto/Carex Buchananii.png",
  "Carex Oshimensis Evergreen": "catalogo-piante-foto/Carex Oshimensis Evergreen.png",
  "Carex Testacea": "catalogo-piante-foto/Carex Testacea.png",
  "carex testacea prairefire": "catalogo-piante-foto/carextestacea prairefire.png",
  "cornus sanguinea": "catalogo-piante-foto/cornus sanguinea.png",
  "cortaderia rosea": "catalogo-piante-foto/cortaderia rosea.png",
  "cortederia selloana": "catalogo-piante-foto/cortederia selloana.png",
  "cortaderia selloana goldengoblin": "catalogo-piante-foto/cortaderia selloana goldengoblin.png",
  "Ammophila Arenaria": "catalogo-piante-foto/ammophilia_arenaria.png",
  "FESTUCA blauglut": "catalogo-piante-foto/festuca glauca blauglut.png",
  "Festa glauca Ucthe": "catalogo-piante-foto/Festa glauca Ucthe.png",
  "festuca glauca intense": "catalogo-piante-foto/festuca glauca intense .png",
  "festucaglauca azurit": "catalogo-piante-foto/festucaglauca azurit.png",
  "Pennisetum alope hameln": "catalogo-piante-foto/Pennisetum Alope Hameln.png",
  "Pennisetum alopecuroides cassian": "catalogo-piante-foto/pennisetum alopecuroides cassian.png",
  "Pennisetum alopecuroides japonicum": "catalogo-piante-foto/pennisetum alopecuroides japonicum.png",
  "Pennisetum Alopecuroides Little Bunny": "catalogo-piante-foto/Pennisetum Alopecuroides Little Bunny.png",
  "pennisetum alopecuroides moudry": "catalogo-piante-foto/pennisetum alopecuroides moudry.png",
  "Pennisetum Alopecuroides RedHead": "catalogo-piante-foto/Pennisetum Alopecuroides RedHead.png",
  "pennisetum alopecuroides viridescens": "catalogo-piante-foto/pennisetum alopecuroides viridescens.png",
  "pennisetum karley rose": "catalogo-piante-foto/pennisetum karley rose.png",
  "pennisetum setaceum rubrum": "catalogo-piante-foto/pennisetum setaceum rubrum.png",
  "pennisetum villosum": "catalogo-piante-foto/pennisetum villosum.png",
  "Pennisetum orientale Karleyrose": "catalogo-piante-foto/Pennisetumorientale Karleyrose.png",
  "Dasylirion serratifolium": "catalogo-piante-foto/DASYLIRION serratifolium.png",
  "Dasylirion longissimum": "catalogo-piante-foto/DASYLIRION longissimum.png",
  "Yucca rostratum": "catalogo-piante-foto/Yucca Rostrata.png",
  "Yucca filamentosa": "catalogo-piante-foto/yucca filamentosa.png",
  "Washingtonia robusta": "catalogo-piante-foto/Washingtonia_robusta.png",
  "Chamaerops humilis": "catalogo-piante-foto/Chamaerops-humilis.png",
  "Agave americana": "catalogo-piante-foto/agave americana.png",
  "Canna Tropicanna - Durban": "catalogo-piante-foto/CANNA DURBAN.png",
  "Canna Wyoming": "catalogo-piante-foto/Canna Wyoming.png",
  "Canna Yellow King Humbert": "catalogo-piante-foto/canna yellow king humbert.png",
  "Adiantum Pedatum": "catalogo-piante-foto/Adiantum Pedatum.png",
  "ATHYRIUM FILIX FEMINA": "catalogo-piante-foto/athyrium filix femina .png",
  "Petasites Officinalis- farfaccio maggiore": "catalogo-piante-foto/butterbur-petasites-hybridus-officinalis.png",
  "matteuccia struthiopteris": "catalogo-piante-foto/matteuccia struthiopteris 01.png",
  "Juncus ensifolius": "catalogo-piante-foto/Juncus ensifolius.png",
  "ammophila arenaria": "catalogo-piante-foto/ammophilia_arenaria.png",
  "Salix babylonica": "catalogo-piante-foto/salix babylonica.png",
  "Schinus molle": "catalogo-piante-foto/schinus molle.png",
  "Juniperus horizontalis": "catalogo-piante-foto/juniperus horizontalis.png",
  "Juniperus communis": "catalogo-piante-foto/juniperus communis.png",
  "Juniperus chinensis": "catalogo-piante-foto/juniperus chinensis.png",
  "Juniperus chinensis blu alps": "catalogo-piante-foto/Juniperus chinensis blu alps.png",
  "Juniperus squamoso blue star": "catalogo-piante-foto/juniperus squamata blue star.png",
  "Juniperus blue carpet": "catalogo-piante-foto/juniperus squamata blue carpet.png",
  "Sedum pachyclados": "catalogo-piante-foto/Sedum pachyclados.png",
  "Sedum rubrotinctum": "catalogo-piante-foto/sedum rubrotinctum.png",
  "Sempervivum tectorum": "catalogo-piante-foto/Sempervivum tectorum.png",
  "dichondra repens": "catalogo-piante-foto/dichondra repens.png",
  "Gazania rigens": "catalogo-piante-foto/gazania strisciante gazania rigens.png",
  "Aenium urbicim Schwartzkopf": "catalogo-piante-foto/aeonium urbicum schwartzkopf.png",
  "aeonium urbicum": "catalogo-piante-foto/aeonium urbicum.png",
  "salvia officinale": "catalogo-piante-foto/Salvia Officinale no fiori.png",
  "agave americana variegata": "catalogo-piante-foto/agave americana.png",
  "agave parryi": "catalogo-piante-foto/agave parryi.png",
  "Ligustrum": "catalogo-piante-foto/ligustrum.png",
  "Timo serpillo": "catalogo-piante-foto/timo serpillo.png",
  "timo longicaulis": "catalogo-piante-foto/timo longicaulis.png",
  "Verbena strisciante": "catalogo-piante-foto/verbena strisciante.png",
  "artemisia arbotanum": "catalogo-piante-foto/artemisia abrotanum.png",
  "artemisia powis castle": "catalogo-piante-foto/artemisia Powis Castle.png",
  "artemisia silver lining": "catalogo-piante-foto/Artemisia Silver Lining.png",
  "artemisia stelleriana morris": "catalogo-piante-foto/artemisia stelleriana morris.png",
  "Ballota pseudodictamnus": "catalogo-piante-foto/ballota pseudodictamnus.png",
  "buddleja davidii nanho blue": "catalogo-piante-foto/buddleja davidii nanho blue.png",
  "buddleja davidii summer beauty": "catalogo-piante-foto/buddleja davidii summer beauty.png",
  "buddleja davidii": "catalogo-piante-foto/buddleja davidii.png",
  "buddleja davidii harlequin": "catalogo-piante-foto/buddleja davidii harlequin.png",
  "alyogyne huegelii": "catalogo-piante-foto/alyogyne huegelii.png",
  "athyrium filix femina": "catalogo-piante-foto/athyrium filix femina.png",
  "athyrium niponicum burgundy lace": "catalogo-piante-foto/athyrium niponicum burgundy lace.png",
  "caragana arborescens": "catalogo-piante-foto/caragana arborescens.png",
  "thumbalgia violacea": "catalogo-piante-foto/thumbalgia violacea.png",
  "Alocasia orecchio d’elefante": "catalogo-piante-foto/alocasia orecchio di elefante.png",
  "dwarf yucca": "catalogo-piante-foto/dwarf yucca.png",
  "Echeveria": "catalogo-piante-foto/Escheveria a.png",
  "ECHIUM candicans": "catalogo-piante-foto/ECHIUM candicans pride of madeira.png",
  "ERIGERON karvinskianus": "catalogo-piante-foto/ERIGERON karvinskianus.png",
  "escheveria curly": "catalogo-piante-foto/escheveria curly.png",
  "escheveria rubra": "catalogo-piante-foto/escheveria rubra.png",
  "escheveria": "catalogo-piante-foto/escheveria.png",
  "hypericum hidcote": "catalogo-piante-foto/hypericum hidcote.png",
  "sterlizia nicolai": "catalogo-piante-foto/sterlizia nicolai.png",
  "Calycothome villosa, Link - Sparzio Spinoso": "catalogo-piante-foto/Calycothome villosa, Link - Sparzio Spinoso.png",
  "Handroanthus impetiginosus": "catalogo-piante-foto/Handroanthus impetiginosus.png",
  "Handroanthus chrisotricus": "catalogo-piante-foto/Handroanthus chrisotricus.png",
  "Tecoma x smithii": "catalogo-piante-foto/Tecoma x smithii.png",
  "Rosmarinus officinalis": "catalogo-piante-foto/Rosmarinus officinalis.png",
  "Cyathea sp. Ecuador grande": "catalogo-piante-foto/Cyathea sp. Ecuador grande.png",
  "Cyathea sp. Ecuador": "catalogo-piante-foto/Cyathea sp. Ecuador.png",
  "Cyathea cooperi": "catalogo-piante-foto/cyathea cooperi.png",
  "Cyathea tomentosissima": "catalogo-piante-foto/Cyathea tomentosissima.png",
  "Cyathea lunulata": "catalogo-piante-foto/Cyathea lunulata.png",
  "Dicksonia antarctica": "catalogo-piante-foto/Dicksonia antarctica.png",
  "Dicksonia fibrosa": "catalogo-piante-foto/Dicksonia fibrosa.png",
  "Cheniella corymbosa": "catalogo-piante-foto/Cheniella corymbosa.png",
  "Bauhinia variegata": "catalogo-piante-foto/Bauhinia variegata.png",
  "Bauhinia hookeri": "catalogo-piante-foto/Bauhinia hookeri.png",
  "Lagerstroemia speciosa": "catalogo-piante-foto/Lagerstroemia speciosa.png",
  "Inga edulis": "catalogo-piante-foto/Inga edulis.png",
  "Musa sp. (probabilmente zifui)": "catalogo-piante-foto/Musa sp. (probabilmente zifui).png",
  "Acacia cardiophylla": "catalogo-piante-foto/Acacia cardiophylla.png",
  "Acacia elongata": "catalogo-piante-foto/Acacia elongata.png",
  "Acacia brachybotrya": "catalogo-piante-foto/Acacia brachybotrya.png",
  "Acacia mearnsii": "catalogo-piante-foto/Acacia mearnsii.png",
  "Acacia macradenia": "catalogo-piante-foto/Acacia macradenia.png",
  "Acacia lasiocarpa": "catalogo-piante-foto/Acacia lasiocarpa.png",
  "Acacia retinoides": "catalogo-piante-foto/Acacia retinoides.png",
  "Acacia rigens": "catalogo-piante-foto/Acacia rigens.png",
  "Acacia colei colei": "catalogo-piante-foto/Acacia colei colei.png",
  "Acacia claire de lune": "catalogo-piante-foto/Acacia claire de lune.png",
  "Acacia covenyi": "catalogo-piante-foto/Acacia covenyi.png",
  "Acacia lanigera": "catalogo-piante-foto/Acacia lanigera.png",
  "Tibouchina alpestris": "catalogo-piante-foto/Tibouchina alpestris.png",
  "tibouchina sp Bolivia": "catalogo-piante-foto/tibouchina sp Bolivia.png",
  "Tibouchina laxa": "catalogo-piante-foto/Tibouchina laxa.png",
  "Tibouchina mutabilis": "catalogo-piante-foto/Tibouchina mutabilis.png",
  "Meriania nobilis": "catalogo-piante-foto/Meriania nobilis.png",
  "Meriania hernandoi": "catalogo-piante-foto/Meriania hernandoi.png",
  "Cistus heterophyllus": "catalogo-piante-foto/Cistus heterophyllus.png",
  "Cistus creticus": "catalogo-piante-foto/Cistus creticus.png",
  "Cistus albidus": "catalogo-piante-foto/cistus albidus.png",
  "Cistus salvifolium": "catalogo-piante-foto/CISTUS salviifoliuM.png",
  "Cistus symphytifolius": "catalogo-piante-foto/Cistus symphytifolius.png",
  "Cistus ladanifer": "catalogo-piante-foto/cistus ladanifer.png",
  "Cistus populifolius": "catalogo-piante-foto/Cistus populifolius.png",
  "Citus incanus": "catalogo-piante-foto/cistus incanus.png",
  "Salvia pomifera": "catalogo-piante-foto/Salvia pomifera.png",
  "Salvia candelabrum": "catalogo-piante-foto/Salvia candelabrum.png",
  "Salvia canariensis": "catalogo-piante-foto/Salvia canariensis.png",
  "Teline stenopetala": "catalogo-piante-foto/Teline stenopetala.png",
  "Teline microphylla": "catalogo-piante-foto/Teline microphylla.png",
  "Teline maderensis": "catalogo-piante-foto/Teline maderensis.png",
  "Adenocarpus foliosus": "catalogo-piante-foto/Adenocarpus foliosus.png",
  "Genista aetnensis": "catalogo-piante-foto/Genista aetnensis.png",
  "Hypericun empetrifolius": "catalogo-piante-foto/Hypericun empetrifolius.png",
  "Hypericum canariense": "catalogo-piante-foto/Hypericum canariense.png",
  "Hypericum sp Laos": "catalogo-piante-foto/Hypericum sp Laos.png",
  "Ptilostemon chamapeuce": "catalogo-piante-foto/Ptilostemon chamapeuce.png",
  "Argyrocytisus battandieri": "catalogo-piante-foto/Argyrocytisus battandieri.png",
  "Retama monosperma": "catalogo-piante-foto/Retama monosperma .png",
  "Stipa_austroitalica": "catalogo-piante-foto/Stipa_austroitalica.png",
  "Arum apulum (Carano) P. C. Boyce gigaro pugliese": "catalogo-piante-foto/Arum apulum (Carano) P. C. Boyce gigaro pugliese.png",
  "Red robin": "catalogo-piante-foto/red robin.png",
  "muhlenbergia capillaris": "catalogo-piante-foto/muhlenbergia capillaris.png",
  "Muhlenbergia reverchioni": "catalogo-piante-foto/Muhlenbergia reverchioni.png",
  "Miscanthus Flamingo": "catalogo-piante-foto/Miscanthus Flamingo.png",
  "miscanthus memory": "catalogo-piante-foto/miscanthus memory.png",
  "miscanthus morning light": "catalogo-piante-foto/miscanthus morning light.png",
  "miscanthus nepalensis shikola dorata": "catalogo-piante-foto/miscanthus nepalensis shikola dorata.png",
  "miscanthus sinensis adagio": "catalogo-piante-foto/miscanthus sinensis adagio.png",
  "miscanthus sinensis cut one": "catalogo-piante-foto/miscanthus sinensis cut one.png",
  "miscanthus sinensis ferner osten": "catalogo-piante-foto/miscanthus sinensis ferner osten.png",
  "miscanthus sinensis flamingo": "catalogo-piante-foto/miscanthus sinensis flamingo.png",
  "miscanthus sinensis ghana": "catalogo-piante-foto/miscanthus sinensis ghana.png",
  "miscanthus sinensis gnome": "catalogo-piante-foto/miscanthus sinensis gnome.png",
  "miscanthus sinensis gold bar": "catalogo-piante-foto/miscanthus sinensis gold bar.png",
  "miscanthus sinensis gracillimus": "catalogo-piante-foto/miscanthus sinensis gracillimus.png",
  "miscanthus sinensis graziella": "catalogo-piante-foto/miscanthus sinensis graziella.png",
  "miscanthus sinensis kleine silberspinne": "catalogo-piante-foto/miscanthus sinensis kleine silberspinne.png",
  "Miscanthus sinensis KleinFontane": "catalogo-piante-foto/Miscanthus sinensis KleinFontane.png",
  "miscanthus sinensis malepartus": "catalogo-piante-foto/miscanthus sinensis malepartus.png",
  "miscanthus sinensis memory": "catalogo-piante-foto/miscanthus sinensis memory.png",
  "miscanthus sinensis morning light": "catalogo-piante-foto/miscanthus sinensis morning light.png",
  "miscanthus sinensis purple fall": "catalogo-piante-foto/miscanthus sinensis purple fall.png",
  "miscanthus sinensis purpurascens": "catalogo-piante-foto/miscanthus sinensis purpurascens.png",
  "miscanthus zebrato": "catalogo-piante-foto/miscanthus zebrato.png",
  "Cupressus arizonica": "catalogo-piante-foto/Cupressus arizonica .png",
  "Cupressus funebris": "catalogo-piante-foto/cupressus-funebris.png",
  "Cupressus macrocarpa": "catalogo-piante-foto/Cupressus_macrocarpa.png",
  "Cupressus sempervirens": "catalogo-piante-foto/cupressus sempervirens.png",
  "Cupressus torulosa": "catalogo-piante-foto/cupressus torulosa.png",
  "Abies alba": "catalogo-piante-foto/abides-alba.png",
  "Abies amabilis": "catalogo-piante-foto/abies-amabilis.png",
  "Abies balsamea": "catalogo-piante-foto/Abies balsamea.png",
  "Abies cephalonica": "catalogo-piante-foto/abies-cephalonica.png",
  "Abies concolor": "catalogo-piante-foto/abies-concolor.png",
  "Abies delavayi": "catalogo-piante-foto/Abies_delavayi.png",
  "Abies firma": "catalogo-piante-foto/abies-firma.png",
  "Abies fraseri": "catalogo-piante-foto/abies fraseri.png",
  "Abies grandis": "catalogo-piante-foto/Abies grandis.png",
  "Abies homolepis": "catalogo-piante-foto/abies homolepis.png",
  "Abies lasiocarpa": "catalogo-piante-foto/abies lasiocarpo.png",
  "Abies magnifica": "catalogo-piante-foto/Abies_magnifica.png",
  "Abies mariesii": "catalogo-piante-foto/abies mariesii.png",
  "Abies nordmanniana": "catalogo-piante-foto/abies-nordmanniana.png",
  "Abies pindrow": "catalogo-piante-foto/abies pindrow.png",
  "Abies procera": "catalogo-piante-foto/Abies_procera.png",
  "Abies recurvata": "catalogo-piante-foto/Abies recurvata.png",
  "Abies religiosa": "catalogo-piante-foto/Abies+religiosa.png",
  "Abies sachalinensis": "catalogo-piante-foto/abies_sachalinensis.png",
  "Abies sibirica": "catalogo-piante-foto/abies sibirica.png",
  "Abies spectabilis": "catalogo-piante-foto/Abies-spectabilis.png",
  "Abies squamata": "catalogo-piante-foto/abies squamata.png",
  "Abies veitchii": "catalogo-piante-foto/abies_veitchii.png",
  "Abies veitchii sikokiana": "catalogo-piante-foto/abies veitchii sikokiana.png",
  "Pinus halepensis": "catalogo-piante-foto/pinus-halepensis.png",
  "Pinus sylvestris": "catalogo-piante-foto/pinus-sylvestris.png",
  "Pinus pinaster": "catalogo-piante-foto/pinus pinaster.png",
  "Pinus pinea": "catalogo-piante-foto/Pinus-pinea.png",
  "Pinus nigra": "catalogo-piante-foto/Pinus-nigra.png",
  "Pinus nigra laricio": "catalogo-piante-foto/Pinus-nigra-subsp-laricio.png",
  "Pinus mugo": "catalogo-piante-foto/Pinus-mugo-mughus-.png",
  "Pinus cembra": "catalogo-piante-foto/pinus-cembra.png",
  "Pinus roxburghii": "catalogo-piante-foto/Pinus-roxburghii-.png",
  "Pinus sabiniana": "catalogo-piante-foto/pinus-sabiniana-2.png",
  "Pinus serotina": "catalogo-piante-foto/pino-di-stagno-pinus-serotina.png",
  "Pinus strobus": "catalogo-piante-foto/pinus-strobus.png",
  "Pinus stropus pendula": "catalogo-piante-foto/Pinusstrobus formPENDULA.png",
  "Pinus tabuliformis": "catalogo-piante-foto/pinus tabiliformis .png",
  "Pinus taeda": "catalogo-piante-foto/pinus_taeda_3.png",
  "Pinus aristata": "catalogo-piante-foto/Pinus_aristata.png",
  "Pinus banksiana": "catalogo-piante-foto/pinus banksiana.png",
  "Pinus bungeana": "catalogo-piante-foto/pinus bungeana.png",
  "Pinus contorta": "catalogo-piante-foto/Pinus+contorta.png",
  "Pinus coulteri": "catalogo-piante-foto/pinus coulteri __.png",
  "Pinus densiflora": "catalogo-piante-foto/Pinus-Densiflora-.png",
  "Pinus ponderosa": "catalogo-piante-foto/ponderosa-pine.png",
  "Ceratonia Siliqua": "catalogo-piante-foto/CERATONIA-SILIQUA.png",
  "Viburnum Tinus": "catalogo-piante-foto/viburnum tinus.png",
  "Agave Victoriae Reginae": "catalogo-piante-foto/Agave-Victoriae-Reginae.png",
  "Acacia dealbata": "catalogo-piante-foto/Acacia Dealbata.png",
  "Acacia retinodes": "catalogo-piante-foto/acacia retinodes.png",
  "Celtis tournefortii": "catalogo-piante-foto/celtis tournefortii.png",
  "Juniperus drupacea": "catalogo-piante-foto/juniper drupacea toros.png",
  "Juniperus oxycedrus": "catalogo-piante-foto/Juniperus oxycedrus.png",
  "Liquidambar orientalis": "catalogo-piante-foto/liquidambar_orientalis.png",
  "Melia azederach": "catalogo-piante-foto/Melia azedarach.png",
  "Pistacia atlantica": "catalogo-piante-foto/pistacia atlantica.png",
  "Pistacia terebinthus": "catalogo-piante-foto/pistacia terebinthus.png",
  "Pyrus persica": "catalogo-piante-foto/pyrus persica.png",
  "Pyrus syriaca": "catalogo-piante-foto/pyrus syriaca.png",
  "Quercus ilex": "catalogo-piante-foto/quercus ilex.png",
  "Quercus ilex ballota": "catalogo-piante-foto/quercus-ilex-subs-ballota.png",
  "Quercus suber": "catalogo-piante-foto/Quercus-suber.png",
  "Quercus suber occidentalis": "catalogo-piante-foto/quercus-suber-var-occidentalis.png",
  "Tamarix africana": "catalogo-piante-foto/tamarix-africana.png",
  "Tamarix canariensis": "catalogo-piante-foto/tamarix_canariensis.png",
  "Yucca aloifolia": "catalogo-piante-foto/yucca-aloifolia-variegata.png",
  "Nerium oleander": "catalogo-piante-foto/nerium oleander .png",
  "Prunus serrulata": "catalogo-piante-foto/prunus serrulata kanzan.png",
  "Prunus mume": "catalogo-piante-foto/prunus mume.png",
  "Ficus carica": "catalogo-piante-foto/FICUS-CARICA.png",
  "Punica granatum": "catalogo-piante-foto/Punica_granatum.png",
  "Citrus limon": "catalogo-piante-foto/citrus-limon.png",
  "Citrus sinensis": "catalogo-piante-foto/citrus sinensis.png",
  "Prunus dulcis": "catalogo-piante-foto/prunus-dulcis.png",
  "Prunus armeniaca": "catalogo-piante-foto/prunus armeniaca.png",
  "Prunus persica": "catalogo-piante-foto/prunus persica.png",
  "Prunus avium": "catalogo-piante-foto/prunus-avium.png",
  "Prunus cerasus": "catalogo-piante-foto/prunus cerasus.png",
  "Malus domestica": "catalogo-piante-foto/Malus-domestica.png",
  "Pyrus communis": "catalogo-piante-foto/pyrus communis.png",
  "Cydonia oblonga": "catalogo-piante-foto/cydonia-oblonga.png",
  "Juglans regia": "catalogo-piante-foto/juglans-regia.png",
  "Castanea sativa": "catalogo-piante-foto/Castanea-sativa.png",
  "Corylus avellana": "catalogo-piante-foto/corylus-avellana.png",
  "Pistacia vera": "catalogo-piante-foto/pistacia vera.png",
  "Eriobotrya japonica": "catalogo-piante-foto/eriobotrya-japonica.png",
  "Ziziphus jujuba": "catalogo-piante-foto/ziziphus jujuba.png",
  "Diospyros kaki": "catalogo-piante-foto/diospyros-kaki.png",
  "Morus alba": "catalogo-piante-foto/morus-alba.png",
  "Morus nigra": "catalogo-piante-foto/morus_nigra.png",
  "Opuntia ficus-indica": "catalogo-piante-foto/opuntia ficus indica.png",
  "Vitex agnus-castus": "catalogo-piante-foto/vitex agnus castus.png",
  "Cercis siliquastrum": "catalogo-piante-foto/Cercis-siliquastrum.png",
  "Acer palmatum": "catalogo-piante-foto/acer palmatum.png",
  "Magnolia grandiflora": "catalogo-piante-foto/magnolia-grandiflora.png"
};
const representativePhotoNames = new Set([
  "ALTHAEA PALLIDA",
  "ALTHAEA PLENA CHATERS RED",
  "ALTHAEA PLENA CHATERS YELLOW",
  "ALTHAEA ROSEA",
  "ALTHAEA ROSEA BLACKNIGHT",
  "ALTHAEA ROSEA MARS MAGIC",
  "ALTHAEA ROSEA NIGRA",
  "ALTHEA OFFICINALIS",
  "ALTHEA PLENA CHATERS PINK",
  "ATHYRIUM FILIX FEMINA",
  "Abies alba",
  "Abies lasiocarpa",
  "Aenium urbicim Schwartzkopf",
  "Agapanthus viola",
  "Alloro - Laurus nobilis",
  "Alocasia orecchio d’elefante",
  "Amelopsis veitchii",
  "Ammophila Arenaria",
  "Aster marina",
  "Asteriscus Maritimus",
  "Bosso - buxus",
  "Bougainvillea pink",
  "Bougainvillea purple",
  "Canna Tropicanna - Durban",
  "Cineraria maritima",
  "Cistus SALVIIFOLIUS",
  "Cistus salvifolium",
  "Citus incanus",
  "ECHIUM candicans",
  "Echeveria",
  "Echium fastuosum",
  "Eleagnus ebbingei",
  "Eugenia new port",
  "FESTUCA blauglut",
  "Gaura lindheimerii red color",
  "Gaura lindheimerii sisiyou pink",
  "Gazania rigens",
  "Ginestra",
  "Juniperus blue carpet",
  "Juniperus squamoso blue star",
  "LUNARIA ANNUA",
  "Ligustro",
  "Ligustrum",
  "Lippia citrodora (CITRONELLA, VERBENA)",
  "PELARGONIUM CITRIODORUM",
  "PELARGONIUM HORT. RADULA",
  "PELARGONIUM ROYAL OAK",
  "PHORMIUM",
  "Pennisetum orientale Karleyrose",
  "Petasites Officinalis- farfaccio maggiore",
  "Phlomis fructicosa",
  "Pinus mugo",
  "Pinus nigra laricio",
  "Pinus ponderosa",
  "Pinus serotina",
  "Pinus stropus pendula",
  "Pinus tabuliformis",
  "Pistacia lentiscus",
  "Rosmarino officinale prostrato",
  "Salvia comune tricolor",
  "Stipa tenuissima",
  "Stipa_austroitalica",
  "Teucrum fruticans",
  "Thymus serpyllum",
  "Trachelospermum jasminoides",
  "Yucca rostratum",
  "agave americana variegata",
  "ammophila arenaria",
  "artemisia arbotanum",
  "carex testacea prairefire",
  "carpobrotus edulis",
  "escheveria",
  "melissa officinale",
  "salvia officinale"
]);
const plants = plantGroups.flatMap(({ category, page, names }) =>
  names.map((name) => ({ name, category, page, image: plantPhotos[name] ?? null }))
);
const categories = ["Tutte", ...new Set(plants.map((plant) => plant.category))];

// ---------------------------------------------------------------------------
// Dati botanici importati (GBIF + PFAF) da data/piante.json
// ---------------------------------------------------------------------------
const botanicalData = new Map(); // display_name -> record { gbif, pfaf, latin, ... }
let botanicalDataLoaded = false;
let botanicalDataError = false;
const scientificNameResolutionCache = new Map();
const scientificNameResolutionRequests = new Map();
let selectionScientificResolutionVersion = 0;
const userLocationKey = "erbario-location";
const adaptabilityCache = new Map();
const gbifTaxonCache = new Map();
const soilGridProperties = ["phh2o", "clay", "sand", "soc", "cec"];
const soilGridEndpoint = "https://rest.isric.org/soilgrids/v2.0/properties/query";
const openMeteoArchiveEndpoint = "https://archive-api.open-meteo.com/v1/archive";
const pugliaWmsEndpoint = "https://webapps.sit.puglia.it/arcgis/services/Operationals3/CartaPedologica/MapServer/WMSServer";
const gbifMatchEndpoint = "https://api.gbif.org/v1/species/match";
const gbifOccurrenceTileEndpoint = "https://api.gbif.org/v2/map/occurrence/density/0/0/0@1x.png";
const gbifAcceptedMatchTypes = new Set(["EXACT", "FUZZY", "SYNONYM"]);
const pugliaRegionBounds = { minLon: 14.9, maxLon: 18.6, minLat: 39.7, maxLat: 42.1 };
// I dati offline coprono solo le coordinate scaricate, arrotondate a tre decimali; altrove si usa il proxy live.
// LUCAS è documentato nel catalogo ma non viene elencato finché non sarà interrogato dall'app.
const dataSourceCatalog = {
  pugliaSoil: {
    name: "Carta Pedologica Puglia 1:50.000",
    description: "Unità cartografica pedologica e classe LCC, recuperate tramite proxy Node same-origin; il browser non interroga direttamente il WMS.",
    url: pugliaWmsEndpoint,
    license: "Licenza non specificata nei metadati del servizio",
    licenseUrl: null,
    endpoint: `/api/puglia-soil?lat=...&lon=... → ${pugliaWmsEndpoint}`,
    endpointLabel: "Percorso browser → proxy → WMS",
  },
  soilgrids: {
    name: "SoilGrids (ISRIC)",
    description: "Proprietà del suolo stimate a 250 m: pH, argilla, sabbia, carbonio organico e capacità di scambio cationico. Si preferiscono i JSON offline; altrove si usa il proxy live, soggetto al rate limit e a errori upstream.",
    url: "https://soilgrids.org",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    endpoint: `/api/soilgrids?lat=...&lon=...&property=... → ${soilGridEndpoint}`,
    endpointLabel: "Percorso browser → proxy → SoilGrids",
  },
  lucas: {
    name: "LUCAS Topsoil (ESDAC)",
    description: "Campioni pedologici europei; comprende anche la conducibilità elettrica. Griglia di campionamento a 500 m.",
    url: "https://esdac.jrc.ec.europa.eu",
    license: "Licenza UE",
    licenseUrl: "https://data.europa.eu/en/terms-and-conditions",
    endpoint: null,
  },
  openMeteo: {
    name: "Open-Meteo",
    description: "Serie climatiche storiche usate qui per temperature minime/massime e precipitazioni.",
    url: "https://open-meteo.com",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    endpoint: openMeteoArchiveEndpoint,
    endpointLabel: "Endpoint API usato",
  },
  arpaWind: {
    name: "ARPA Puglia — rete Meteo",
    description: "Osservazioni validate della stazione meteorologica pugliese più vicina; il massimo è riferito alla serie disponibile, non a una previsione.",
    url: "https://dati.arpa.puglia.it/Meteo/",
    license: "Condizioni del portale ARPA Puglia",
    licenseUrl: null,
    endpoint: "/api/wind → stazioni.jsp e dati.jsp",
    endpointLabel: "Percorso browser → proxy → ARPA Puglia",
  },
  nasaPowerWind: {
    name: "NASA POWER",
    description: "Climatologia del vento a 2 m. Il massimo climatologico non rappresenta una raffica osservata.",
    url: "https://power.larc.nasa.gov",
    license: "NASA POWER Data Access Viewer",
    licenseUrl: "https://power.larc.nasa.gov/docs/",
    endpoint: "https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=WS2M,WS2M_MAX,WD2M",
    endpointLabel: "Endpoint climatologico usato dal proxy",
  },
  gbif: {
    name: "GBIF",
    description: "Tassonomia, risoluzione del nome scientifico e mappa globale delle occorrenze.",
    url: "https://www.gbif.org",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    endpoint: "https://api.gbif.org/v1/species/match · https://api.gbif.org/v2/map/occurrence/density/{z}/{x}/{y}@1x.png",
    endpointLabel: "Endpoint API (match tassonomico e tile occorrenze)",
  },
  pfaf: {
    name: "PFAF (Plants For A Future)",
    description: "Dati botanici strutturati, caratteristiche e preferenze colturali importati nel catalogo.",
    url: "https://pfaf.org",
    license: "Uso personale; nessuna licenza aperta indicata",
    licenseUrl: null,
    endpoint: null,
  },
};

async function loadBotanicalData() {
  try {
    const response = await fetch("data/piante.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const records = await response.json();
    records.forEach((record) => {
      if (botanicalData.has(record.display_name)) {
        console.warn(`Record botanico duplicato per "${record.display_name}"; il record successivo sovrascrive il precedente.`);
      }
      botanicalData.set(record.display_name, record);
      if (record.display_name && !plants.some((plant) => plant.name === record.display_name)) {
        const category = typeof record.category === "string" && record.category.trim()
          ? record.category.trim()
          : "Nuove piante";
        plants.push({
          name: record.display_name,
          category,
          page: record.page ?? null,
          image: record.image || null,
        });
        if (!categories.includes(category)) categories.push(category);
      }
    });
    botanicalDataLoaded = true;
    renderFilters();
    renderPlants();
    if (dialog.open) {
      const currentPlant = plants.find((plant) => plant.name === document.querySelector("#dialog-title").textContent);
      if (currentPlant) {
        document.querySelector("#dialog-botanical").innerHTML = botanicalDetails(currentPlant);
        void loadGbifDistribution(currentPlant);
        void loadPlantPaletteIntoDialog(currentPlant);
      }
    }
  } catch (error) {
    console.warn("Dati botanici non caricati:", error);
    botanicalDataLoaded = true;
    botanicalDataError = true;
    if (dialog.open) {
      document.querySelector("#dialog-botanical").innerHTML = `
        <p class="botanical-loading">Dati botanici non disponibili.</p>
        ${renderPlantPaletteSection()}
        <div id="gbif-distribution">${renderGbifMap(null, true)}</div>
      `;
      const currentPlant = plants.find((plant) => plant.name === document.querySelector("#dialog-title").textContent);
      if (currentPlant) void loadGbifDistribution(currentPlant);
      if (currentPlant) void loadPlantPaletteIntoDialog(currentPlant);
    }
  }
}

let galleryPhotos = [];
let galleryFilter = "tutte";

async function loadGallery() {
  try {
    const response = await fetch("data/foto-galleria.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    galleryPhotos = await response.json();
    document.querySelector("#hero-photo-count").textContent = galleryPhotos.length;
    document.querySelector("#gallery-summary").textContent =
      `${galleryPhotos.length} foto nell'archivio: ${galleryPhotos.filter((photo) => photo.associata).length} associate a una pianta.`;
    renderGallery();
  } catch (error) {
    console.warn("Archivio fotografico non caricato:", error);
    document.querySelector("#gallery-summary").textContent = "Archivio fotografico non disponibile.";
  }
}

function renderGallery() {
  const query = normalize(document.querySelector("#gallery-search").value);
  const visiblePhotos = galleryPhotos.filter((photo) => {
    const matchesFilter =
      galleryFilter === "tutte" ||
      (galleryFilter === "associate" && photo.associata) ||
      (galleryFilter === "disponibili" && !photo.associata);
    const matchesSearch = !query ||
      normalize(`${photo.file} ${photo.pianta || ""}`).includes(query);
    return matchesFilter && matchesSearch;
  });

  document.querySelector("#gallery-results").textContent =
    `${visiblePhotos.length} ${visiblePhotos.length === 1 ? "foto" : "foto"} visualizzate`;
  document.querySelector("#gallery-empty").hidden = visiblePhotos.length > 0;

  document.querySelector("#photo-grid").innerHTML = visiblePhotos.map((photo) => `
    <button class="photo-card" type="button" data-photo-url="${escapeAttribute(photo.url)}" data-photo-name="${escapeAttribute(photo.pianta || photo.file)}" data-photo-status="${photo.associata ? "Associata" : "Disponibile"}" aria-label="Apri foto ${escapeAttribute(photo.pianta || photo.file)}">
      <img class="photo-card-image" src="${escapeAttribute(photo.url.split("/").map(encodeURIComponent).join("/"))}" alt="" loading="lazy" decoding="async">
      <span class="photo-card-caption">
        <span class="photo-card-name">${escapeHtml(photo.pianta || photo.file)}</span>
        <span class="photo-card-status">${photo.associata ? "Associata · " + escapeHtml(photo.pianta) : "Disponibile"}</span>
      </span>
    </button>
  `).join("");
}

const favoritesKey = "erbario-favorites";
const selectionKey = "erbario-selected-plants";
const customPlantsKey = "erbario-custom-plants";
let selectedCategory = "Tutte";
let showFavorites = false;
let favorites = loadFavorites();
let customPlants = loadCustomPlants();
let customPlantFormOpen = false;
let customPlantSelectedSuggestion = null;
let customPlantSuggestions = [];
let customPlantSearchQuery = "";
let customPlantSearchError = "";
let customPlantSearchTimer;
let customPlantSearchController;
const customPlantImageCache = new Map();
let selectedPlants = new Set(loadSelection().filter((id) =>
  plants.some((plant) => plantId(plant) === id)
  || customPlants.some((plant) => customPlantId(plant) === id)
));

const filterContainer = document.querySelector("#filters");
const searchInput = document.querySelector("#search");
const grid = document.querySelector("#plant-grid");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const favoritesToggle = document.querySelector("#favorites-toggle");
const favoriteCount = document.querySelector("#favorite-count");
const dialog = document.querySelector("#plant-dialog");
const selectionDialog = document.querySelector("#selection-dialog");

function loadFavorites() {
  try {
    const saved = localStorage.getItem(favoritesKey);
    return new Set(saved ? JSON.parse(saved) : []);
  } catch (error) {
    console.error("Impossibile leggere i preferiti salvati.", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
  } catch (error) {
    console.error("Impossibile salvare i preferiti.", error);
  }
}

function loadSelection() {
  try {
    const saved = localStorage.getItem(selectionKey);
    const selection = saved ? JSON.parse(saved) : [];
    return Array.isArray(selection) ? selection.filter((id) => typeof id === "string") : [];
  } catch (error) {
    console.error("Impossibile leggere la lista salvata.", error);
    return [];
  }
}

function loadCustomPlants() {
  try {
    const saved = JSON.parse(localStorage.getItem(customPlantsKey) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((plant) =>
      plant
      && typeof plant.name === "string"
      && plant.name.trim() !== ""
      && (plant.gbifKey === undefined || (typeof plant.gbifKey === "number" && Number.isSafeInteger(plant.gbifKey) && plant.gbifKey > 0))
      && (plant.scientificName === undefined || typeof plant.scientificName === "string")
    ).map((plant) => ({
      name: plant.name.trim(),
      ...(plant.gbifKey === undefined ? {} : { gbifKey: plant.gbifKey }),
      ...(typeof plant.scientificName === "string" && plant.scientificName.trim()
        ? { scientificName: plant.scientificName.trim() }
        : {}),
    }));
  } catch (error) {
    console.error("Impossibile leggere le piante personali salvate.", error);
    return [];
  }
}

function saveCustomPlants(list) {
  try {
    if (!Array.isArray(list)) throw new TypeError("La lista delle piante personali deve essere un array.");
    const validPlants = list.filter((plant) =>
      plant
      && typeof plant.name === "string"
      && plant.name.trim() !== ""
      && (plant.gbifKey === undefined || (typeof plant.gbifKey === "number" && Number.isSafeInteger(plant.gbifKey) && plant.gbifKey > 0))
      && (plant.scientificName === undefined || typeof plant.scientificName === "string")
    ).map((plant) => ({
      name: plant.name.trim(),
      ...(plant.gbifKey === undefined ? {} : { gbifKey: plant.gbifKey }),
      ...(typeof plant.scientificName === "string" && plant.scientificName.trim()
        ? { scientificName: plant.scientificName.trim() }
        : {}),
    }));
    if (validPlants.length !== list.length) {
      throw new TypeError("La lista contiene dati di pianta personale non validi.");
    }
    localStorage.setItem(customPlantsKey, JSON.stringify(validPlants));
    return true;
  } catch (error) {
    console.error("Impossibile salvare le piante personali.", error);
    return false;
  }
}

function saveSelection() {
  try {
    localStorage.setItem(selectionKey, JSON.stringify([...selectedPlants]));
  } catch (error) {
    console.error("Impossibile salvare la lista.", error);
  }
}

function plantId(plant) {
  return plant.isPersonal ? customPlantId(plant) : `${plant.page}:${plant.name}`;
}

function customPlantId(plant) {
  const name = typeof plant === "string" ? plant : plant.name;
  return `custom:${name}`;
}

function renderFilters() {
  filterContainer.innerHTML = categories.map((category) => `
    <button class="filter-chip" type="button" data-category="${escapeAttribute(category)}" aria-pressed="${category === selectedCategory}">
      ${escapeHtml(category)}
    </button>
  `).join("");
}

function leafDrawing() {
  return `
    <svg class="plant-drawing" viewBox="0 0 112 130" fill="none" aria-hidden="true">
      <path class="stem" d="M56 126C56 88 51 59 35 20M56 126C65 87 76 57 91 24M56 126C43 91 28 75 12 61M57 126C76 97 91 84 105 78"/>
      <path class="leaf-fill" d="M35 20C18 18 9 10 8 0C23 1 32 8 35 20ZM46 48C29 48 18 42 13 30C28 27 39 34 46 48ZM51 73C35 77 22 73 15 63C28 56 41 61 51 73ZM68 88C81 74 93 71 105 75C96 89 84 94 68 88ZM77 62C90 49 102 47 112 52C101 65 90 69 77 62Z"/>
      <path class="leaf-light" d="M56 100C40 87 35 74 39 61C53 70 58 82 56 100ZM62 112C78 98 91 95 102 101C89 114 76 118 62 112Z"/>
      <path class="stem" d="M8 0C18 7 27 13 35 20M13 30C27 36 37 42 46 48M15 63C28 67 40 71 51 73M105 75C92 79 80 84 68 88M112 52C100 56 89 59 77 62M39 61C47 74 53 87 56 100"/>
    </svg>
  `;
}

function imageUrl(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

const plantPaletteStorageKey = "erbario-plant-palettes";
const gardenPaletteStorageKey = "erbario-garden-palette";
const plantPaletteCache = loadPlantPaletteCache();
const plantPaletteRequests = new Map();

function loadPlantPaletteCache() {
  try {
    const stored = JSON.parse(localStorage.getItem(plantPaletteStorageKey) || "{}");
    return new Map(Object.entries(stored).filter(([, entry]) =>
      entry && typeof entry.imageSrc === "string" && Array.isArray(entry.colors)
    ));
  } catch (error) {
    console.warn("Cache palette delle piante non leggibile:", error);
    return new Map();
  }
}

function savePlantPaletteCache() {
  try {
    localStorage.setItem(plantPaletteStorageKey, JSON.stringify(Object.fromEntries(plantPaletteCache)));
  } catch (error) {
    console.warn("Cache palette delle piante non salvata:", error);
  }
}

function hexToHsl(hex) {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!match) return null;
  const [r, g, b] = match.slice(1).map((value) => parseInt(value, 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (delta) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  return { h: (h + 360) % 360, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  const saturation = s / 100;
  const lightness = l / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs((h / 60) % 2 - 1));
  const offset = lightness - chroma / 2;
  let rgb;
  if (h < 60) rgb = [chroma, x, 0];
  else if (h < 120) rgb = [x, chroma, 0];
  else if (h < 180) rgb = [0, chroma, x];
  else if (h < 240) rgb = [0, x, chroma];
  else if (h < 300) rgb = [x, 0, chroma];
  else rgb = [chroma, 0, x];
  return `#${rgb.map((value) => Math.round((value + offset) * 255).toString(16).padStart(2, "0")).join("")}`;
}

function paletteSwatchesHtml(palette) {
  return `<div class="palette-swatches" role="list">${palette.map(({ hex, textColor }) => {
    const safeHex = /^#[a-f\d]{6}$/i.test(hex) ? hex : "#777777";
    const safeTextColor = /^#[a-f\d]{6}$/i.test(textColor) ? textColor : "#ffffff";
    return `
      <div class="palette-swatch-item" role="listitem">
        <span class="palette-swatch" style="--palette-color:${safeHex};--palette-text:${safeTextColor}" aria-label="${escapeAttribute(safeHex)}"></span>
        <span class="palette-hex">${escapeHtml(safeHex)}</span>
      </div>
    `;
  }).join("")}</div>`;
}

function renderPlantPaletteSection() {
  return `
    <section class="palette-section" aria-labelledby="plant-palette-title">
      <h3 class="palette-title" id="plant-palette-title">Palette della pianta</h3>
      <div id="plant-palette" aria-live="polite"><p class="palette-status">Estrazione palette in corso...</p></div>
    </section>
  `;
}

async function extractPlantPalette(plant) {
  const imageSrc = plantImageUrl(plant);
  const paletteSrc = paletteImageUrl(plant);
  if (!imageSrc) {
    return { colors: null, error: { type: "image-inaccessible", message: "Foto non disponibile." } };
  }

  const cacheKey = plant.isPersonal ? customPlantId(plant) : plant.name;
  const cached = plantPaletteCache.get(cacheKey);
  if (cached?.imageSrc === imageSrc && cached.colors.length) {
    console.info(`Palette recuperata dalla cache locale per "${plant.name}".`);
    return { colors: cached.colors, error: null };
  }

  const requestKey = `${cacheKey}\n${imageSrc}`;
  if (plantPaletteRequests.has(requestKey)) return plantPaletteRequests.get(requestKey);

  const request = (async () => {
    try {
      if (!window.ColorThief || typeof window.ColorThief.getPaletteSync !== "function") {
        throw Object.assign(new Error("Color Thief non è disponibile."), { paletteErrorType: "extractor-unavailable" });
      }

      // Color Thief legge i pixel: le immagini remote richiedono CORS anonimo prima di src; il risultato dipende da luce e sfondo.
      const image = new Image();
      const resolvedUrl = new URL(paletteSrc, window.location.href);
      if (resolvedUrl.origin !== window.location.origin) {
        image.crossOrigin = "anonymous";
        image.referrerPolicy = "no-referrer";
      }
      image.decoding = "async";
      if (typeof image.decode === "function") {
        image.src = paletteSrc;
        await image.decode();
      } else {
        const loaded = new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", () => reject(new Error("Immagine non caricabile.")), { once: true });
        });
        image.src = paletteSrc;
        await loaded;
      }

      const colors = window.ColorThief.getPaletteSync(image, {
        colorCount: 5,
        ignoreWhite: true,
        quality: 10
      }).map((color) => {
        const hsl = color.hsl();
        return {
          hex: color.hex(),
          isDark: color.isDark,
          textColor: color.textColor,
          hsl: { h: hsl.h, s: hsl.s, l: hsl.l }
        };
      });
      if (!colors.length) throw new Error("Nessun colore estratto dall'immagine.");

      plantPaletteCache.set(cacheKey, { imageSrc, colors });
      savePlantPaletteCache();
      return { colors, error: null };
    } catch (error) {
      console.warn(`Palette non disponibile per "${plant.name}":`, error);
      return {
        colors: null,
        error: {
          type: error.paletteErrorType || (error.message === "Nessun colore estratto dall'immagine."
            ? "no-colors"
            : "image-inaccessible"),
          message: error.message,
        },
      };
    } finally {
      plantPaletteRequests.delete(requestKey);
    }
  })();

  plantPaletteRequests.set(requestKey, request);
  return request;
}

async function loadPlantPaletteIntoDialog(plant) {
  const container = document.querySelector("#plant-palette");
  if (!container) return;
  const result = await extractPlantPalette(plant);
  if (!container.isConnected || document.querySelector("#dialog-title").textContent !== plant.name) return;
  container.innerHTML = result.colors
    ? paletteSwatchesHtml(result.colors)
    : `<p class="palette-status">${escapeHtml(plantPaletteFailureMessage([{ plant: plant.name, ...result.error }]))}</p>`;
}

function gardenPaletteSignature(selectedPlants) {
  return JSON.stringify(selectedPlants.map((plant) => ({
    id: plantId(plant),
    imageSrc: plantImageUrl(plant),
    gbifKey: plant.isPersonal ? plant.gbifKey || null : null
  })));
}

async function getCustomPlantImageUrls(plant) {
  const key = Number(plant.gbifKey);
  if (!Number.isSafeInteger(key) || key <= 0) return [];
  if (customPlantImageCache.has(key)) return customPlantImageCache.get(key);

  try {
    const url = new URL("https://api.gbif.org/v1/occurrence/search");
    url.searchParams.set("taxonKey", String(key));
    url.searchParams.set("mediaType", "StillImage");
    url.searchParams.set("limit", "5");
    const response = await fetchWithTimeout(url, 10000);
    if (!response.ok) throw new Error(`GBIF ha risposto HTTP ${response.status}.`);
    const payload = await response.json();
    const urls = [...new Set((payload.results || []).flatMap((record) =>
      (record.media || [])
        .filter((media) => media.type === "StillImage" && typeof media.identifier === "string")
        .map((media) => {
          try {
            const imageUrl = new URL(media.identifier);
            return imageUrl.protocol === "https:" ? imageUrl.href : null;
          } catch {
            return null;
          }
        })
        .filter(Boolean)
    ))];
    customPlantImageCache.set(key, urls);
    return urls;
  } catch (error) {
    console.warn(`Immagine GBIF non recuperabile per "${plant.name}":`, error);
    customPlantImageCache.set(key, []);
    return [];
  }
}

async function buildGardenPalette(selectedPlants) {
  const plantResults = await Promise.all(selectedPlants.map(async (plant) => {
    if (!plant.isPersonal) return { plant, ...await extractPlantPalette(plant) };
    if (!plant.gbifKey) {
      return { plant, colors: null, error: { type: "custom-image-unavailable", message: "Chiave GBIF non disponibile." } };
    }

    const imageUrls = await getCustomPlantImageUrls(plant);
    if (!imageUrls.length) {
      return { plant, colors: null, error: { type: "custom-image-unavailable", message: "GBIF non ha immagini disponibili." } };
    }

    let lastResult = null;
    for (const customImageUrl of imageUrls.slice(0, 3)) {
      const result = await extractPlantPalette({ ...plant, customImageUrl });
      if (result.colors) return { plant, ...result };
      lastResult = result;
    }
    return {
      plant,
      colors: null,
      error: lastResult?.error?.type === "no-colors"
        ? lastResult.error
        : { type: "custom-image-unavailable", message: "Le immagini GBIF non sono accessibili per la palette." },
    };
  }));
  const failures = plantResults
    .filter((result) => result.error)
    .map((result) => ({ plant: result.plant.name, ...result.error }));
  const buckets = new Map();

  plantResults.flatMap((result) => result.colors || []).forEach((color) => {
    const hsl = color.hsl || hexToHsl(color.hex);
    if (!hsl || hsl.l < 7 || hsl.l > 94) return;
    const hueBucket = Math.floor(hsl.h / 30) * 30;
    const bucket = buckets.get(hueBucket) || { h: 0, s: 0, l: 0, count: 0 };
    bucket.h += hsl.h;
    bucket.s += hsl.s;
    bucket.l += hsl.l;
    bucket.count += 1;
    buckets.set(hueBucket, bucket);
  });

  const palette = [...buckets.entries()]
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 8)
    .map(([, bucket]) => {
      const h = bucket.h / bucket.count;
      const s = bucket.s / bucket.count;
      const l = bucket.l / bucket.count;
      return {
        hex: hslToHex(h, s, l),
        isDark: l < 50,
        textColor: l < 50 ? "#ffffff" : "#000000",
        hsl: { h, s, l }
      };
    })
    .sort((a, b) => a.hsl.h - b.hsl.h);
  return { palette, failures };
}

function plantPaletteFailureMessage(failures) {
  const inaccessible = failures.filter((failure) => failure.type === "image-inaccessible");
  const noColors = failures.filter((failure) => failure.type === "no-colors");
  const extractorUnavailable = failures.filter((failure) => failure.type === "extractor-unavailable");
  const customImagesUnavailable = failures.filter((failure) => failure.type === "custom-image-unavailable");
  const messages = [];

  if (inaccessible.length) {
    messages.push(`Immagini non accessibili: ${inaccessible.map((failure) => failure.plant).join(", ")}.`);
  }
  if (noColors.length) {
    messages.push(`Nessun colore estratto: ${noColors.map((failure) => failure.plant).join(", ")}.`);
  }
  if (extractorUnavailable.length) {
    messages.push("Estrazione colori non disponibile: Color Thief non è caricato.");
  }
  if (customImagesUnavailable.length) {
    messages.push(`Immagine non disponibile: ${customImagesUnavailable.map((failure) => failure.plant).join(", ")}.`);
  }
  return messages.join(" ");
}

async function renderGardenPalette(selectedPlants, container) {
  const signature = gardenPaletteSignature(selectedPlants);
  container.dataset.paletteSignature = signature;
  container.innerHTML = '<p class="palette-status">Calcolo della palette del giardino...</p>';

  try {
    let result;
    try {
      const stored = JSON.parse(localStorage.getItem(gardenPaletteStorageKey) || "null");
      result = stored?.signature === signature
        && Array.isArray(stored.palette)
        && Array.isArray(stored.failures)
        && stored.palette.length
        ? {
          palette: stored.palette,
          failures: stored.failures,
        }
        : null;
    } catch (error) {
      console.warn("Cache palette del giardino non leggibile:", error);
    }

    if (!result) {
      result = await buildGardenPalette(selectedPlants);
      if (result.palette.length) {
        try {
          localStorage.setItem(gardenPaletteStorageKey, JSON.stringify({ signature, ...result }));
        } catch (error) {
          console.warn("Cache palette del giardino non salvata:", error);
        }
      }
    }
    if (container.dataset.paletteSignature !== signature) return;
    const paletteHtml = result.palette.length ? paletteSwatchesHtml(result.palette) : "";
    const failureMessage = plantPaletteFailureMessage(result.failures);
    const emptyMessage = !result.palette.length && !failureMessage
      ? "Nessun colore estratto dalle immagini accessibili."
      : "";
    const statusHtml = failureMessage || emptyMessage
      ? `<p class="palette-status">${escapeHtml(failureMessage || emptyMessage)}</p>`
      : "";
    container.innerHTML = `${paletteHtml}${statusHtml}`;
  } catch (error) {
    console.warn("Creazione della palette del giardino non riuscita:", error);
    if (container.dataset.paletteSignature === signature) {
      container.innerHTML = '<p class="palette-status">Palette non disponibile.</p>';
    }
  }
}

// Restituisce la foto GBIF (fallback) per una pianta, se non c'è foto locale
function gbifImageFor(plant) {
  const record = botanicalData.get(plant.name);
  const img = record && record.gbif_image;
  if (!img || !img.url) return null;
  return img;
}

// Restituisce l'URL immagine preferito: locale -> GBIF -> null
function plantImageUrl(plant) {
  if (plant.isPersonal) return plant.customImageUrl || null;
  if (plant.image) return imageUrl(plant.image);
  const gbif = gbifImageFor(plant);
  return gbif ? gbif.url : null;
}

function paletteImageUrl(plant) {
  if (plant.isPersonal) return plant.customImageUrl || null;
  const imageSrc = plantImageUrl(plant);
  if (!imageSrc || plant.image || !gbifImageFor(plant)) return imageSrc;
  return `/api/gbif-image?url=${encodeURIComponent(imageSrc)}`;
}

function renderPlants() {
  const query = normalize(searchInput.value);
  const visiblePlants = plants.filter((plant) => {
    const matchesCategory = selectedCategory === "Tutte" || plant.category === selectedCategory;
    const matchesSearch = !query || normalize(`${plant.name} ${plant.category}`).includes(query);
    const matchesFavorites = !showFavorites || favorites.has(plantId(plant));
    return matchesCategory && matchesSearch && matchesFavorites;
  });

  resultsCount.textContent = `${visiblePlants.length} ${visiblePlants.length === 1 ? "pianta" : "piante"}`;
  favoriteCount.textContent = favorites.size;
  grid.hidden = visiblePlants.length === 0;
  emptyState.hidden = visiblePlants.length > 0;
  grid.innerHTML = visiblePlants.map((plant) => {
    const id = plantId(plant);
    const isFavorite = favorites.has(id);
    const isSelected = selectedPlants.has(id);
    const photoUrl = plantImageUrl(plant);
    const isRemote = !plant.image && gbifImageFor(plant);
    const artwork = photoUrl
      ? `<img class="plant-photo" src="${escapeAttribute(photoUrl)}" alt="" loading="lazy" decoding="async"${isRemote ? ' referrerpolicy="no-referrer"' : ""}>`
      : leafDrawing();
    return `
      <article class="plant-card${isSelected ? " is-selected" : ""}" data-details="${escapeAttribute(id)}" tabindex="0" role="button" aria-label="Apri scheda di ${escapeAttribute(plant.name)}">
        <div class="plant-art${photoUrl ? " has-photo" : ""}">
          <span class="plant-category-tag">${escapeHtml(plant.category)}</span>
          <button class="favorite-button" type="button" data-favorite="${escapeAttribute(id)}" aria-label="${isFavorite ? "Rimuovi dai" : "Aggiungi ai"} preferiti" aria-pressed="${isFavorite}" title="${isFavorite ? "Rimuovi dai" : "Aggiungi ai"} preferiti">${isFavorite ? "♥" : "♡"}</button>
          <button class="select-plant-button" type="button" data-select-plant="${escapeAttribute(id)}" aria-label="${isSelected ? "Rimuovi dalla" : "Aggiungi alla"} lista" aria-pressed="${isSelected}" title="${isSelected ? "Rimuovi dalla" : "Aggiungi alla"} lista">${isSelected ? "✓" : "+"}</button>
          ${artwork}
        </div>
        <div class="plant-card-body">
          <p class="plant-card-label">Selezione del giardino</p>
          <h3 class="plant-name">${escapeHtml(plant.name)}</h3>
          <button class="plant-details" type="button" data-details="${escapeAttribute(id)}">
            <span>Scopri la scheda</span><span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
  renderSelectionUI();
}

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("it");
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  saveFavorites();
  renderPlants();
}

function toggleSelectedPlant(id) {
  if (selectedPlants.has(id)) selectedPlants.delete(id);
  else selectedPlants.add(id);
  saveSelection();
  renderPlants();
}

function scientificNameForPlant(plant) {
  return scientificNameResolutionCache.get(plantId(plant))?.name || "";
}

function isReliableGbifScientificMatch(match) {
  const matchType = String(match?.matchType || "").toUpperCase();
  const confidence = Number(match?.confidence);
  return gbifAcceptedMatchTypes.has(matchType)
    && Number.isFinite(confidence)
    && confidence >= 80
    && typeof match?.canonicalName === "string"
    && match.canonicalName.trim() !== "";
}

function firstBinomialFromPlantName(name) {
  const markers = /\b(?:ssp|subsp|subspecies|var|forma|f|sp|spp)\.?\b/gi;
  const cleaned = String(name || "").replace(markers, " ").replace(/[“”"'()[\],]/g, " ");
  const match = cleaned.match(/\b([a-z][a-z-]+)\s+([a-z][a-z-]+)\b/i);
  if (!match) return null;
  const genus = `${match[1][0].toLocaleUpperCase("it")}${match[1].slice(1)}`;
  const epithet = match[2].toLocaleLowerCase("it");
  return `${genus} ${epithet}`;
}

function normalizedScientificNameCandidate(name) {
  const cleaned = String(name || "")
    .replace(/[“”"'()[\]]/g, " ")
    .replace(/\b(?:cultivar|cv|ssp|subsp|subspecies|var|forma|f|sp|spp)\.?\b/gi, " ")
    .replace(/\b(?:hybrid|hybrida|hybridus|×|x)\b/gi, " ")
    .replace(/[^\p{L}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return firstBinomialFromPlantName(cleaned);
}

async function fetchReliableGbifScientificMatch(name) {
  const url = new URL(gbifMatchEndpoint);
  url.searchParams.set("name", name);
  const response = await fetchWithTimeout(url, 8000);
  if (!response.ok) throw new Error(`GBIF HTTP ${response.status}`);
  const match = await response.json();
  return isReliableGbifScientificMatch(match) ? match : null;
}

async function resolveScientificName(plant) {
  const id = plantId(plant);
  const cached = scientificNameResolutionCache.get(id);
  if (cached) return cached;
  const pending = scientificNameResolutionRequests.get(id);
  if (pending) return pending;
  if (plant.isPersonal && plant.scientificName) {
    const result = { name: plant.scientificName, source: "GBIF" };
    scientificNameResolutionCache.set(id, result);
    return result;
  }
  if (!botanicalDataLoaded) return { name: null, reason: "dati botanici in caricamento" };

  const request = (async () => {
    const record = botanicalData.get(plant.name) || {};
    const pfafName = String(record.pfaf?.scientific_name || "").trim();
    if (pfafName) return { name: pfafName, source: "PFAF" };

    const gbif = record.gbif || {};
    if (isReliableGbifScientificMatch(gbif)) {
      return { name: gbif.canonicalName.trim(), source: "GBIF" };
    }

    const binomial = firstBinomialFromPlantName(plant.name);
    if (!binomial) {
      const reason = /["“”']|\bcv\.?\b|\bcultivar\b/i.test(plant.name)
        ? "cultivar non registrata"
        : "nome commerciale";
      return { name: null, reason };
    }

    let sawUnreliableMatch = Boolean(gbif.canonicalName);
    for (const candidate of [binomial, normalizedScientificNameCandidate(plant.name)]) {
      if (!candidate) continue;
      try {
        const match = await fetchReliableGbifScientificMatch(candidate);
        if (match) {
          return {
            name: match.canonicalName.trim(),
            note: normalize(plant.name.trim()) === normalize(candidate)
              ? null
              : "specie parente; cultivar non registrata",
            source: "GBIF",
          };
        }
        sawUnreliableMatch = true;
      } catch (error) {
        console.warn(`Risoluzione del nome scientifico GBIF non riuscita per "${plant.name}" (${candidate}):`, error);
        sawUnreliableMatch = true;
      }
    }

    return {
      name: null,
      reason: sawUnreliableMatch ? "match GBIF inaffidabile" : "cultivar non registrata",
    };
  })();

  scientificNameResolutionRequests.set(id, request);
  try {
    const result = await request;
    scientificNameResolutionCache.set(id, result);
    return result;
  } finally {
    scientificNameResolutionRequests.delete(id);
  }
}

function scientificNameResultHtml(result, className) {
  if (result.name) {
    return `<span class="${className}">${escapeHtml(result.name)}</span>${result.note
      ? `<small class="scientific-name-note">${escapeHtml(result.note)}</small>`
      : ""}`;
  }
  return `<span class="${className}">Nome scientifico non disponibile</span><small class="scientific-name-reason"> — Motivo: ${escapeHtml(result.reason || "match GBIF inaffidabile")}</small>`;
}

function renderSelectionUI() {
  const selectionCount = document.querySelector("#selection-count");
  const summary = document.querySelector("#selection-summary");
  const items = document.querySelector("#selection-items");
  const empty = document.querySelector("#selection-empty");
  const actions = document.querySelector("#selection-actions");
  const selected = getSelectedPlantRecords();
  const resolutionVersion = ++selectionScientificResolutionVersion;

  selectionCount.textContent = selected.length;
  summary.textContent = `${selected.length} ${selected.length === 1 ? "pianta selezionata" : "piante selezionate"}`;
  empty.hidden = selected.length > 0;
  actions.hidden = selected.length === 0;
  document.querySelector("#custom-plant-toggle").setAttribute("aria-expanded", String(customPlantFormOpen));
  renderCustomPlantForm();
  items.innerHTML = selected.map((plant) => {
    const id = plantId(plant);
    return `
      <li class="selection-item" data-selection-id="${escapeAttribute(id)}">
        <div>
          <strong>${escapeHtml(plant.name)}</strong>
          ${plant.isPersonal ? '<span class="custom-personal-badge">Personale</span>' : ""}
          <span data-scientific-result>${botanicalDataLoaded
            ? '<span class="selection-scientific">Risoluzione del nome scientifico…</span>'
            : '<span class="selection-scientific">Dati botanici in caricamento…</span>'}</span>
          ${plant.category && !plant.isPersonal ? `<span class="selection-category">${escapeHtml(plant.category)}</span>` : ""}
        </div>
        <button class="selection-remove" type="button" data-remove-selection="${escapeAttribute(id)}" aria-label="Rimuovi ${escapeAttribute(plant.name)} dalla lista">×</button>
      </li>
    `;
  }).join("");
  if (selected.length && botanicalDataLoaded) {
    void Promise.all(selected.map(async (plant) => [plantId(plant), await resolveScientificName(plant)]))
      .then((results) => {
        if (resolutionVersion !== selectionScientificResolutionVersion) return;
        results.forEach(([id, result]) => {
          const item = [...items.querySelectorAll(".selection-item")]
            .find((entry) => entry.dataset.selectionId === id);
          const target = item?.querySelector("[data-scientific-result]");
          if (target) target.innerHTML = scientificNameResultHtml(result, "selection-scientific");
        });
      });
  }
  const gardenPalette = document.querySelector("#garden-palette");
  gardenPalette.hidden = selected.length === 0;
  if (selected.length) {
    void renderGardenPalette(selected, gardenPalette);
  } else {
    gardenPalette.dataset.paletteSignature = "[]";
    try {
      localStorage.setItem(gardenPaletteStorageKey, JSON.stringify({ signature: "[]", palette: [] }));
    } catch (error) {
      console.warn("Cache palette del giardino non salvata:", error);
    }
  }
}

function getSelectedPlantRecords() {
  const catalogSelection = plants.filter((plant) => selectedPlants.has(plantId(plant)));
  const personalSelection = customPlants
    .filter((plant) => selectedPlants.has(customPlantId(plant)))
    .map((plant) => ({ ...plant, isPersonal: true, category: "Personale" }));
  return [...catalogSelection, ...personalSelection];
}

function renderCustomPlantSuggestions() {
  const suggestionList = document.querySelector("#custom-plant-suggestions");
  const status = document.querySelector("#custom-plant-search-status");
  if (!suggestionList || !status) return;

  suggestionList.innerHTML = customPlantSuggestions.map((suggestion, index) => `
    <button class="custom-suggestion" type="button" role="option" data-custom-suggestion="${index}">
      <span>${escapeHtml(suggestion.scientificName || suggestion.canonicalName || "Nome non disponibile")}</span>
      <small>${escapeHtml(suggestion.rank || "TAXON")} · GBIF ${escapeHtml(String(suggestion.key))}</small>
    </button>
  `).join("");
  if (customPlantSelectedSuggestion) {
    status.textContent = `Selezionata la chiave GBIF ${customPlantSelectedSuggestion.key}.`;
  } else if (customPlantSearchError) {
    status.textContent = customPlantSearchError;
  } else if (customPlantSearchQuery.trim() && !customPlantSuggestions.length) {
    status.textContent = "Nessun suggerimento GBIF disponibile.";
  } else {
    status.textContent = "";
  }
}

function renderCustomPlantForm() {
  const container = document.querySelector("#custom-plant-form-container");
  if (!customPlantFormOpen) {
    container.innerHTML = "";
    return;
  }
  container.innerHTML = `
    <form class="custom-plant-form" id="custom-plant-form">
      <label for="custom-plant-name">Nome</label>
      <input id="custom-plant-name" name="name" type="search" value="${escapeAttribute(customPlantSearchQuery)}" autocomplete="off" placeholder="Cerca su GBIF">
      <div class="custom-suggestions" id="custom-plant-suggestions" role="listbox" aria-label="Suggerimenti GBIF"></div>
      <p class="custom-search-status" id="custom-plant-search-status" aria-live="polite"></p>
      <div class="custom-form-actions">
        <button class="selection-action custom-submit" type="submit" id="custom-plant-submit" ${customPlantSelectedSuggestion ? "" : "disabled"}>Aggiungi</button>
        <button class="selection-action" type="button" id="custom-plant-cancel">Annulla</button>
      </div>
    </form>
  `;
  renderCustomPlantSuggestions();
}

async function searchCustomPlantSuggestions(query) {
  customPlantSearchController?.abort();
  const controller = new AbortController();
  customPlantSearchController = controller;
  try {
    const url = new URL("https://api.gbif.org/v1/species/suggest");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "8");
    const response = await fetchWithTimeout(url, 10000, { signal: controller.signal });
    if (!response.ok) throw new Error(`GBIF ha risposto HTTP ${response.status}.`);
    const results = await response.json();
    if (controller.signal.aborted || query !== customPlantSearchQuery) return;
    customPlantSearchError = "";
    customPlantSuggestions = Array.isArray(results)
      ? results.filter((suggestion) => Number.isSafeInteger(Number(suggestion.key)) && Number(suggestion.key) > 0).slice(0, 8)
      : [];
    renderCustomPlantSuggestions();
  } catch (error) {
    if (error.name === "AbortError") return;
    console.warn("Ricerca delle piante personali su GBIF non riuscita:", error);
    customPlantSuggestions = [];
    customPlantSearchError = `Ricerca GBIF non disponibile: ${error.message}`;
    renderCustomPlantSuggestions();
  }
}

function addCustomPlant() {
  const suggestion = customPlantSelectedSuggestion;
  if (!suggestion) return;
  const scientificName = String(suggestion.scientificName || suggestion.canonicalName || "").trim();
  const gbifKey = Number(suggestion.key);
  if (!scientificName || !Number.isSafeInteger(gbifKey) || gbifKey <= 0) return;

  let plant = customPlants.find((entry) =>
    entry.gbifKey === gbifKey || normalize(entry.name) === normalize(scientificName)
  );
  if (!plant) {
    plant = { name: scientificName, scientificName, gbifKey };
    const nextPlants = [...customPlants, plant];
    if (!saveCustomPlants(nextPlants)) return;
    customPlants = nextPlants;
  }
  selectedPlants.add(customPlantId(plant));
  saveSelection();
  customPlantFormOpen = false;
  customPlantSelectedSuggestion = null;
  customPlantSuggestions = [];
  customPlantSearchQuery = "";
  customPlantSearchError = "";
  renderSelectionUI();
}

function removeCustomPlant(id) {
  const plant = customPlants.find((entry) => customPlantId(entry) === id);
  if (!plant) return;
  const nextPlants = customPlants.filter((entry) => customPlantId(entry) !== id);
  if (!saveCustomPlants(nextPlants)) return;
  customPlants = nextPlants;
  selectedPlants.delete(id);
  saveSelection();
  plantPaletteCache.delete(id);
  savePlantPaletteCache();
  renderSelectionUI();
}

async function downloadSelection() {
  const selected = getSelectedPlantRecords();
  if (!selected.length) return;
  await Promise.all(selected.map(resolveScientificName));
  const escapeCsv = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const rows = [
    ["Pianta", "Nome scientifico", "Categoria", "Pagina"],
    ...selected.map((plant) => [plant.name, scientificNameForPlant(plant), plant.category, plant.page])
  ];
  const content = `\uFEFF${rows.map((row) => row.map(escapeCsv).join(";")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "erbario-lista-piante.csv";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderSelectionPrintReport(selected) {
  const report = document.querySelector("#selection-print-report");
  const generatedAt = new Intl.DateTimeFormat("it-IT", {
    dateStyle: "long",
    timeStyle: "short"
  }).format(new Date());

  report.innerHTML = `
    <header class="selection-print-header">
      <p class="selection-print-brand">ERBARIO · CATALOGO DI PIANTE</p>
      <h1>Lista delle piante selezionate</h1>
      <p class="selection-print-summary">
        ${selected.length} ${selected.length === 1 ? "pianta" : "piante"} ·
        generata il ${escapeHtml(generatedAt)} · ordine del catalogo
      </p>
    </header>
    <ol class="selection-print-list">
      ${selected.map((plant, index) => {
        const scientificName = scientificNameForPlant(plant);
        const page = plant.page == null || String(plant.page).trim() === ""
          ? "Riferimento di pagina non indicato"
          : `Catalogo, pagina ${plant.page}`;
        const gbifImage = !plant.image && gbifImageFor(plant);
        const imageSource = paletteImageUrl(plant);
        const photoCredit = plant.image
          ? representativePhotoNames.has(plant.name) ? "Foto rappresentativa" : "Foto locale"
          : gbifImage
            ? ["Foto GBIF", gbifImage.rightsHolder, gbifImage.license && `Licenza ${gbifImage.license}`].filter(Boolean).join(" · ")
            : "Foto non disponibile";
        const photo = imageSource
          ? `
            <figure class="selection-print-figure">
              <div class="selection-print-photo">
                <img src="${escapeAttribute(imageSource)}" alt="Foto associata a ${escapeAttribute(plant.name)}" loading="eager" decoding="async">
                <span class="selection-print-photo-fallback" hidden>Foto non caricabile</span>
              </div>
              <figcaption>${escapeHtml(photoCredit)}</figcaption>
            </figure>
          `
          : `
            <div class="selection-print-photo selection-print-photo--missing">
              <span>Foto<br>non disponibile</span>
            </div>
          `;

        return `
          <li class="selection-print-item">
            ${photo}
            <div class="selection-print-copy">
              <p class="selection-print-number">PIANTA ${String(index + 1).padStart(2, "0")}</p>
              <h2>${escapeHtml(plant.name)}</h2>
              <p class="selection-print-scientific">${escapeHtml(scientificName || "Nome scientifico non disponibile nei dati botanici")}</p>
              <dl class="selection-print-details">
                <div><dt>Categoria</dt><dd>${escapeHtml(plant.category || "Non indicata")}</dd></div>
                <div><dt>Riferimento</dt><dd>${escapeHtml(page)}</dd></div>
              </dl>
            </div>
          </li>
        `;
      }).join("")}
    </ol>
    <footer class="selection-print-notes">
      <p>La denominazione del catalogo è riportata senza modifiche. Il nome scientifico è quello disponibile nei dati PFAF o GBIF; può descrivere la specie associata e non necessariamente la cultivar esatta. Le foto sono quelle collegate alle schede e possono essere rappresentative.</p>
    </footer>
  `;
  report.hidden = false;
  report.setAttribute("aria-hidden", "true");
  report.classList.add("is-preparing");
  return report;
}

async function waitForSelectionPrintImages(report) {
  const images = [...report.querySelectorAll("img")];
  await Promise.all(images.map(async (image) => {
    let timeoutId;
    try {
      const decoded = typeof image.decode === "function"
        ? image.decode()
        : new Promise((resolve, reject) => {
          if (image.complete) {
            if (image.naturalWidth) resolve();
            else reject(new Error("Immagine non caricabile."));
            return;
          }
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", () => reject(new Error("Immagine non caricabile.")), { once: true });
        });
      await Promise.race([
        decoded,
        new Promise((_, reject) => {
          timeoutId = window.setTimeout(() => reject(new Error("Timeout caricamento foto.")), 10000);
        })
      ]);
      if (!image.naturalWidth) throw new Error("Immagine senza dimensioni.");
    } catch (error) {
      image.hidden = true;
      const fallback = image.closest(".selection-print-figure")?.querySelector(".selection-print-photo-fallback");
      if (fallback) fallback.hidden = false;
      console.warn(`Foto non inclusa nel PDF per "${image.alt}":`, error);
    } finally {
      window.clearTimeout(timeoutId);
    }
  }));
}

async function printSelection() {
  const selected = getSelectedPlantRecords();
  if (!selected.length) return;
  await Promise.all(selected.map(resolveScientificName));

  const report = renderSelectionPrintReport(selected);
  const reportParent = report.parentNode;
  const reportNextSibling = report.nextSibling;
  document.body.append(report);
  const originalTitle = document.title;
  document.title = `Erbario - Lista piante selezionate (${selected.length})`;
  await waitForSelectionPrintImages(report);

  let cleanedUp = false;
  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    report.hidden = true;
    report.classList.remove("is-preparing");
    report.removeAttribute("aria-hidden");
    if (reportNextSibling?.parentNode === reportParent) {
      reportParent.insertBefore(report, reportNextSibling);
    } else {
      reportParent.append(report);
    }
    document.title = originalTitle;
  };
  window.addEventListener("afterprint", cleanup, { once: true });
  try {
    report.hidden = false;
    window.print();
  } catch (error) {
    cleanup();
    console.error("Impossibile avviare la stampa della lista:", error);
  }
}

function openPlantDetails(id) {
  const plant = plants.find((item) => plantId(item) === id);
  if (!plant) return;
  document.querySelector("#dialog-category").textContent = plant.category;
  document.querySelector("#dialog-title").textContent = plant.name;
  document.querySelector("#dialog-source").textContent = plant.page
    ? `Riferimento: catalogo piante originale, pagina ${plant.page}.`
    : "Voce aggiunta al catalogo; non presente nelle pagine del progetto originale.";

  const gbifImg = gbifImageFor(plant);
  const photoUrl = plantImageUrl(plant);

  let note;
  if (!photoUrl) {
    note = "Non è stata trovata una fotografia con una corrispondenza abbastanza chiara; è mostrata un'illustrazione.";
  } else if (plant.image && representativePhotoNames.has(plant.name)) {
    note = "Foto rappresentativa del genere o della specie; la cultivar esatta può essere diversa.";
  } else if (plant.image) {
    note = "Fotografia associata dai file PNG presenti nel progetto.";
  } else if (gbifImg) {
    note = gbifImg.rightsHolder
      ? `Fotografia da GBIF (${escapeHtml(gbifImg.rightsHolder)}). Licenza: ${escapeHtml(gbifImg.license || "non specificata")}.`
      : "Fotografia da GBIF.";
  } else {
    note = "";
  }
  document.querySelector("#dialog-note").textContent = note;

  document.querySelector(".dialog-art").innerHTML = photoUrl
    ? `<img class="dialog-photo" src="${escapeAttribute(photoUrl)}" alt="" decoding="async"${gbifImg ? ' referrerpolicy="no-referrer"' : ""}>`
    : leafDrawing();
  document.querySelector("#dialog-botanical").innerHTML = botanicalDataError
    ? `<p class="botanical-loading">Dati botanici non disponibili.</p>${renderPlantPaletteSection()}<div id="gbif-distribution">${renderGbifMap(null, true)}</div>`
    : botanicalDataLoaded
      ? botanicalDetails(plant)
      : '<p class="botanical-loading">Caricamento dei dati botanici...</p>';
  dialog.showModal();
  void loadPlantPaletteIntoDialog(plant);
  if (botanicalDataLoaded || botanicalDataError) void loadGbifDistribution(plant);
}

// Costruisce la scheda botanica (dati GBIF + PFAF) per la dialog
function botanicalDetails(plant) {
  const record = botanicalData.get(plant.name);
  const gbif = (record && record.gbif) || {};
  const pfaf = (record && record.pfaf) || {};

  const rows = [];
  const add = (label, value) => {
    if (value !== undefined && value !== null && value !== "" && value !== false) {
      rows.push({ label, value });
    }
  };

  if (pfaf.matched_name && pfaf.match_method === "synonym") {
    add("Nome verificato come sinonimo", pfaf.matched_name);
  }
  add("Famiglia", gbif.family || pfaf.family);
  add("Genere", gbif.genus);
  add("Ordine", gbif.order);
  add("Nome comune", pfaf.common_name || gbif.vernacularName);

  // Caratteristiche (PFAF)
  add("Portamento", pfaf.habit ? `${pfaf.habit} · ${pfaf.deciduous_or_evergreen || ""}`.replace(/\s·\s$/, "") : pfaf.deciduous_or_evergreen);
  add("Altezza", pfaf.height);
  add("Larghezza", pfaf.width);
  add("Rusticità (UK)", pfaf.uk_hardiness);
  add("Terreno", pfaf.soil_display || pfaf.soil);
  add("pH", pfaf.ph_display || pfaf.ph);
  add("Esposizione", pfaf.shade_display || pfaf.shade);
  add("Umidità", pfaf.moisture_display || pfaf.moisture);
  add("Crescita", pfaf.growth_rate);
  add("Impollinatori", pfaf.pollinators);
  add("Necessita di terreno ben drenato", pfaf.well_drained === true ? "Sì" : pfaf.well_drained === false ? "No" : null);
  add("Resistenza alla siccità", pfaf.drought_tolerant === true ? "Sì" : pfaf.drought_tolerant === false ? "No" : null);
  add("Sempreverde/caducifoglia", pfaf.deciduous_or_evergreen);
  add("Autofertile", pfaf.self_fertile === true ? "Sì" : pfaf.self_fertile === false ? "No" : null);
  add("Profumata", pfaf.scented === true ? "Sì" : pfaf.scented === false ? "No" : null);
  add("Sensibile al gelo", pfaf.frost_tender === true ? "Sì" : pfaf.frost_tender === false ? "No" : null);
  add("Pericoli indicati da PFAF", pfaf.known_hazards);

  // Rating
  let ratingHtml = "";
  if (pfaf.edibility_rating != null || pfaf.medicinal_rating != null) {
    const stars = (value) => {
      const rating = Math.min(5, Math.max(0, Number(value) || 0));
      return "★".repeat(rating) + "☆".repeat(5 - rating);
    };
    ratingHtml = `<div class="ratings">`;
    if (pfaf.edibility_rating != null) ratingHtml += `<span class="rating"><span class="rating-label">Rating commestibilità PFAF</span><span class="rating-stars" aria-label="${pfaf.edibility_rating} su 5">${stars(pfaf.edibility_rating)}</span></span>`;
    if (pfaf.medicinal_rating != null) ratingHtml += `<span class="rating"><span class="rating-label">Rating medicinale PFAF</span><span class="rating-stars" aria-label="${pfaf.medicinal_rating} su 5">${stars(pfaf.medicinal_rating)}</span></span>`;
    ratingHtml += `</div>`;
  }

  const tableRows = rows
    .map((r) => `<dt class="botanical-term">${escapeHtml(r.label)}</dt><dd class="botanical-desc">${escapeHtml(r.value)}</dd>`)
    .join("");

  const sources = [];
  if (pfaf.pfaf_url) sources.push(`<a href="${escapeAttribute(pfaf.pfaf_url)}" target="_blank" rel="noopener">PFAF ↗</a>`);
  else if (Object.keys(pfaf).length) sources.push(`<a href="https://pfaf.org" target="_blank" rel="noopener">PFAF ↗</a>`);
  if (gbif.usageKey) sources.push(`<a href="https://www.gbif.org/species/${escapeAttribute(gbif.usageKey)}" target="_blank" rel="noopener">GBIF ↗</a>`);
  const sourceNotes = [
    sources.length ? `Fonti: ${sources.join(" · ")}.` : "",
    gbif.usageKey ? "Tassonomia GBIF (CC BY 4.0)." : "",
    Object.keys(pfaf).length
      ? "Dati strutturati PFAF (Plants For A Future, database fornito per uso personale). I rating PFAF non sono indicazioni per consumo o uso medicinale."
      : ""
  ].filter(Boolean).join(" ");

  void resolveScientificName(plant).then((result) => {
    if (!dialog.open || document.querySelector("#dialog-title").textContent !== plant.name) return;
    const target = document.querySelector("#botanical-scientific-name");
    if (target) {
      target.innerHTML = scientificNameResultHtml(result, "botanical-scientific-name-value");
      target.setAttribute("aria-live", "polite");
    }
  });

  return `
    <div class="botanical-panel">
      ${ratingHtml}
      <p class="botanical-scientific-name" id="botanical-scientific-name" aria-live="polite">
        <span class="botanical-scientific-name-label">Nome scientifico</span>
        <span class="botanical-scientific-name-value">Risoluzione del nome scientifico…</span>
      </p>
      ${tableRows ? `<dl class="botanical-grid">${tableRows}</dl>` : ""}
      ${renderPlantPaletteSection()}
      ${renderAdaptabilitySection(plant)}
      <div id="gbif-distribution">${renderGbifMap(null, true)}</div>
      ${sourceNotes ? `<p class="botanical-sources">${sourceNotes}</p>` : ""}
    </div>
  `;
}

function gbifScientificNameForPlant(plant) {
  const record = botanicalData.get(plant.name) || {};
  const pfaf = record.pfaf || {};
  const gbif = record.gbif || {};
  return pfaf.scientific_name || gbif.canonicalName || plant.name;
}

function renderGbifMap(taxonKey = null, loading = false) {
  let content;
  if (loading) {
    content = '<p class="gbif-status" role="status">Risoluzione della specie su GBIF…</p>';
  } else if (!Number.isSafeInteger(Number(taxonKey)) || Number(taxonKey) <= 0) {
    content = '<p class="gbif-status">Distribuzione non disponibile: nome scientifico non risolto su GBIF.</p>';
  } else {
    const key = Number(taxonKey);
    const tileUrl = new URL(gbifOccurrenceTileEndpoint);
    tileUrl.searchParams.set("taxonKey", String(key));
    tileUrl.searchParams.set("style", "classic.point");
    const speciesUrl = `https://www.gbif.org/species/${key}`;
    content = `
      <figure class="gbif-map-frame">
        <img class="gbif-map-image" src="${escapeAttribute(tileUrl.href)}" alt="Mappa globale statica delle occorrenze GBIF, taxon ${key}" loading="lazy" decoding="async">
        <figcaption>Distribuzione globale delle occorrenze · vista statica senza zoom.</figcaption>
      </figure>
      <a class="gbif-map-link" href="${escapeAttribute(speciesUrl)}" target="_blank" rel="noopener noreferrer">Apri mappa interattiva su GBIF ↗</a>
    `;
  }
  return `
    <section class="gbif-section" aria-labelledby="gbif-title">
      <h3 class="gbif-title" id="gbif-title">Distribuzione geografica (GBIF)</h3>
      <div class="gbif-content">${content}</div>
    </section>
  `;
}

async function resolveGbifTaxonKey(scientificName) {
  const name = String(scientificName || "").trim();
  if (!name) return null;
  const cacheKey = normalize(name);
  if (gbifTaxonCache.has(cacheKey)) return gbifTaxonCache.get(cacheKey);

  try {
    const url = new URL(gbifMatchEndpoint);
    url.searchParams.set("name", name);
    const response = await fetchWithTimeout(url, 5000);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const match = await response.json();
    const confidence = Number(match.confidence);
    const matchType = String(match.matchType || "").toUpperCase();
    const resolvedKey = Number(match.acceptedUsageKey || match.usageKey);
    if (!gbifAcceptedMatchTypes.has(matchType) || !Number.isFinite(confidence) || confidence < 80
      || !Number.isSafeInteger(resolvedKey) || resolvedKey <= 0) {
      console.warn(`Match GBIF inaffidabile per "${name}".`, {
        confidence: match.confidence,
        matchType: match.matchType,
      });
      gbifTaxonCache.set(cacheKey, null);
      return null;
    }
    gbifTaxonCache.set(cacheKey, resolvedKey);
    return resolvedKey;
  } catch (error) {
    console.warn(`Risoluzione GBIF non riuscita per "${name}":`, error);
    return null;
  }
}

async function loadGbifDistribution(plant) {
  const container = document.querySelector("#gbif-distribution");
  if (!container) return;
  container.innerHTML = renderGbifMap(null, true);
  const taxonKey = await resolveGbifTaxonKey(gbifScientificNameForPlant(plant));
  if (!dialog.open || document.querySelector("#dialog-title").textContent !== plant.name) return;
  const currentContainer = document.querySelector("#gbif-distribution");
  if (!currentContainer) return;
  currentContainer.innerHTML = renderGbifMap(taxonKey);
  const mapImage = currentContainer.querySelector(".gbif-map-image");
  if (mapImage) {
    mapImage.addEventListener("error", () => {
      const notice = document.createElement("p");
      notice.className = "gbif-status";
      notice.textContent = "Il tile della mappa GBIF non è al momento disponibile.";
      mapImage.replaceWith(notice);
    }, { once: true });
  }
}

// Legge la posizione salvata e valida il formato prima di riutilizzarla.
function loadUserLocation() {
  try {
    const saved = localStorage.getItem(userLocationKey);
    if (!saved) return null;
    const location = JSON.parse(saved);
    if (!location || typeof location.lat !== "number" || typeof location.lon !== "number") return null;
    const { lat, lon } = location;
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return null;
    }
    return { lat, lon };
  } catch (error) {
    console.warn("Coordinate del giardino non leggibili:", error);
    return null;
  }
}

// Salva coordinate già validate; gli errori di storage vengono mostrati nel form.
function saveUserLocation(lat, lon) {
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    throw new RangeError("Coordinate fuori dai limiti geografici.");
  }
  localStorage.setItem(userLocationKey, JSON.stringify({ lat, lon }));
}

function fetchWithTimeout(url, timeoutMs = 15000, options = {}) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => window.clearTimeout(timeoutId));
}

function formatApiError(service, error) {
  if (error && error.name === "AbortError") {
    return `${service}: la richiesta ha superato il tempo massimo. Riprova tra poco.`;
  }
  return `${service}: ${error && error.message ? error.message : "errore di rete o risposta non valida."}`;
}

function parseWmsFeatureInfo(text) {
  const content = String(text || "").trim();
  if (!content || /no features|serviceexception|exceptionreport/i.test(content)) return {};

  const plainStart = content.search(/@\d+\s/);
  if (plainStart >= 0) {
    const body = content.slice(plainStart).replace(/^@\d+\s*/, "").replace(/\r?\n/g, ";");
    const fields = body.split(";").map((value) => value.trim()).filter(Boolean);
    const firstValueIndex = fields.findIndex((value, index) => index > 0 && /^-?\d+(?:[.,]\d+)?$/.test(value));
    if (firstValueIndex > 0) {
      const names = fields.slice(0, firstValueIndex);
      const values = fields.slice(firstValueIndex, firstValueIndex + names.length);
      return Object.fromEntries(names.map((name, index) => [name.toUpperCase(), values[index] || ""]).filter(([, value]) => value));
    }
  }

  const html = new DOMParser().parseFromString(content, "text/html");
  const rows = [...html.querySelectorAll("tr")];
  const tableAttributes = {};
  rows.forEach((row) => {
    const cells = [...row.querySelectorAll("th, td")].map((cell) => cell.textContent.trim());
    if (cells.length >= 2 && cells[0] && cells[1]) tableAttributes[cells[0].toUpperCase()] = cells[1];
  });
  if (Object.keys(tableAttributes).length) return tableAttributes;

  const xml = new DOMParser().parseFromString(content, "application/xml");
  if (xml.querySelector("parsererror")) return {};
  const xmlAttributes = {};
  [...xml.getElementsByTagName("*")].forEach((element) => {
    if (element.children.length === 0 && element.textContent.trim()) {
      xmlAttributes[element.localName.toUpperCase()] = element.textContent.trim();
    }
  });
  return xmlAttributes;
}

function soilUnitFromWmsAttributes(attributes) {
  const valueFor = (pattern) => {
    const entry = Object.entries(attributes).find(([key, value]) => pattern.test(key) && value);
    return entry ? entry[1] : "";
  };
  const unitParts = [
    valueFor(/^(UDP_DESCR|SOIL_UNIT|SOILUNIT|UNIT_NAME|UNITA)$/),
    valueFor(/^(SIGLA|UDS|UC|STU|SOIL_CLASS|CLASS)$/),
  ].filter(Boolean);
  const unit = [...new Set(unitParts)].join(" · ")
    || valueFor(/^(SISTEMA|SOIL_REG|REGION)$/);
  const lcc = valueFor(/LCC|LAND.?CAPABILITY/);
  return { unit, lcc };
}

async function fetchPugliaSoilData(lat, lon) {
  const url = new URL("/api/puglia-soil", window.location.origin);
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  const response = await fetchWithTimeout(url, 5000);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const attributes = parseWmsFeatureInfo(await response.text());
  const { unit, lcc } = soilUnitFromWmsAttributes(attributes);
  if (!unit && !lcc) {
    const coverageOnly = Boolean(attributes.FOGLIO || attributes.TILE);
    return {
      uncovered: true,
      reason: coverageOnly
        ? "Carta Puglia: il punto non è coperto da unità pedologiche dettagliate; il WMS ha restituito solo FOGLIO/TILE."
        : "Carta Puglia: nessuna unità pedologica o classe LCC restituita per questo punto.",
    };
  }
  return {
    source: "Carta Pedologica Puglia 1:50.000",
    sourceId: "pugliaSoil",
    tipo: "regionale",
    unita: unit || "Non specificata",
    lcc: lcc || "Non disponibile",
    errors: [],
  };
}

function soilGridProxyUrl(lat, lon, property) {
  const url = new URL("/api/soilgrids", window.location.origin);
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("property", property);
  return url;
}

function parseSoilGridPayload(data) {
  const parsed = {};
  const layers = data && data.properties && Array.isArray(data.properties.layers)
    ? data.properties.layers
    : [];
  layers.forEach((layer) => {
    if (!soilGridProperties.includes(layer.name)) return;
    const depth = Array.isArray(layer.depths)
      ? layer.depths.find((item) => item.label === "0-5cm") || layer.depths[0]
      : null;
    const rawValue = depth && depth.values ? depth.values.mean : null;
    if (rawValue === null || rawValue === undefined || rawValue === "" || !Number.isFinite(Number(rawValue))) return;
    const factor = Number(layer.unit_measure && layer.unit_measure.d_factor);
    const divisor = Number.isFinite(factor) && factor > 0 ? factor : 1;
    const value = Number(rawValue) / divisor;
    if (Number.isFinite(value)) parsed[layer.name] = value;
  });
  return parsed;
}

function soilGridCoordinateKey(lat, lon) {
  return `${Number(lat.toFixed(3))}_${Number(lon.toFixed(3))}`;
}

function soilGridRequestUrl(lat, lon, property) {
  const roundedLat = Number(lat.toFixed(3));
  const roundedLon = Number(lon.toFixed(3));
  const url = new URL(soilGridEndpoint);
  url.searchParams.set("lon", String(roundedLon));
  url.searchParams.set("lat", String(roundedLat));
  url.searchParams.set("property", property);
  url.searchParams.set("depth", "0-5cm");
  url.searchParams.set("value", "mean");
  return url.href;
}

function normalizeSoilGridDiagnostics(payload, lat, lon) {
  if (Array.isArray(payload.requests)) return payload.requests;
  const rawLayers = payload.raw && payload.raw.properties && Array.isArray(payload.raw.properties.layers)
    ? payload.raw.properties.layers
    : [];
  const layersWithValues = new Set(rawLayers.filter((layer) => {
    const depth = Array.isArray(layer.depths)
      ? layer.depths.find((item) => item.label === "0-5cm") || layer.depths[0]
      : null;
    const mean = depth && depth.values ? depth.values.mean : null;
    return mean !== null && mean !== undefined && mean !== "" && Number.isFinite(Number(mean));
  }).map((layer) => layer.name));
  const returnedLayers = new Set(rawLayers.map((layer) => layer.name));
  const errors = Array.isArray(payload.errors) ? payload.errors : [];
  return soilGridProperties.map((property) => {
    const error = errors.find((item) => item.property === property);
    return {
      property,
      url: soilGridRequestUrl(lat, lon, property),
      status: returnedLayers.has(property) ? 200 : "missing",
      available: layersWithValues.has(property) && !error,
      error: error
        ? error.message
        : layersWithValues.has(property)
          ? null
          : returnedLayers.has(property)
            ? "SoilGrids ha restituito mean null per questa proprietà."
            : "Proprietà non inclusa nel file locale.",
    };
  });
}

function soilGridPropertyWarnings(requests) {
  return requests
    .filter((request) => !request.available)
    .map((request) => `${request.property}: ${request.error || "valore non disponibile nella stima SoilGrids"}`);
}

// Prova prima il pre-download statico; se manca, il proxy interroga ogni proprietà live.
async function fetchSoilGridsData(lat, lon) {
  const roundedLat = Number(lat.toFixed(3));
  const roundedLon = Number(lon.toFixed(3));
  const key = soilGridCoordinateKey(roundedLat, roundedLon);
  const localUrl = `data/soilgrids/${key}.json`;
  try {
    const response = await fetchWithTimeout(localUrl, 3000);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    const soilGridData = parseSoilGridPayload(payload.raw || payload);
    console.info(`SoilGrids: dati locali usati per ${roundedLat}, ${roundedLon} (scaricati il ${payload.fetchedAt || "data non disponibile"})`);
    return {
      ...soilGridData,
      requests: normalizeSoilGridDiagnostics(payload, roundedLat, roundedLon),
      propertyErrors: soilGridPropertyWarnings(normalizeSoilGridDiagnostics(payload, roundedLat, roundedLon)),
      dataSource: "offline",
    };
  } catch (error) {
    console.info(`SoilGrids: file locale non disponibile per ${roundedLat}, ${roundedLon}; uso il proxy live.`, error.message);
  }

  const response = await fetchWithTimeout(soilGridProxyUrl(lat, lon, "phh2o"), 15000);
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Il proxy SoilGrids ha restituito una risposta non JSON (HTTP ${response.status}).`);
  }
  if (!response.ok && !payload.raw) {
    throw new Error(payload.error || `HTTP ${response.status}`);
  }
  const soilGridData = parseSoilGridPayload(payload.raw || payload);
  const requests = normalizeSoilGridDiagnostics(payload, lat, lon);
  return {
    ...soilGridData,
    requests,
    propertyErrors: soilGridPropertyWarnings(requests),
    dataSource: "proxy",
  };
}

// CREA ed ESDAC sono esclusi: non forniscono misure pedologiche puntuali abbastanza affidabili.
async function fetchSoilDataCascaded(lat, lon) {
  const attempts = [];
  const isPuglia = lon >= pugliaRegionBounds.minLon && lon <= pugliaRegionBounds.maxLon
    && lat >= pugliaRegionBounds.minLat && lat <= pugliaRegionBounds.maxLat;

  if (isPuglia) {
    try {
      const regional = await fetchPugliaSoilData(lat, lon);
      if (regional && !regional.uncovered) return regional;
      attempts.push(regional?.reason || "Carta Puglia: nessuna unità pedologica interrogabile nel punto.");
    } catch (error) {
      attempts.push(`Carta Puglia: ${formatApiError("WMS regionale", error)}`);
    }
  }

  try {
    const soilGridData = await fetchSoilGridsData(lat, lon);
    if (!soilGridProperties.some((property) => Number.isFinite(soilGridData[property]))) {
      throw new Error("SoilGrids non ha restituito proprietà del suolo utilizzabili.");
    }
    return {
      ...soilGridData,
      ph: soilGridData.phh2o,
      source: "SoilGrids (ISRIC)",
      sourceId: "soilgrids",
      tipo: "internazionale",
      errors: [],
      cascadeNote: [...attempts, soilGridData.dataSource === "offline"
        ? "Dati SoilGrids caricati dal pre-download locale."
        : "Coordinate non pre-scaricate: dati richiesti al proxy live."].join(" "),
    };
  } catch (error) {
    attempts.push(`SoilGrids: ${formatApiError("ISRIC", error)}`);
  }

  throw new Error(attempts.join(" "));
}

function toIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

// Usa gli ultimi cinque anni civili completi per rendere confrontabili le somme annue.
async function fetchClimateData(lat, lon) {
  const currentYear = new Date().getFullYear();
  const endYear = currentYear - 1;
  const startYear = endYear - 4;
  const url = new URL(openMeteoArchiveEndpoint);
  url.searchParams.set("latitude", String(lat));
  url.searchParams.set("longitude", String(lon));
  url.searchParams.set("start_date", `${startYear}-01-01`);
  url.searchParams.set("end_date", `${endYear}-12-31`);
  url.searchParams.set("daily", "temperature_2m_min,temperature_2m_max,precipitation_sum");
  url.searchParams.set("timezone", "auto");

  const response = await fetchWithTimeout(url, 20000);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const payload = await response.json();
  const daily = payload.daily || {};
  const minValues = Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : [];
  const maxValues = Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : [];
  const rainValues = Array.isArray(daily.precipitation_sum) ? daily.precipitation_sum : [];
  const dates = Array.isArray(daily.time) ? daily.time : [];
  const numericValues = (values) => values.map((value) =>
    value === null || value === undefined || value === "" ? NaN : Number(value)
  ).filter(Number.isFinite);
  const minima = numericValues(minValues);
  const maxima = numericValues(maxValues);
  const annualTotals = new Map();
  dates.forEach((date, index) => {
    const rainfall = rainValues[index] === null || rainValues[index] === undefined || rainValues[index] === ""
      ? NaN
      : Number(rainValues[index]);
    if (!Number.isFinite(rainfall)) return;
    const year = String(date).slice(0, 4);
    annualTotals.set(year, (annualTotals.get(year) || 0) + rainfall);
  });
  const annualRainfall = [...annualTotals.values()];
  if (!minima.length || !maxima.length || !annualRainfall.length) {
    throw new Error("Open-Meteo non ha restituito abbastanza dati giornalieri per il periodo richiesto.");
  }
  return {
    minTempC: Math.min(...minima),
    maxTempC: Math.max(...maxima),
    meanAnnualPrecipitationMm: annualRainfall.reduce((sum, total) => sum + total, 0) / annualRainfall.length,
    years: [...annualTotals.keys()].sort(),
    annualTotals,
    elevation: payload.elevation !== null && payload.elevation !== undefined && Number.isFinite(Number(payload.elevation))
      ? Number(payload.elevation)
      : null,
  };
}

async function fetchWindData(lat, lon) {
  const url = new URL("/api/wind", window.location.origin);
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  const response = await fetchWithTimeout(url, 18000);
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Risposta non valida dal servizio del vento (HTTP ${response.status}).`);
  }
  if (!response.ok) {
    throw new Error(payload.error || `HTTP ${response.status}`);
  }
  return {
    source: payload.source,
    sourceId: payload.sourceId,
    meanSpeed: Number.isFinite(payload.meanSpeed) ? payload.meanSpeed : null,
    maxGust: Number.isFinite(payload.maxGust) ? payload.maxGust : null,
    maxGustLabel: payload.maxGustLabel || "Massimo disponibile",
    direction: Number.isFinite(payload.direction) ? payload.direction : null,
    units: payload.units || { speed: "m/s", direction: "°" },
    period: payload.period || "",
    fallbackReason: payload.fallbackReason || "",
  };
}

function compatibilityStatusLabel(status) {
  return {
    green: "Buona compatibilità",
    yellow: "Da approfondire",
    red: "Possibile incompatibilità",
    unknown: "Dati insufficienti",
  }[status] || "Dati insufficienti";
}

function calculateSoilCompatibility(plant, soilData) {
  const pfaf = (botanicalData.get(plant.name) || {}).pfaf || {};
  const comparisons = [];
  const hasLocalSoilValues = soilGridProperties.some((property) => Number.isFinite(soilData[property]));
  if (!hasLocalSoilValues && (soilData.unita || soilData.lcc)) {
    return {
      status: "unknown",
      explanation: "La carta descrive unità pedologiche e capacità d'uso del suolo; non fornisce valori puntuali sufficienti per confrontare pH e tessitura con la pianta.",
      comparisons: [
        ...(soilData.unita ? [{ status: "unknown", text: `Unità cartografica: ${soilData.unita}.` }] : []),
        ...(soilData.lcc ? [{ status: "unknown", text: `Classe LCC: ${soilData.lcc}.` }] : []),
      ],
    };
  }
  const pHPreferences = String(pfaf.ph || "").toUpperCase().match(/[ANB]/g) || [];
  if (Number.isFinite(soilData.phh2o) && pHPreferences.length) {
    const localClass = soilData.phh2o < 6.5 ? "A" : soilData.phh2o <= 7.5 ? "N" : "B";
    const accepted = pHPreferences.includes(localClass);
    let distance = 0;
    if (!accepted) {
      const bounds = { A: [0, 6.5], N: [6.5, 7.5], B: [7.5, 14] };
      distance = Math.min(...pHPreferences.map((code) => {
        const [min, max] = bounds[code];
        return soilData.phh2o < min ? min - soilData.phh2o : soilData.phh2o > max ? soilData.phh2o - max : 0;
      }));
    }
    comparisons.push({
      status: accepted ? "green" : distance >= 1 ? "red" : "yellow",
      text: accepted
        ? `pH locale ${soilData.phh2o.toFixed(1)} coerente con le preferenze PFAF (${pHPreferences.join("/")}).`
        : `pH locale ${soilData.phh2o.toFixed(1)} fuori dalle preferenze PFAF (${pHPreferences.join("/")}); verifica la tolleranza della specie.`,
    });
  } else if (Number.isFinite(soilData.phh2o)) {
    comparisons.push({ status: "unknown", text: `pH locale ${soilData.phh2o.toFixed(1)}; la pianta non ha una preferenza di pH PFAF registrata.` });
  }

  const sand = soilData.sand;
  const clay = soilData.clay;
  const textureCode = Number.isFinite(sand) && Number.isFinite(clay)
    ? clay >= 40 ? "H" : sand >= 60 && clay < 20 ? "L" : "M"
    : null;
  const texturePreferences = String(pfaf.soil || "").toUpperCase().match(/[LMH]/g) || [];
  if (textureCode && texturePreferences.length) {
    const textureName = { L: "leggera", M: "media", H: "pesante" }[textureCode];
    const accepted = texturePreferences.includes(textureCode);
    comparisons.push({
      status: accepted ? "green" : "yellow",
      text: accepted
        ? `Tessitura stimata ${textureName}, compatibile con le preferenze PFAF.`
        : `Tessitura stimata ${textureName}, non inclusa tra le preferenze PFAF (${texturePreferences.join("/")}).`,
    });
  } else if (textureCode) {
    comparisons.push({ status: "unknown", text: `Tessitura stimata ${textureCode === "L" ? "leggera" : textureCode === "H" ? "pesante" : "media"}; la pianta non ha una preferenza di tessitura PFAF registrata.` });
  }

  if (pfaf.well_drained === true) {
    comparisons.push({ status: "unknown", text: "La pianta preferisce terreno ben drenato; il drenaggio non è misurato da questa stima SoilGrids." });
  }
  if (comparisons.length === 0) {
    return {
      status: "unknown",
      explanation: "Dati pedologici della pianta non sufficienti per una valutazione completa.",
      comparisons,
    };
  }
  const statuses = comparisons.map((item) => item.status);
  const status = statuses.includes("red")
    ? "red"
    : statuses.includes("yellow") || statuses.includes("unknown")
      ? "yellow"
      : "green";
  return {
    status,
    explanation: status === "green"
      ? "I parametri confrontabili sono coerenti con le preferenze pedologiche PFAF."
      : status === "red"
        ? "È emersa una differenza marcata rispetto a una preferenza pedologica PFAF."
        : "Compatibilità parziale: verifica le differenze e i parametri non misurati.",
    comparisons,
  };
}

function calculateClimateCompatibility(plant, climateData) {
  const pfaf = (botanicalData.get(plant.name) || {}).pfaf || {};
  const tolerance = pfaf.climate_tolerance || {};
  const comparisons = [];
  const minTolerance = Number(tolerance.min_temp_c ?? pfaf.min_temp_c);
  const maxTolerance = Number(tolerance.max_temp_c ?? pfaf.max_temp_c);
  const minRain = Number(tolerance.annual_precipitation_min_mm ?? pfaf.annual_precipitation_min_mm);
  const maxRain = Number(tolerance.annual_precipitation_max_mm ?? pfaf.annual_precipitation_max_mm);

  if (Number.isFinite(minTolerance)) {
    const accepted = climateData.minTempC >= minTolerance;
    comparisons.push({
      status: accepted ? "green" : climateData.minTempC < minTolerance - 3 ? "red" : "yellow",
      text: `Minima locale ${climateData.minTempC.toFixed(1)} °C; soglia dichiarata ${minTolerance} °C.`,
    });
  } else if (pfaf.frost_tender === true) {
    const frostRisk = climateData.minTempC < 0;
    comparisons.push({
      status: frostRisk ? "red" : "green",
      text: frostRisk
        ? `PFAF segnala sensibilità al gelo e la minima storica è ${climateData.minTempC.toFixed(1)} °C.`
        : "PFAF segnala sensibilità al gelo; negli ultimi cinque anni completi non risultano minime sotto 0 °C.",
    });
  } else if (pfaf.frost_tender === false && climateData.minTempC >= 0) {
    comparisons.push({
      status: "green",
      text: "PFAF non segnala sensibilità al gelo e la minima storica locale resta sopra 0 °C.",
    });
  } else if (pfaf.frost_tender === false) {
    comparisons.push({
      status: "yellow",
      text: `PFAF non segnala sensibilità al gelo, ma non specifica una soglia numerica; minima locale ${climateData.minTempC.toFixed(1)} °C.`,
    });
  } else if (pfaf.frost_tender === undefined) {
    comparisons.push({
      status: "unknown",
      text: "PFAF non indica la sensibilità al gelo; il rischio locale non è valutabile.",
    });
  }

  if (Number.isFinite(maxTolerance)) {
    const accepted = climateData.maxTempC <= maxTolerance;
    comparisons.push({
      status: accepted ? "green" : climateData.maxTempC > maxTolerance + 3 ? "red" : "yellow",
      text: `Massima locale ${climateData.maxTempC.toFixed(1)} °C; soglia dichiarata ${maxTolerance} °C.`,
    });
  }
  if (Number.isFinite(minRain) || Number.isFinite(maxRain)) {
    const accepted = (!Number.isFinite(minRain) || climateData.meanAnnualPrecipitationMm >= minRain)
      && (!Number.isFinite(maxRain) || climateData.meanAnnualPrecipitationMm <= maxRain);
    comparisons.push({
      status: accepted ? "green" : "yellow",
      text: `Precipitazione media ${Math.round(climateData.meanAnnualPrecipitationMm)} mm/anno; range dichiarato ${Number.isFinite(minRain) ? minRain : "—"}–${Number.isFinite(maxRain) ? maxRain : "—"} mm/anno.`,
    });
  } else {
    comparisons.push({
      status: "unknown",
      text: `Precipitazione media ${Math.round(climateData.meanAnnualPrecipitationMm)} mm/anno; PFAF non fornisce un range quantitativo per la specie.`,
    });
  }

  if (comparisons.length === 1 && comparisons[0].status === "unknown") {
    return {
      status: "unknown",
      explanation: "Non sono disponibili soglie climatiche della pianta sufficienti al confronto.",
      comparisons,
    };
  }
  const statuses = comparisons.map((item) => item.status);
  const status = statuses.includes("red")
    ? "red"
    : statuses.includes("yellow") || statuses.includes("unknown")
      ? "yellow"
      : "green";
  return {
    status,
    explanation: status === "green"
      ? "I limiti climatici disponibili non mostrano conflitti evidenti."
      : status === "red"
        ? "I dati climatici locali superano una soglia di tolleranza disponibile."
        : "Confronto climatico parziale: i dati locali sono mostrati, ma mancano soglie precise per alcuni fattori.",
    comparisons,
  };
}

// Seleziona solo le fonti che hanno effettivamente contribuito alla scheda.
function usedDataSourceIds(plant, soilData = null, climateData = null, windData = null) {
  const record = botanicalData.get(plant.name) || {};
  const hasValues = (data) => data && Object.values(data).some((value) =>
    value !== null && value !== undefined && value !== ""
  );
  const sources = [];

  if (hasValues(record.gbif) || (!plant.image && record.gbif_image && record.gbif_image.url)) {
    sources.push("gbif");
  }
  if (hasValues(record.pfaf)) sources.push("pfaf");
  if (soilData && dataSourceCatalog[soilData.sourceId]) {
    sources.push(soilData.sourceId);
  } else if (soilData && soilGridProperties.some((property) => Number.isFinite(soilData[property]))) {
    sources.push("soilgrids");
  }
  if (climateData && Number.isFinite(climateData.minTempC)
    && Number.isFinite(climateData.maxTempC)
    && Number.isFinite(climateData.meanAnnualPrecipitationMm)) {
    sources.push("openMeteo");
  }
  if (windData && dataSourceCatalog[windData.sourceId]) {
    sources.push(windData.sourceId);
  }
  return sources;
}

// Genera l'elenco delle fonti effettivamente passate dal chiamante.
function renderDataSources(usedSources) {
  const sources = [...new Set(usedSources)]
    .map((sourceId) => dataSourceCatalog[sourceId])
    .filter(Boolean);

  const sourceItems = sources.map((source) => {
    const officialLink = `<a class="adapt-source-link" href="${escapeAttribute(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)} <span aria-hidden="true">↗</span></a>`;
    const license = source.licenseUrl
      ? `<a class="adapt-source-license" href="${escapeAttribute(source.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.license)}</a>`
      : `<span class="adapt-source-license">${escapeHtml(source.license)}</span>`;
    const endpoint = source.endpoint
      ? `<p class="adapt-source-endpoint"><span>${escapeHtml(source.endpointLabel || "Riferimento endpoint API")}:</span> <code>${escapeHtml(source.endpoint)}</code></p>`
      : "";
    return `
      <li class="adapt-source-item">
        <div class="adapt-source-heading">${officialLink}${license}</div>
        <p class="adapt-source-description">${escapeHtml(source.description)}</p>
        ${endpoint}
      </li>
    `;
  }).join("");

  return `
    <section class="adapt-data-sources" aria-labelledby="adapt-data-sources-title">
      <h4 class="adapt-subtitle adapt-data-sources-title" id="adapt-data-sources-title">Fonti dei dati</h4>
      <p class="adapt-source-proxy-note">La carta pedologica regionale e le richieste SoilGrids passano dal proxy Node della stessa origine (<code>/api/...</code>); il browser non le contatta direttamente.</p>
      <p class="adapt-source-proxy-note">SoilGrids usa file locali solo per coordinate pre-scaricate e arrotondate a tre decimali; le altre passano al proxy live, soggetto al limite di 1 richiesta al secondo e 100 al giorno e a possibili errori upstream. Le stime hanno risoluzione di circa 250 m e non sostituiscono un'analisi pedologica puntuale.</p>
      ${sources.length
        ? `<ul class="adapt-source-list">${sourceItems}</ul>`
        : '<p class="adapt-source-empty">Nessuna fonte disponibile per questa pianta o località.</p>'}
    </section>
  `;
}

function renderAdaptabilitySection(plant) {
  const savedLocation = loadUserLocation();
  const pfaf = (botanicalData.get(plant.name) || {}).pfaf || {};
  const hasSoilPreferences = Boolean(pfaf.ph || pfaf.soil || typeof pfaf.well_drained === "boolean");
  return `
    <section class="adapt-section" aria-labelledby="adapt-title">
      <p class="adapt-eyebrow">Analisi del luogo</p>
      <h3 class="adapt-title" id="adapt-title">Adattabilità al tuo luogo</h3>
      <p class="adapt-intro">Inserisci le coordinate del giardino per stimare suolo, clima e vento locali.</p>
      ${!hasSoilPreferences ? '<p class="adapt-note">Dati pedologici della pianta non sufficienti per una valutazione completa; i dati locali saranno comunque mostrati.</p>' : ""}
      <form class="adapt-form" data-adapt-form data-adapt-plant="${escapeAttribute(plantId(plant))}">
        <label class="adapt-field">
          <span>Latitudine</span>
          <input name="latitude" type="number" min="-90" max="90" step="any" inputmode="decimal" placeholder="es. 41.1171" value="${savedLocation ? savedLocation.lat : ""}" required>
        </label>
        <label class="adapt-field">
          <span>Longitudine</span>
          <input name="longitude" type="number" min="-180" max="180" step="any" inputmode="decimal" placeholder="es. 16.8719" value="${savedLocation ? savedLocation.lon : ""}" required>
        </label>
        <button class="adapt-submit" type="submit">Calcola adattabilità</button>
      </form>
      <p class="adapt-status" data-adapt-status aria-live="polite">${savedLocation ? "Coordinate salvate nel browser." : "Inserisci le coordinate del tuo giardino per calcolare l'adattabilità."}</p>
      <div class="adapt-results" data-adapt-results></div>
      <div data-adapt-sources>${renderDataSources(usedDataSourceIds(plant))}</div>
    </section>
  `;
}

function soilMetricRows(soilData) {
  const rows = [];
  if (soilData.sourceId === "soilgrids") {
    rows.push(
      ["pH (0–5 cm)", Number.isFinite(soilData.phh2o) ? soilData.phh2o.toFixed(1) : null],
      ["Sabbia", Number.isFinite(soilData.sand) ? `${soilData.sand.toFixed(1)}%` : null],
      ["Argilla", Number.isFinite(soilData.clay) ? `${soilData.clay.toFixed(1)}%` : null],
      ["Carbonio organico", Number.isFinite(soilData.soc) ? `${soilData.soc.toFixed(1)} g/kg` : null],
      ["Capacità di scambio cationico", Number.isFinite(soilData.cec) ? `${soilData.cec.toFixed(1)} cmol(c)/kg` : null],
    );
  }
  if (soilData.unita) rows.push(["Unità cartografica", soilData.unita]);
  if (soilData.lcc) rows.push(["Classe LCC", soilData.lcc]);
  if (soilData.info) rows.push(["Nota", soilData.info]);
  return rows.map(([label, value]) => `
    <div class="adapt-metric">
      <span class="adapt-metric-label">${escapeHtml(label)}</span>
      <strong>${escapeHtml(value || "Non disponibile")}</strong>
    </div>
  `).join("");
}

function renderCompatibilityBlock(title, result) {
  return `
    <section class="adapt-compatibility">
      <div class="adapt-compatibility-heading">
        <span class="adapt-light adapt-light--${result.status}" aria-hidden="true"></span>
        <h4>${escapeHtml(title)} · ${escapeHtml(compatibilityStatusLabel(result.status))}</h4>
      </div>
      <p>${escapeHtml(result.explanation)}</p>
      ${result.comparisons.length
        ? `<ul>${result.comparisons.map((item) => `<li>${escapeHtml(item.text)}</li>`).join("")}</ul>`
        : ""}
    </section>
  `;
}

function renderSoilGridDiagnostics(soilData) {
  if (!Array.isArray(soilData.requests) || !soilData.requests.length) return "";
  const labels = {
    phh2o: "pH",
    sand: "Sabbia",
    silt: "Limo",
    clay: "Argilla",
    soc: "Carbonio organico",
    cec: "Capacità di scambio cationico",
  };
  const rows = soilData.requests.map((request) => {
    const status = Number.isFinite(Number(request.status))
      ? `HTTP ${request.status}`
      : String(request.status || "stato non disponibile");
    const availability = request.available ? "valore disponibile" : "valore mancante";
    return `
      <li class="adapt-soil-debug-item">
        <div><strong>${escapeHtml(labels[request.property] || request.property)}</strong><span>${escapeHtml(status)} · ${availability}</span></div>
        <code>${escapeHtml(request.url)}</code>
        ${request.error ? `<p>${escapeHtml(request.error)}</p>` : ""}
      </li>
    `;
  }).join("");
  return `
    <details class="adapt-soil-debug">
      <summary>Diagnostica SoilGrids: URL e stato per proprietà</summary>
      <ul>${rows}</ul>
    </details>
  `;
}

function renderAdaptabilityResults(plant, soilData, climateData, windData, errors) {
  const soilCompatibility = soilData
    ? calculateSoilCompatibility(plant, soilData)
    : { status: "unknown", explanation: "Compatibilità del suolo non calcolabile.", comparisons: [] };
  const climateCompatibility = climateData
    ? calculateClimateCompatibility(plant, climateData)
    : { status: "unknown", explanation: "Compatibilità climatica non calcolabile.", comparisons: [] };
  const overallStatus = [soilCompatibility.status, climateCompatibility.status].includes("red")
    ? "red"
    : [soilCompatibility.status, climateCompatibility.status].includes("green")
      && ![soilCompatibility.status, climateCompatibility.status].includes("unknown")
      && soilCompatibility.status === "green" && climateCompatibility.status === "green"
      ? "green"
      : "yellow";
  const soilMetrics = soilData ? soilMetricRows(soilData) : "";
  const climateMetrics = climateData ? `
    <div class="adapt-metric">
      <span class="adapt-metric-label">Minima assoluta (5 anni)</span>
      <strong>${climateData.minTempC.toFixed(1)} °C</strong>
    </div>
    <div class="adapt-metric">
      <span class="adapt-metric-label">Massima assoluta (5 anni)</span>
      <strong>${climateData.maxTempC.toFixed(1)} °C</strong>
    </div>
    <div class="adapt-metric">
      <span class="adapt-metric-label">Precipitazione media annua (${climateData.years[0]}–${climateData.years[climateData.years.length - 1]})</span>
      <strong>${Math.round(climateData.meanAnnualPrecipitationMm)} mm</strong>
    </div>
    ${climateData.elevation !== null ? `<div class="adapt-metric"><span class="adapt-metric-label">Quota del modello</span><strong>${Math.round(climateData.elevation)} m</strong></div>` : ""}
  ` : "";
  const windMetrics = windData ? `
    <div class="adapt-metric">
      <span class="adapt-metric-label">Vento medio</span>
      <strong>${windData.meanSpeed === null ? "Non disponibile" : `${windData.meanSpeed.toFixed(2)} ${escapeHtml(windData.units.speed)}`}</strong>
    </div>
    <div class="adapt-metric">
      <span class="adapt-metric-label">${escapeHtml(windData.maxGustLabel)}</span>
      <strong>${windData.maxGust === null ? "Non disponibile" : `${windData.maxGust.toFixed(2)} ${escapeHtml(windData.units.speed)}`}</strong>
    </div>
    <div class="adapt-metric">
      <span class="adapt-metric-label">Direzione prevalente</span>
      <strong>${windData.direction === null ? "Non disponibile" : `${Math.round(windData.direction)}${escapeHtml(windData.units.direction)} (da nord, senso orario)`}</strong>
    </div>
    ${windData.period ? `<div class="adapt-metric"><span class="adapt-metric-label">Periodo</span><strong>${escapeHtml(windData.period)}</strong></div>` : ""}
  ` : "";
  const errorHtml = errors.length
    ? `<ul class="adapt-errors">${errors.map((error) => `<li>${escapeHtml(error)}</li>`).join("")}</ul>`
    : "";
  const soilUnavailable = soilData && soilData.sourceId === "soilgrids"
    && !soilGridProperties.some((property) => Number.isFinite(soilData[property]))
    ? '<p class="adapt-note">SoilGrids ha risposto, ma non dispone di stime per questo punto.</p>'
    : "";
  const missingSoilProperties = soilData?.propertyErrors?.length || 0;
  const soilPartialNotice = missingSoilProperties
    ? `<p class="adapt-note">SoilGrids: ${missingSoilProperties} proprietà non disponibili per questo punto.</p>`
    : "";
  const soilFailureNotice = !soilData && (climateData || windData)
    ? `<p class="adapt-note">${climateData
      ? "Dati del suolo non disponibili in questo momento; il clima è mostrato sotto."
      : "Dati del suolo non disponibili in questo momento; sono mostrati gli altri dati disponibili."}</p>`
    : "";
  const sourceNotice = soilData && soilData.cascadeNote
    ? `<p class="adapt-note">${escapeHtml(soilData.cascadeNote)}</p>`
    : "";
  const windNotice = windData?.fallbackReason
    ? `<p class="adapt-note">Fallback usato: ${escapeHtml(windData.fallbackReason)}</p>`
    : "";
  const intenseWindNotice = windData && windData.maxGust > 15
    ? '<p class="adapt-note adapt-wind-note">Vento intenso: valuta piante frangivento o barriere fisiche. Nel catalogo: Elaeagnus ebbingei, Laurus nobilis e Teucrium fruticans.</p>'
    : "";
  return `
    <div class="adapt-report">
      <div class="adapt-overall adapt-overall--${overallStatus}">
        <span class="adapt-light adapt-light--${overallStatus}" aria-hidden="true"></span>
        <strong>Valutazione complessiva: ${escapeHtml(compatibilityStatusLabel(overallStatus))}</strong>
      </div>
      ${soilData ? `<h4 class="adapt-subtitle">Suolo · ${escapeHtml(soilData.source)} · livello ${escapeHtml(soilData.tipo)}</h4><div class="adapt-metrics">${soilMetrics}</div>` : ""}
      ${soilData ? renderSoilGridDiagnostics(soilData) : ""}
      ${climateData ? `<h4 class="adapt-subtitle">Clima storico · ${climateData.years[0]}–${climateData.years[climateData.years.length - 1]}</h4><div class="adapt-metrics">${climateMetrics}</div>` : ""}
      ${windData ? `<h4 class="adapt-subtitle">Vento · ${escapeHtml(windData.source)}${windData.period ? ` · ${escapeHtml(windData.period)}` : ""}</h4><div class="adapt-metrics adapt-wind-metrics">${windMetrics}</div>` : ""}
      ${soilUnavailable}
      ${soilPartialNotice}
      ${soilFailureNotice}
      ${sourceNotice}
      ${windNotice}
      ${intenseWindNotice}
      ${soilData && !soilData.aggregato ? renderCompatibilityBlock("Suolo", soilCompatibility) : ""}
      ${climateData ? renderCompatibilityBlock("Clima", climateCompatibility) : ""}
      ${errorHtml}
      <p class="adapt-disclaimer">Stime e osservazioni indicative, non garanzie di attecchimento. Il massimo NASA POWER è climatologico e non una raffica osservata; i dati ARPA dipendono dalla stazione e dal periodo disponibili. Verifica pH, drenaggio e microclima sul posto.</p>
    </div>
  `;
}

async function calculateAdaptability(form) {
  const latitude = form.elements.latitude;
  const longitude = form.elements.longitude;
  const lat = Number(latitude.value);
  const lon = Number(longitude.value);
  const status = form.parentElement.querySelector("[data-adapt-status]");
  const results = form.parentElement.querySelector("[data-adapt-results]");
  const sourcesContainer = form.parentElement.querySelector("[data-adapt-sources]");
  const plant = plants.find((item) => plantId(item) === form.dataset.adaptPlant);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90 || !Number.isFinite(lon) || lon < -180 || lon > 180) {
    status.textContent = "Inserisci una latitudine tra −90 e 90 e una longitudine tra −180 e 180.";
    results.innerHTML = "";
    sourcesContainer.innerHTML = renderDataSources(plant ? usedDataSourceIds(plant) : []);
    return;
  }

  const button = form.querySelector("[type='submit']");
  if (!plant) {
    status.textContent = "Impossibile identificare la pianta per questa valutazione.";
    return;
  }

  let locationSaved = true;
  try {
    saveUserLocation(lat, lon);
  } catch (error) {
    console.error("Impossibile salvare le coordinate:", error);
    locationSaved = false;
  }

  const cacheKey = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  button.disabled = true;
  status.textContent = "Recupero stime del suolo, del clima e del vento…";
  results.innerHTML = "";
  sourcesContainer.innerHTML = renderDataSources(usedDataSourceIds(plant));
  try {
    let data = adaptabilityCache.get(cacheKey);
    if (!data) {
      const [soilResult, climateResult, windResult] = await Promise.allSettled([
        fetchSoilDataCascaded(lat, lon),
        fetchClimateData(lat, lon),
        fetchWindData(lat, lon),
      ]);
      const errors = [];
      const soilData = soilResult.status === "fulfilled" ? soilResult.value : null;
      const climateData = climateResult.status === "fulfilled" ? climateResult.value : null;
      const windData = windResult.status === "fulfilled" ? windResult.value : null;
      const soilError = soilResult.status === "rejected"
        ? formatApiError("Suolo", soilResult.reason)
        : "";
      if (soilError) {
        console.warn("Dati del suolo non disponibili:", soilResult.reason);
      }
      if (climateResult.status === "rejected") errors.push(formatApiError("Open-Meteo", climateResult.reason));
      if (windResult.status === "rejected") errors.push(formatApiError("Vento", windResult.reason));
      data = { soilData, climateData, windData, soilError, errors };
      if (errors.length === 0 && !soilError && !soilData?.propertyErrors?.length) {
        adaptabilityCache.set(cacheKey, data);
      }
    }
    results.innerHTML = renderAdaptabilityResults(
      plant,
      data.soilData,
      data.climateData,
      data.windData,
      data.errors,
    );
    sourcesContainer.innerHTML = renderDataSources(usedDataSourceIds(plant, data.soilData, data.climateData, data.windData));
    status.textContent = data.soilError && data.climateData
      ? "Dati del suolo non disponibili in questo momento; il clima è mostrato sotto."
      : data.soilError
        ? "Dati del suolo non disponibili in questo momento."
        : data.soilData || data.climateData || data.windData
      ? data.errors.length
        ? `Valutazione parziale: alcuni dati non sono disponibili. Puoi riprovare.${locationSaved ? "" : " Le coordinate non sono state salvate nel browser."}`
        : `Valutazione aggiornata.${locationSaved ? " Coordinate salvate nel browser." : " Le coordinate non sono state salvate nel browser."}`
      : "I servizi non hanno restituito dati; controlla la connessione e riprova.";
  } catch (error) {
    console.error("Calcolo adattabilità non riuscito:", error);
    status.textContent = `Impossibile completare la valutazione: ${error.message}`;
  } finally {
    button.disabled = false;
  }
}

filterContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderFilters();
  renderPlants();
});

searchInput.addEventListener("input", renderPlants);

favoritesToggle.addEventListener("click", () => {
  showFavorites = !showFavorites;
  favoritesToggle.setAttribute("aria-pressed", String(showFavorites));
  renderPlants();
});

grid.addEventListener("click", (event) => {
  const selectionButton = event.target.closest("[data-select-plant]");
  if (selectionButton) {
    toggleSelectedPlant(selectionButton.dataset.selectPlant);
    return;
  }
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }
  const plantPhoto = event.target.closest(".plant-photo");
  if (plantPhoto) {
    toggleSelectedPlant(plantPhoto.closest(".plant-card").dataset.details);
    return;
  }
  const detailButton = event.target.closest("[data-details]");
  if (detailButton) openPlantDetails(detailButton.dataset.details);
});

document.querySelector("#selection-open").addEventListener("click", () => {
  renderSelectionUI();
  selectionDialog.showModal();
});

document.querySelector("#custom-plant-toggle").addEventListener("click", () => {
  customPlantFormOpen = !customPlantFormOpen;
  if (!customPlantFormOpen) {
    customPlantSearchController?.abort();
    window.clearTimeout(customPlantSearchTimer);
  }
  renderSelectionUI();
  if (customPlantFormOpen) document.querySelector("#custom-plant-name")?.focus();
});

document.querySelector("#custom-plant-form-container").addEventListener("input", (event) => {
  if (event.target.id !== "custom-plant-name") return;
  customPlantSearchQuery = event.target.value.trim();
  customPlantSearchError = "";
  customPlantSelectedSuggestion = null;
  customPlantSuggestions = [];
  document.querySelector("#custom-plant-submit").disabled = true;
  renderCustomPlantSuggestions();
  customPlantSearchController?.abort();
  window.clearTimeout(customPlantSearchTimer);
  if (!customPlantSearchQuery) return;
  const query = customPlantSearchQuery;
  customPlantSearchTimer = window.setTimeout(() => {
    void searchCustomPlantSuggestions(query);
  }, 300);
});

document.querySelector("#custom-plant-form-container").addEventListener("click", (event) => {
  const suggestionButton = event.target.closest("[data-custom-suggestion]");
  if (suggestionButton) {
    const suggestion = customPlantSuggestions[Number(suggestionButton.dataset.customSuggestion)];
    if (!suggestion) return;
    customPlantSelectedSuggestion = suggestion;
    customPlantSearchQuery = suggestion.scientificName || suggestion.canonicalName || "";
    document.querySelector("#custom-plant-name").value = customPlantSearchQuery;
    document.querySelector("#custom-plant-submit").disabled = false;
    renderCustomPlantSuggestions();
    return;
  }
  if (event.target.closest("#custom-plant-cancel")) {
    customPlantFormOpen = false;
    customPlantSearchController?.abort();
    window.clearTimeout(customPlantSearchTimer);
    customPlantSelectedSuggestion = null;
    customPlantSuggestions = [];
    customPlantSearchQuery = "";
    customPlantSearchError = "";
    renderSelectionUI();
  }
});

document.querySelector("#custom-plant-form-container").addEventListener("submit", (event) => {
  if (event.target.id !== "custom-plant-form") return;
  event.preventDefault();
  addCustomPlant();
});

document.querySelector("#selection-items").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-selection]");
  if (!removeButton) return;
  const id = removeButton.dataset.removeSelection;
  if (customPlants.some((plant) => customPlantId(plant) === id)) {
    removeCustomPlant(id);
    return;
  }
  selectedPlants.delete(id);
  saveSelection();
  renderPlants();
});

document.querySelector("#selection-clear").addEventListener("click", () => {
  selectedPlants.clear();
  saveSelection();
  renderPlants();
});

document.querySelector("#selection-download").addEventListener("click", downloadSelection);
document.querySelector("#selection-print").addEventListener("click", printSelection);
document.querySelector(".selection-dialog-close").addEventListener("click", () => selectionDialog.close());
selectionDialog.addEventListener("click", (event) => {
  if (event.target === selectionDialog) selectionDialog.close();
});

document.querySelector("#dialog-botanical").addEventListener("submit", (event) => {
  const form = event.target.closest("[data-adapt-form]");
  if (!form) return;
  event.preventDefault();
  calculateAdaptability(form);
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  selectedCategory = "Tutte";
  showFavorites = false;
  searchInput.value = "";
  favoritesToggle.setAttribute("aria-pressed", "false");
  renderFilters();
  renderPlants();
});

document.querySelector("#gallery-search").addEventListener("input", renderGallery);

document.querySelectorAll("[data-gallery-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    galleryFilter = button.dataset.galleryFilter;
    document.querySelectorAll("[data-gallery-filter]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderGallery();
  });
});

document.querySelector("#photo-grid").addEventListener("click", (event) => {
  const card = event.target.closest("[data-photo-url]");
  if (!card) return;
  const photoDialog = document.querySelector("#photo-dialog");
  const photoImage = document.querySelector("#photo-dialog-image");
  photoImage.src = card.dataset.photoUrl.split("/").map(encodeURIComponent).join("/");
  photoImage.alt = card.dataset.photoName;
  document.querySelector("#photo-dialog-title").textContent = card.dataset.photoName;
  document.querySelector("#photo-dialog-status").textContent = card.dataset.photoStatus;
  photoDialog.showModal();
});

document.querySelector(".photo-dialog-close").addEventListener("click", () => {
  document.querySelector("#photo-dialog").close();
});

document.querySelector("#photo-dialog").addEventListener("click", (event) => {
  if (event.target === document.querySelector("#photo-dialog")) {
    document.querySelector("#photo-dialog").close();
  }
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

// Supporto tastiera: Enter/Spazio sulla card apre i dettagli
grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".plant-card[data-details]");
  if (!card) return;
  event.preventDefault();
  openPlantDetails(card.dataset.details);
});

grid.addEventListener("error", (event) => {
  const image = event.target.closest("img.plant-photo");
  if (!image) return;
  const artwork = image.closest(".plant-art");
  image.remove();
  artwork.classList.remove("has-photo");
  artwork.insertAdjacentHTML("beforeend", leafDrawing());
}, true);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderFilters();
renderPlants();
loadBotanicalData();
loadGallery();
