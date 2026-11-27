/* Named palettes per tradition. Every colour used by the art and the CSS comes from here. */
const base = {
  primary: '#8a1538', primaryD: '#5e0d26', primaryL: '#a8224d', rose: '#c2185b',
  accent: '#d9a93f', accentL: '#f2d27a', gold: '#d9a93f',
  ink: '#3b1020', paper: '#fffaf1', wall: '#f4e9d4', wallD: '#e2cda3', dot: '#d8c39c',
  wood: '#6b3a1e', woodL: '#8f5631', woodD: '#4a2612',
  roof: '#b5482f', roofD: '#8e3522',
  green: '#1f7a3a', greenD: '#155c2b', leaf: '#4c8c3a', leafD: '#2f6a28',
  flowerA: '#f39c12', flowerB: '#f7c948', flowerC: '#c8102e',
  skin: '#eab17f', skinD: '#d99a63', hair: '#22150f', white: '#fffdf6', cream: '#fbf1d8', saffron: '#f07c12',
  skyDay: ['#8ccbe0', '#f6e2bf', '#f3cfa6'], skyEve: ['#5b3f8c', '#e2607a', '#f9c784'], skyNight: ['#0f0d33', '#1b1846', '#4b2a5e'],
  hillA: '#8d97a6', hillB: '#6f8f6f', stone: '#c9a776', stoneD: '#a9865a',
  house: '#f4e9d4', houseD: '#e6d5b3', ground: '#c9a07a', floor: '#ecd0a8', floorLine: '#dcb68a',
  card: '#f2f7ec', cardEdge: '#d6c38f', cardJaali: '#cfe5c4', cardJaaliD: '#8fbf7f', cardGold: '#c9a23a',
  cardInk: '#2d1f14', cardBack: '#fbf8f2', cardBackDot: '#f1ebe1', cardMaroon: '#9b1c3c',
};

const make = (o = {}) => ({ ...base, ...o });

