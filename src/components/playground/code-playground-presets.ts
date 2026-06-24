export type PresetName = 'vanilla' | 'react' | 'typescript';

interface Preset {
  sandpackTemplate: 'vanilla' | 'react' | 'vanilla-ts';
  mainFile: string;
  label: string;
  language: string;
}

const presets: Record<PresetName, Preset> = {
  vanilla: {
    sandpackTemplate: 'vanilla',
    mainFile: '/index.js',
    label: 'JavaScript',
    language: 'javascript',
  },
  react: {
    sandpackTemplate: 'react',
    mainFile: '/App.js',
    label: 'React',
    language: 'jsx',
  },
  typescript: {
    sandpackTemplate: 'vanilla-ts',
    mainFile: '/index.ts',
    label: 'TypeScript',
    language: 'typescript',
  },
};

export function getPreset(name: PresetName): Preset {
  return presets[name] ?? presets.vanilla;
}
