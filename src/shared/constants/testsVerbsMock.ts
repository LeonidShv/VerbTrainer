export const verbsMock = [
  {
    infinitive: 'abbiegen',
    perfect: 'ist abgebogen',
    translation: {
      ru: 'поворачивать',
      uk: 'повертати',
      en: 'to turn',
    },
    wrongTranslations: {
      ru: ['бежать', 'идти', 'стоять'],
      uk: ['бігти', 'йти', 'стояти'],
      en: ['to run', 'to go', 'to stand'],
    },
    wrongPerfect: ['ist abbiegt', 'hat abbiegen', 'ist abbiegen', 'hat abgebogen'],
  },
  {
    infinitive: 'abfahren',
    perfect: 'ist abgefahren',
    translation: {
      ru: 'отправляться (на машине)',
      uk: 'вирушати (на машині)',
      en: 'to depart (by car)',
    },
    wrongTranslations: {
      ru: ['приезжать', 'останавливаться', 'пересаживаться'],
      uk: ['приїжджати', 'зупинятися', 'пересідати'],
      en: ['to arrive', 'to stop', 'to change trains'],
    },
    wrongPerfect: ['ist abfahren', 'hat abfahren', 'ist abgefahrt', 'hat abgefahrt'],
  },
  {
    infinitive: 'abgeben',
    perfect: 'hat abgegeben',
    translation: {
      ru: 'сдавать',
      uk: 'здавати',
      en: 'to hand in',
    },
    wrongTranslations: {
      ru: ['получать', 'сохранять', 'искать'],
      uk: ['отримувати', 'зберігати', 'шукати'],
      en: ['to receive', 'to keep', 'to search'],
    },
    wrongPerfect: ['ist abgegeben', 'hat abgeben', 'ist abgeben', 'hat abgegebt'],
  },
  {
    infinitive: 'anerkennen',
    perfect: 'hat anerkannt',
    translation: {
      ru: 'признавать',
      uk: 'визнавати',
      en: 'to acknowledge',
    },
    wrongTranslations: {
      ru: ['отрицать', 'скрывать', 'объяснять'],
      uk: ['заперечувати', 'приховувати', 'пояснювати'],
      en: ['to deny', 'to hide', 'to explain'],
    },
    wrongPerfect: ['ist anerkannt', 'hat anerkennen', 'ist anerkennen', 'hat anergekannt'],
  },
  {
    infinitive: 'anfangen',
    perfect: 'hat angefangen',
    translation: {
      ru: 'начинать',
      uk: 'починати',
      en: 'to begin',
    },
    wrongTranslations: {
      ru: ['заканчивать', 'продолжать', 'откладывать'],
      uk: ['закінчувати', 'продовжувати', 'відкладати'],
      en: ['to finish', 'to continue', 'to postpone'],
    },
    wrongPerfect: ['ist angefangen', 'hat anfangen', 'ist anfangen', 'hat angefangt'],
  },
  {
    infinitive: 'anhalten',
    perfect: 'hat angehalten',
    translation: {
      ru: 'останавливать',
      uk: 'зупиняти',
      en: 'to stop',
    },
    wrongTranslations: {
      ru: ['ускорять', 'парковать', 'ремонтировать'],
      uk: ['прискорювати', 'паркувати', 'ремонтувати'],
      en: ['to speed up', 'to park', 'to repair'],
    },
    wrongPerfect: ['hat anhalten', 'ist anhalten', 'hat angehaltet', 'hat geanhalten'],
  },
  {
    infinitive: 'ankommen',
    perfect: 'ist angekommen',
    translation: {
      ru: 'приезжать',
      uk: 'приїжджати',
      en: 'to arrive',
    },
    wrongTranslations: {
      ru: ['уезжать', 'ждать', 'теряться'],
      uk: ['від’їжджати', 'чекати', 'губитися'],
      en: ['to depart', 'to wait', 'to get lost'],
    },
    wrongPerfect: ['hat angekommen', 'ist ankommen', 'hat ankommen', 'ist angekommt'],
  },
  {
    infinitive: 'abnehmen',
    perfect: 'hat abgenommen',
    translation: {
      ru: 'снимать',
      uk: 'знімати',
      en: 'to take off',
    },
    wrongTranslations: {
      ru: ['прикреплять', 'хранить', 'ломать'],
      uk: ['прикріплювати', 'зберігати', 'ламати'],
      en: ['to attach', 'to keep', 'to break'],
    },
    wrongPerfect: ['ist abgenommen', 'hat abnehmen', 'ist abnehmen', 'hat abgenimmt'],
  },
  {
    infinitive: 'anrufen',
    perfect: 'hat angerufen',
    translation: {
      ru: 'звонить',
      uk: 'телефонувати',
      en: 'to call',
    },
    wrongTranslations: {
      ru: ['писать', 'слушать', 'молчать'],
      uk: ['писати', 'слухати', 'мовчати'],
      en: ['to write', 'to listen', 'to stay silent'],
    },
    wrongPerfect: ['ist angerufen', 'hat anrufen', 'ist anrufen', 'hat angeruft'],
  },
  {
    infinitive: 'anziehen',
    perfect: 'hat angezogen',
    translation: {
      ru: 'надевать',
      uk: 'надягати',
      en: 'to put on',
    },
    wrongTranslations: {
      ru: ['снимать одежду', 'стирать одежду', 'покупать одежду'],
      uk: ['знімати одяг', 'прати одяг', 'купувати одяг'],
      en: ['to take off clothes', 'to wash clothes', 'to buy clothes'],
    },
    wrongPerfect: ['ist angezogen', 'hat anziehen', 'ist anziehen', 'hat angezieht'],
  },
]

// Edge case mocks
export const verbsEdgeCaseMock = {
  missingLanguageKey: {
    infinitive: 'abweichen',
    translation: {
      ru: 'отклоняться',
      en: 'to deviate',
      // uk is missing
    },
    wrongTranslations: {
      ru: ['приближаться', 'удаляться'],
      en: ['to approach', 'to move away'],
      // uk is missing
    },
  },

  emptyWrongTranslations: {
    infinitive: 'abfeuern',
    translation: {
      ru: 'увольнять',
      uk: 'звільняти',
      en: 'to fire',
    },
    wrongTranslations: {
      ru: [],
      uk: [],
      en: [],
    },
  },

  insufficientWrongTranslations: {
    infinitive: 'abfinden',
    translation: {
      ru: 'мириться',
      uk: 'миритися',
      en: 'to come to terms',
    },
    wrongTranslations: {
      ru: ['спорить'],
      uk: ['сперечатися'],
      en: ['to argue'],
    },
  },

  emptyStringTranslation: {
    infinitive: 'abflauen',
    translation: {
      ru: '',
      uk: 'слабнути',
      en: 'to ease off',
    },
    wrongTranslations: {
      ru: ['усиливаться', 'продолжаться'],
      uk: ['посилюватися', 'продовжуватися'],
      en: ['to intensify', 'to continue'],
    },
  },

  emptyStringWrongTranslations: {
    infinitive: 'abflauen2',
    translation: {
      ru: 'слабеть',
      uk: 'слабнути',
      en: 'to weaken',
    },
    wrongTranslations: {
      ru: ['', 'усиливаться'],
      uk: ['', 'посилюватися'],
      en: ['', 'to intensify'],
    },
  },
}