export const palettes = {
  marathi: make(),
  gujarati: make({
    primary: '#b3122e', primaryD: '#7a0b1e', primaryL: '#d11f3d', rose: '#d6336c', ink: '#3a0d14',
    wall: '#fbeedd', wallD: '#eccfa9', roof: '#8e2f2a', roofD: '#6b1f1c', wood: '#7a4526', woodL: '#a2653b',
    skyDay: ['#a9d8ef', '#fde7c3', '#f8d3a8'], skyEve: ['#4d2f74', '#d9456a', '#f7a24f'], hillA: '#b48f7d', hillB: '#9a8a55',
    house: '#f6dcb4', houseD: '#e2bc8c', floor: '#f0d2b0', floorLine: '#dcb08a', ground: '#c98f6c',
    card: '#fdf3ee', cardJaali: '#f7cfc9', cardJaaliD: '#e0707a', cardMaroon: '#b3122e',
  }),
  rajasthani: make({
    primary: '#a31d4a', primaryD: '#6d0f31', primaryL: '#c22a5f', rose: '#c2185b',
    wall: '#f6c9bb', wallD: '#e59a8b', wood: '#b4604f', woodL: '#cf7a6b', woodD: '#8f4536', roof: '#cf7a6b', roofD: '#b4604f',
    green: '#1b7f5b', skyDay: ['#7fc4d8', '#f9d9b5', '#f7c6a3'], hillA: '#a2647a', hillB: '#b97a8a',
    house: '#e8a596', houseD: '#d68d80', floor: '#f1c6a8', floorLine: '#e2a98a', ground: '#c97767',
    card: '#fcefe9', cardJaali: '#f6c9c0', cardJaaliD: '#cf7a6b', cardMaroon: '#a31d4a',
  }),
  punjabi: make({
    primary: '#c4331a', primaryD: '#8a1f0d', primaryL: '#e4532c', rose: '#d81b78', accent: '#f2b705', accentL: '#ffd95c', gold: '#e2a400',
    ink: '#3a1a08', wall: '#fff0d2', wallD: '#f0cf8d', wood: '#8a4b1f', woodL: '#b26a32', woodD: '#5e3012', roof: '#c4601f', roofD: '#96430f',
    skyDay: ['#86c9ee', '#d8efff', '#fbe7a8'], skyEve: ['#5a2f7a', '#e2567a', '#f9a825'], hillA: '#8fae5d', hillB: '#d9b81c',
    house: '#e9a56b', houseD: '#cf8048', floor: '#f2d49a', floorLine: '#dfb46a', ground: '#b9913f', flowerA: '#ff8a00', flowerB: '#ffd23f', flowerC: '#d81b78',
    card: '#fff4dc', cardJaali: '#ffd98a', cardJaaliD: '#e4532c', cardMaroon: '#b0261a',
  }),
  sikh: make({
    primary: '#1f3f8f', primaryD: '#122865', primaryL: '#2e55b5', rose: '#c4571a', accent: '#f29a1f', accentL: '#ffcc66', gold: '#d99a22',
    ink: '#10204a', wall: '#fdf6e6', wallD: '#ead9b0', wood: '#c9b27a', woodL: '#e0cc94', woodD: '#9a8350', roof: '#e8e4da', roofD: '#bdb6a5',
    skyDay: ['#79bdea', '#cfe9fb', '#fbe6c3'], skyEve: ['#233a82', '#8a5aa8', '#f7a64a'], skyNight: ['#0b1236', '#132056', '#2d2a66'],
    hillA: '#8ea0b8', hillB: '#6f9468', house: '#fdf8ec', houseD: '#e8dcc0', floor: '#eee4cf', floorLine: '#d7c8a4', ground: '#b9c6cf',
    flowerA: '#ff9514', flowerB: '#ffc43d', flowerC: '#e0431b', card: '#fff8e8', cardJaali: '#ffdca0', cardJaaliD: '#e8892a', cardMaroon: '#1f3f8f',
  }),
  sindhi: make({
    primary: '#9d1b1f', primaryD: '#6b0f12', primaryL: '#be2c30', rose: '#d6336c', accent: '#d9a93f', ink: '#35100c',
    wall: '#f3ead6', wallD: '#dcc999', wood: '#14606a', woodL: '#1f808c', woodD: '#0c424a', roof: '#14606a', roofD: '#0c424a',
    skyDay: ['#86c5d8', '#d9eee8', '#f5d7a3'], skyEve: ['#2e3c6e', '#c04b64', '#f4a35b'], hillA: '#7d97a8', hillB: '#5f8f84',
    house: '#f2dfb7', houseD: '#dcc28a', floor: '#e8d3ac', floorLine: '#cfb17d', ground: '#c39a6a', card: '#f7f3e4', cardJaali: '#bfe0da', cardJaaliD: '#3f9b94', cardMaroon: '#9d1b1f',
  }),
  bihari: make({
    primary: '#b71c1c', primaryD: '#7f0f0f', primaryL: '#d32f2f', rose: '#c2185b', accent: '#e0a526', ink: '#25100a',
    wall: '#f7e6c4', wallD: '#e0c48c', wood: '#7a4a22', woodL: '#a26a34', woodD: '#4a2a10', roof: '#8f4a22', roofD: '#6a3414',
    skyDay: ['#9ccfe6', '#f7e6b9', '#efc38d'], hillA: '#9aa57c', hillB: '#7d9a52', house: '#e7c186', houseD: '#c99a58', floor: '#e8cd9c', floorLine: '#c9a566', ground: '#a98250',
    card: '#fbf0d6', cardJaali: '#f2d38e', cardJaaliD: '#b71c1c', cardGold: '#2b1a10', cardMaroon: '#8f1414',
  }),
  bengali: make({
    primary: '#b00d23', primaryD: '#7a0716', primaryL: '#d01a33', rose: '#c2185b', accent: '#d4a537', ink: '#35080f',
    wall: '#f7efe2', wallD: '#e3cfae', wood: '#a24b2d', woodL: '#c46a45', woodD: '#762f18', roof: '#a24b2d', roofD: '#762f18',
    skyDay: ['#a8d4e6', '#f7e8d2', '#f2cfae'], skyEve: ['#43285e', '#c63f5e', '#f09a55'], hillA: '#a08a96', hillB: '#6f8a6b',
    house: '#e8c39a', houseD: '#cf9f72', floor: '#ead4bc', floorLine: '#d2ae8c', ground: '#b98a72',
    stone: '#c2663f', stoneD: '#96462a', card: '#fff9f2', cardJaali: '#f9d4cd', cardJaaliD: '#c8102e', cardMaroon: '#b00d23',
  }),
  tamil: make({
    primary: '#8e1230', primaryD: '#5c0a1f', primaryL: '#b01b40', rose: '#c2185b', accent: '#e9b422', accentL: '#ffd75a', gold: '#d99c14',
    wall: '#fbeec2', wallD: '#ecd27c', wood: '#8e1230', woodL: '#b01b40', woodD: '#5c0a1f', roof: '#2f8f6b', roofD: '#1d6b4d',
    skyDay: ['#7fc8ea', '#dff2f0', '#fde3a4'], skyEve: ['#4a2f6e', '#d9506a', '#f9ab3d'], hillA: '#92a9a8', hillB: '#6f9c5c',
    house: '#f6e0a8', houseD: '#dfbd6c', floor: '#d9b27c', floorLine: '#c0955c', ground: '#a9774a',
    card: '#fdf6df', cardJaali: '#cfe8b8', cardJaaliD: '#3f8f4a', cardMaroon: '#8e1230',
  }),
  telugu: make({
    primary: '#a4132f', primaryD: '#6e0a1d', primaryL: '#c81e40', rose: '#d6336c', accent: '#f4b40a', accentL: '#ffd84a', gold: '#d89a00',
    wall: '#fff3c4', wallD: '#f1d676', wood: '#2f6a2f', woodL: '#438c43', woodD: '#1e4a1e', roof: '#b5482f', roofD: '#8e3522',
    skyDay: ['#88caef', '#e5f4d8', '#ffe39b'], hillA: '#8aa6a0', hillB: '#649a48', house: '#fbe3a0', houseD: '#e6bf66', floor: '#e3c88a', floorLine: '#c7a560', ground: '#a98545',
    card: '#fff8d8', cardJaali: '#ffe08a', cardJaaliD: '#c8102e', cardMaroon: '#a4132f',
  }),
  kannada: make({
    primary: '#5b1a5e', primaryD: '#3a0f3d', primaryL: '#792782', rose: '#b03a8c', accent: '#e0ab24', accentL: '#f7d266', gold: '#cf9a12',
    ink: '#2a0b2c', wall: '#eef3dc', wallD: '#cfdca8', wood: '#14633f', woodL: '#1f8256', woodD: '#0d4329', roof: '#5b1a5e', roofD: '#3a0f3d',
    skyDay: ['#8cc6e8', '#e2effa', '#f3e2bf'], skyEve: ['#2f2466', '#8d3f86', '#f0955a'], hillA: '#9a93ab', hillB: '#5f8f66',
    house: '#f3e6c4', houseD: '#d9c28e', floor: '#e2d3ac', floorLine: '#c6b17f', ground: '#9b9a6a',
    card: '#f4f8e8', cardJaali: '#cde6c2', cardJaaliD: '#2f8b57', cardMaroon: '#5b1a5e',
  }),
  malayali: make({
    primary: '#7a2e0e', primaryD: '#511d07', primaryL: '#9c3f17', rose: '#a8502a', accent: '#c9a227', accentL: '#ecd06a', gold: '#bf9416',
    ink: '#2f1708', wall: '#fbf5e2', wallD: '#e9dbb2', wood: '#6a3b17', woodL: '#8c5222', woodD: '#43230b', roof: '#8a3f1f', roofD: '#672b12',
    skyDay: ['#8fd0e8', '#d9f1e6', '#f6e5b8'], skyEve: ['#2c3d70', '#b65a6a', '#f0a24e'], skyNight: ['#081733', '#0f2548', '#26395c'],
    hillA: '#7fa7a2', hillB: '#3f8458', house: '#faf0d2', houseD: '#e0cc98', floor: '#e2cf9e', floorLine: '#c3ab72', ground: '#5fa6b0',
    card: '#fdf8e7', cardJaali: '#f4e3a2', cardJaaliD: '#c9a227', cardMaroon: '#7a2e0e',
  }),
};

export function cssVars(p) {
  return {
    '--primary': p.primary, '--primary-d': p.primaryD, '--primary-l': p.primaryL, '--rose': p.rose,
    '--accent': p.accent, '--accent-l': p.accentL, '--ink': p.ink, '--paper': p.paper, '--wall': p.wall, '--wall-d': p.wallD,
    '--dot': p.dot, '--wood': p.wood, '--wood-l': p.woodL, '--floor': p.floor, '--floor-d': p.floorLine,
    '--sky-day': `linear-gradient(${p.skyDay[0]} 0%, ${p.skyDay[1]} 58%, ${p.skyDay[2]} 100%)`,
    '--sky-eve': `linear-gradient(${p.skyEve[0]} 0%, ${p.skyEve[1]} 45%, ${p.skyEve[2]} 100%)`,
    '--sky-night': `linear-gradient(${p.skyNight[0]} 0%, ${p.skyNight[1]} 52%, ${p.skyNight[2]} 100%)`,
    '--card-maroon': p.cardMaroon, '--card-back': p.cardBack,
  };
}
