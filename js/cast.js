// 人物的長相：頭髮、頭帶的顏色（w 女、nb 沒有鬍子、long 長髮、eg 祭司的帽子、crown 王、mantle 披著的外袍、stripe 外袍邊上的線、helm 羅馬兵的盔纓、blind 看不見）
import { GARB, WHO } from './art.js';
Object.assign(GARB, {
  purple: ['#3a1a4c', '#5c2c78', '#8848a4', '#b880cc'], armour: ['#4c3420', '#805a30', '#b88c4c', '#ecca88'],
  iron: ['#2c323c', '#4c5664', '#7c8898', '#b4c0cc'], crimson: ['#541a20', '#8c2c30', '#bc4c44', '#e08870'],
  azure: ['#14305c', '#24508c', '#3c80bc', '#84bce4'], sack: ['#2c2620', '#4a4036', '#6c6050', '#8e8270'],
  camelhair: ['#3c2a1c', '#5c4430', '#86664a', '#b0906c'], scarlet: ['#6c1014', '#a81c20', '#dc3c30', '#ff8060'],
  snow: ['#a8b4cc', '#d4dcec', '#f0f4fa', '#ffffff'], robe: ['#9a8c78', '#cfc2a8', '#f0e8d4', '#fffdf4'],
});
const shawl = { mantle: 'linen', stripe: '#2c5088' }; // 有藍線的外袍
Object.assign(WHO, {
  // 耶穌和一家人
  jesus: { hair: 'brown', long: 1, mantle: 'azure' }, jesusrisen: { hair: 'brown', long: 1, mantle: 'robe' }, jesusboy: { hair: 'brown', nb: 1 }, jesusscarlet: { hair: 'brown', long: 1, mantle: 'scarlet' }, jesusbound: { hair: 'brown', long: 1 },
  josephc: { hair: 'dark', band: '#c89858' }, mary: { w: 1, hair: 'veil', band: '#8cb8e8', mantle: 'azure' }, angel: { hair: 'auburn', nb: 1, long: 1, band: '#fff0a8' },
  magus: { hair: 'white', crown: '#c8a0e0', mantle: 'purple' }, magusb: { hair: 'black', crown: '#58c0a0', mantle: 'teal' }, magusc: { hair: 'red', crown: '#f0a050', mantle: 'crimson' },
  john: { hair: 'black', long: 1, band: '#8c6c44' },
  // 十二個門徒
  peter: { hair: 'grey', band: '#d8a04c', mantle: 'ochre' }, andrew: { hair: 'auburn', band: '#7cb0c8' }, james: { hair: 'black', band: '#c86a48' }, johnapostle: { hair: 'brown', nb: 1, band: '#8cc48c' },
  philip: { hair: 'dark', nb: 1, band: '#e0c060' }, bartholomew: { hair: 'brown', band: '#b890c8' }, thomas: { hair: 'black', nb: 1, band: '#7898c0' }, matthew: { hair: 'dark', band: '#e8d080' },
  jamesyounger: { hair: 'auburn', nb: 1, band: '#a8b070' }, thaddaeus: { hair: 'brown', band: '#c87c70' }, simonzealot: { hair: 'black', band: '#a83c34' }, judas: { hair: 'red', band: '#787058' }, matthewtax: { hair: 'dark', band: '#e8d080', mantle: 'plum' },
  // 掌權的、教訓人的
  herod: { hair: 'grey', crown: '#e44c3e', mantle: 'purple' }, tetrarch: { hair: 'black', crown: '#c8604a', mantle: 'crimson' }, herodias: { w: 1, hair: 'black', crown: '#c8a0e0' }, dancer: { w: 1, hair: 'black', band: '#ffd24a' }, archelaus: { hair: 'dark', nb: 1, crown: '#a08040' },
  pharisee: { hair: 'grey', band: '#e8e4d8', ...shawl }, phariseeb: { hair: 'black', band: '#d8d4e8', ...shawl }, phariseec: { hair: 'white', band: '#c8d4e8', ...shawl }, scribe: { hair: 'brown', band: '#a0b0d8', mantle: 'sky' }, sadducee: { hair: 'dark', band: '#f0d088', mantle: 'royal' },
  highpriest: { hair: 'white', eg: 1, crown: '#f4f0e0' }, priest: { hair: 'grey', eg: 1, crown: '#f4f0e0' }, elder: { hair: 'grey', band: '#c8b890' }, judge: { hair: 'white', band: '#d8c890' }, ruler: { hair: 'dark', band: '#f0e0b0', mantle: 'linen' },
  pilate: { hair: 'shaved', nb: 1, mantle: 'crimson' }, pilatewife: { w: 1, hair: 'auburn', band: '#f0d890', mantle: 'rose' }, centurion: { hair: 'dark', nb: 1, helm: '#d83c30' }, legionary: { hair: 'brown', nb: 1, helm: '#a83428' }, legionaryb: { hair: 'black', nb: 1, helm: '#a83428' },
  // 遇見耶穌的人
  leper: { hair: 'white', band: '#a09888' }, healed: { hair: 'dark', band: '#a8c8a0' }, paralytic: { hair: 'brown', band: '#a89878' }, blindman: { hair: 'grey', band: '#8c8478', blind: 1 }, blindmanb: { hair: 'dark', band: '#7c8c78', blind: 1 }, seeing: { hair: 'grey', band: '#a8d0e0' }, seeingb: { hair: 'dark', band: '#b8d8a0' },
  possessed: { hair: 'black', long: 1 }, possessedb: { hair: 'grey', long: 1 }, bleeding: { w: 1, hair: 'veil', band: '#8c7088' }, littlegirl: { w: 1, hair: 'dark', band: '#f8c0c0' }, canaanite: { w: 1, hair: 'black', band: '#d87c50' }, canaandaughter: { w: 1, hair: 'black', band: '#f0b070' }, motherinlaw: { w: 1, hair: 'grey', band: '#c8a0a0' },
  richyouth: { hair: 'auburn', nb: 1, band: '#ffd24a', mantle: 'purple' }, zebedee: { hair: 'white', band: '#80a0b8' }, zebedeewife: { w: 1, hair: 'grey', band: '#d0a070' }, simonleper: { hair: 'grey', band: '#a8b890' }, ointment: { w: 1, hair: 'auburn', band: '#d8a8c8' },
  magdalene: { w: 1, hair: 'auburn', band: '#d86878', mantle: 'crimson' }, othermary: { w: 1, hair: 'dark', band: '#90a8c8', mantle: 'moss' }, arimathea: { hair: 'white', band: '#d8c070', mantle: 'teal' }, cyrene: { hair: 'black', band: '#e0a050' }, barabbas: { hair: 'black', long: 1, band: '#683430' }, falsewitness: { hair: 'brown', band: '#807868' }, servantgirl: { w: 1, hair: 'brown', band: '#c0b8a0' },
  // 比喻裡的人
  sower: { hair: 'brown', band: '#e0c070' }, master: { hair: 'grey', band: '#ffd24a', mantle: 'purple' }, son: { hair: 'dark', nb: 1, band: '#f0e0a0' }, steward: { hair: 'dark', band: '#d0d8a0' }, bridegroom: { hair: 'dark', nb: 1, crown: '#ffffff', mantle: 'royal' }, virgin: { w: 1, hair: 'veil', band: '#ffe0a0' }, virginb: { w: 1, hair: 'dark', band: '#ffd0d8' }, merchantman: { hair: 'black', band: '#58c8c0', mantle: 'plum' }, king: { hair: 'white', crown: '#ffcf4a', mantle: 'purple' }, debtor: { hair: 'black', band: '#a89070' }, debtorb: { hair: 'brown', band: '#90a088' }, prisoner: { hair: 'dark', long: 1 }, stranger: { hair: 'brown', band: '#a08860' },
  // 眾人
  man: { hair: 'black', band: '#c8a878' }, father: { hair: 'dark', band: '#d8a058' }, youth: { hair: 'brown', nb: 1, band: '#e8a0a0' }, woman: { w: 1, hair: 'dark', band: '#c8a0e0' }, mother: { w: 1, hair: 'veil', band: '#a0c0a0' }, wife: { w: 1, hair: 'black', band: '#d88a5a' }, crone: { w: 1, hair: 'grey', band: '#a0b8c8' }, maid: { w: 1, hair: 'brown', band: '#f0c0a0' }, reaper: { hair: 'auburn', band: '#e8d090' }, servant: { hair: 'brown', nb: 1, band: '#b0a890' }, soldier: { hair: 'black', band: '#90887c' }, messenger: { hair: 'auburn', nb: 1, band: '#c0c8a0' }, widow: { w: 1, hair: 'grey', band: '#746a80' },
  // 從前的人
  moses: { hair: 'white', long: 1, band: '#d8b868' }, elijah: { hair: 'grey', long: 1, band: '#8c6c44' }, davidking: { hair: 'red', crown: '#ffcf4a' }, solomon: { hair: 'red', crown: '#ffcf4a', mantle: 'purple' }, abraham: { hair: 'white', band: '#e0c088' }, isaiah: { hair: 'white', long: 1, band: '#c0d0b0' }, rachel: { w: 1, hair: 'auburn', band: '#fff0a8' }, exile: { hair: 'dark', band: '#807468' }, queen: { w: 1, hair: 'black', crown: '#ffe08a', mantle: 'purple' }, jonah: { hair: 'dark', band: '#80a8b0' }, zerubbabel: { hair: 'brown', band: '#e0b868' }, noah: { hair: 'white', long: 1, band: '#b8c890' },
});
