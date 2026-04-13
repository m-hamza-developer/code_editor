const COLORS = ['#F87171','#FB923C','#FBBF24','#34D399','#60A5FA','#A78BFA','#F472B6','#38BDF8']
const ADJECTIVES = ['Swift','Brave','Calm','Bold','Keen','Wise','Bright','Sharp']
const NOUNS = ['Fox','Bear','Wolf','Hawk','Lion','Owl','Tiger','Eagle']

export const randomName = () =>
  `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]}${NOUNS[Math.floor(Math.random() * NOUNS.length)]}`

export const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)]
