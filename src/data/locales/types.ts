export interface LocalizedBookEntry {
  meaningUp: string;
  meaningRev: string;
  exposition: string;
}

export interface LocalizedBookT {
  title: string;
  sephirah: string;
}

export interface LocalizedMarseilleMajor {
  septenary: string;
  up: string;
  rev: string;
  exp: string;
}

export interface LocalizedPipDegree {
  up: string;
  rev: string;
}

export interface LocalizedSolaTrump {
  up: string;
  rev: string;
  exp: string;
}

export interface LocaleLiteratureBundle {
  /** Faithful translation of all 78 cards from A. E. Waite (1910) */
  waite1910: Record<string, LocalizedBookEntry>;
  /** Faithful translation of all 78 Golden Dawn Book T (1888) titles & Kabbalah paths */
  bookT: Record<string, LocalizedBookT>;
  /** Faithful translation of Papus (1889) Marseille (omitted for 'fr' since French is original) */
  marseille?: {
    subLabelMajor: string;
    subLabelMinor: string;
    majors: Record<string, LocalizedMarseilleMajor>;
    suits: Record<'wands' | 'cups' | 'swords' | 'pentacles', string>;
    pips: Record<number, LocalizedPipDegree>;
    minorExpPrefix: string;
    minorExpMid: string;
    minorExpSuffix: string;
  };
  /** Faithful translation of Sola Busca 1491 Brera / 1907 British Museum Catalogue */
  solaBusca: {
    minorSubLabel: string;
    trumps: Record<string, LocalizedSolaTrump>;
    lineage: Record<string, string>;
    minorBaseExp: string;
  };
}
