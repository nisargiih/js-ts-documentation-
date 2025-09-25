export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

export interface CodeBlockContent {
  language: string;
  code: string;
}

export interface Section {
  subtitle: string;
  content: (string | string[] | CodeBlockContent)[];
  // FIX: Add optional 'icon' property to allow sections to have an associated icon.
  icon?: JSX.Element;
}

export interface Page {
  id: string;
  title: string;
  icon: JSX.Element;
  sections: Section[];
}
