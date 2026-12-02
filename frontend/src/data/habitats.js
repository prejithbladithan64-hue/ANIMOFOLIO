export const HABITATS = [
  {
    id: 'tropical-rainforest',
    name: { en: 'Tropical Wet Evergreen Forests', ta: 'வெப்பமண்டல பசுமைமாறா மழைக்காடுகள்' },
    region: { en: 'Western Ghats & Northeast India', ta: 'மேற்குத் தொடர்ச்சி மலை மற்றும் வடகிழக்கு இந்தியா' },
    biomeColor: '#1f7a53',
    climate: { en: 'Annual rainfall > 2,000 mm; dense multi-tier canopy', ta: 'ஆண்டு மழைப்பொழிவு > 2,000 மி.மீ; அடர்ந்த அடுக்கு மரக்கூரை' },
    description: {
      en: 'High-endemism biodiversity hotspots including Silent Valley, Agasthyamalai, and Namdapha, supporting arboreal primates, hornbills, and endemic amphibians.',
      ta: 'அமைதிப் பள்ளத்தாக்கு, அகத்தியமலை மற்றும் நம்தாபா ஆகியவை அடங்கிய பல்லுயிர் செழிப்புப் பகுதிகள்; மரவாழ் குரங்குகள், இருவாச்சிப் பறவைகள் மற்றும் இருவாழ்விகளின் வாழ்விடம்.'
    },
    keySpeciesIds: ['lion-tailed-macaque', 'great-hornbill', 'king-cobra', 'purple-frog']
  },
  {
    id: 'deciduous-forest',
    name: { en: 'Tropical Deciduous & Dry Forests', ta: 'இலையுதிர் மற்றும் வறண்ட காடுகள்' },
    region: { en: 'Central India, Terai & Gir', ta: 'மத்திய இந்தியா, தெராய் மற்றும் கிர்' },
    biomeColor: '#8f722c',
    climate: { en: 'Seasonal monsoon with distinct dry leaf-shedding period', ta: 'பருவமழை மற்றும் வறண்ட இலையுதிர் காலம் கொண்டது' },
    description: {
      en: 'Teak and sal ecosystems across Kanha, Bandhavgarh, Ranthambore, and Gir National Park—home to apex felids, sloth bears, and large herbivores.',
      ta: 'கன்ஹா, பாந்தவ்கர், ரந்தம்பூர் மற்றும் கிர் தேசியப் பூங்காக்களில் உள்ள தேக்கு மற்றும் சால் காடுகள்; புலி, சிங்கம், தேன்கரடி ஆகியவற்றின் முக்கிய வாழ்விடம்.'
    },
    keySpeciesIds: ['bengal-tiger', 'asiatic-lion', 'indian-leopard', 'sloth-bear', 'indian-peacock', 'gaur']
  },
  {
    id: 'grasslands-terai',
    name: { en: 'Alluvial Grasslands & Terai', ta: 'வண்டல் புல்வெளிகள் மற்றும் தெராய்' },
    region: { en: 'Brahmaputra Valley & Gangetic Plains', ta: 'பிரம்மபுத்திரா பள்ளத்தாக்கு மற்றும் கங்கைச் சமவெளி' },
    biomeColor: '#5c8f32',
    climate: { en: 'Floodplain tall elephant grass and seasonal marshes', ta: 'வெள்ளச்சமவெளி உயரமான யானைப் புல் மற்றும் சதுப்புநிலங்கள்' },
    description: {
      en: 'Kaziranga, Manas, and Dudhwa floodplains sustaining one-horned rhinoceroses, Asian elephants, and wild water buffalo.',
      ta: 'காசிரங்கா, மனாஸ் மற்றும் துத்வா வெள்ளச்சமவெளிகள்; ஒற்றைக் கொம்பு காண்டாமிருகம் மற்றும் இந்திய யானைகளின் புகலிடம்.'
    },
    keySpeciesIds: ['one-horned-rhinoceros', 'indian-elephant', 'dhole']
  },
  {
    id: 'himalayan-alpine',
    name: { en: 'Himalayan Montane & Alpine', ta: 'இமயமலை மற்றும் ஆல்பைன் மலைப்பகுதிகள்' },
    region: { en: 'Ladakh, Himachal, Uttarakhand, Sikkim & Arunachal', ta: 'லடாக், இமாச்சல், உத்தரகண்ட், சிக்கிம், அருணாச்சல்' },
    biomeColor: '#4c7b9c',
    climate: { en: 'Cold, high-altitude ridges (2,500–5,500 m) with seasonal snow', ta: 'குளிர்ந்த உயரமான மலைத்தொடர்கள் (2,500–5,500 மீ)' },
    description: {
      en: 'Steep rocky slopes and alpine meadows above the treeline inhabited by snow leopards, Himalayan tahr, and high-altitude raptors.',
      ta: 'மரக்கோட்டிற்கு மேலேயுள்ள செங்குத்தான பாறைச் சரிவுகள்; பனிச்சிறுத்தை போன்ற குளிர்ப்பகுதி விலங்குகளின் வாழ்விடம்.'
    },
    keySpeciesIds: ['snow-leopard', 'nilgiri-tahr']
  },
  {
    id: 'wetlands-rivers',
    name: { en: 'Freshwater Rivers, Lakes & Wetlands', ta: 'நன்னீர் ஆறுகள், ஏரிகள் மற்றும் ஈரநிலங்கள்' },
    region: { en: 'Ganga-Brahmaputra, Chambal, Chilika & Loktak', ta: 'கங்கை-பிரம்மபுத்திரா, சம்பல், சில்கா, லோக்டாக்' },
    biomeColor: '#247ba0',
    climate: { en: 'Dynamic river channels, oxbow lakes, and brackish lagoons', ta: 'மாறுபடும் ஆற்றுப் படுகைகள் மற்றும் கழிமுக ஈரநிலங்கள்' },
    description: {
      en: 'Critical freshwater corridors supporting Gangetic river dolphins, gharials, golden mahseer, and migratory waterfowl.',
      ta: 'கங்கை நதி டால்பின், கரியல் முதலை மற்றும் தங்க மஹ்சீர் மீன்களின் முக்கிய நன்னீர் வாழ்விடங்கள்.'
    },
    keySpeciesIds: ['gangetic-dolphin', 'gharial', 'golden-mahseer', 'indian-python']
  },
  {
    id: 'desert-arid',
    name: { en: 'Thar Desert & Semi-Arid Scrub', ta: 'தார் பாலைவனம் மற்றும் வறண்ட புதர்க்காடுகள்' },
    region: { en: 'Rajasthan, Kutch & Deccan Plateau', ta: 'ராஜஸ்தான், கட்ச் மற்றும் தக்காண பீடபூமி' },
    biomeColor: '#b87635',
    climate: { en: 'Extreme diurnal temperatures, < 300 mm annual rainfall', ta: 'கடும் பகல்-இரவு வெப்ப மாறுபாடு, < 300 மி.மீ மழை' },
    description: {
      en: 'Sand dunes, thorn scrub, and open savanna plains adapted to drought, supporting Indian wolves, great Indian bustards, and desert foxes.',
      ta: 'மணல் குன்றுகள் மற்றும் முட்புதர் சமவெளிகள்; இந்திய ஓநாய் போன்ற வறண்ட நில உயிரினங்களின் வாழ்விடம்.'
    },
    keySpeciesIds: ['indian-wolf']
  },
  {
    id: 'coastal-marine',
    name: { en: 'Coastal Mangroves & Marine Reefs', ta: 'கடற்கரை சதுப்புநிலங்கள் மற்றும் கடல் சூழல்' },
    region: { en: 'Sundarbans, Odisha Coast, Gulf of Mannar, Andaman & Lakshadweep', ta: 'சுந்தரவனக்காடுகள், ஒடிசா கடற்கரை, மன்னார் வளைகுடா, அந்தமான்' },
    biomeColor: '#1a5f7a',
    climate: { en: 'Tidal estuaries, mangrove roots, sandy nesting beaches & coral reefs', ta: 'ஓதக் கழிமுகங்கள், அலையாத்தி மரங்கள் மற்றும் பவளப்பாறைகள்' },
    description: {
      en: 'Estuarine and pelagic waters hosting saltwater crocodiles, mass-nesting olive ridley sea turtles, and diverse coral-reef invertebrates.',
      ta: 'உவர்நீர் முதலைகள், ஆலிவ் ரிட்லி கடல் ஆமைகள் மற்றும் பவளப்பாறை உயிரினங்களின் கடல் வாழ்விடம்.'
    },
    keySpeciesIds: ['saltwater-crocodile', 'olive-ridley-turtle', 'atlas-moth']
  }
];
