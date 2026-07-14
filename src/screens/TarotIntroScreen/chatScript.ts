export interface ChoiceOption {
  value: string;
  emoji?: string;
  hex?: string;
  labelKey: string;
}

export interface MessageStep {
  id: string;
  type: 'message';
  key: string;
}

export interface NameInputStep {
  id: string;
  type: 'name-input';
  key: string;
}

export interface NumberInputStep {
  id: string;
  type: 'number-input';
  key: string;
}

export interface ChoiceStep {
  id: string;
  type: 'choice';
  field: 'topic' | 'feeling';
  key: string;
  options: ChoiceOption[];
}

export interface ColorChoiceStep {
  id: string;
  type: 'color-choice';
  key: string;
  options: ChoiceOption[];
}

export type ChatStep =
  | MessageStep
  | NameInputStep
  | NumberInputStep
  | ChoiceStep
  | ColorChoiceStep;

export const TOPIC_OPTIONS: ChoiceOption[] = [
  {value: 'love', emoji: '❤️', labelKey: 'TAROT_INTRO.CHAT.TOPIC_LOVE'},
  {value: 'career', emoji: '💼', labelKey: 'TAROT_INTRO.CHAT.TOPIC_CAREER'},
  {value: 'money', emoji: '💰', labelKey: 'TAROT_INTRO.CHAT.TOPIC_MONEY'},
  {value: 'family', emoji: '👨‍👩‍👧', labelKey: 'TAROT_INTRO.CHAT.TOPIC_FAMILY'},
  {value: 'general', emoji: '🌙', labelKey: 'TAROT_INTRO.CHAT.TOPIC_GENERAL'},
];

export const FEELING_OPTIONS: ChoiceOption[] = [
  {value: 'anxiety', emoji: '😟', labelKey: 'TAROT_INTRO.CHAT.FEELING_ANXIETY'},
  {value: 'hope', emoji: '🌟', labelKey: 'TAROT_INTRO.CHAT.FEELING_HOPE'},
  {value: 'curiosity', emoji: '🔮', labelKey: 'TAROT_INTRO.CHAT.FEELING_CURIOSITY'},
  {value: 'fatigue', emoji: '😮‍💨', labelKey: 'TAROT_INTRO.CHAT.FEELING_FATIGUE'},
  {value: 'excitement', emoji: '✨', labelKey: 'TAROT_INTRO.CHAT.FEELING_EXCITEMENT'},
];

export const COLOR_OPTIONS: ChoiceOption[] = [
  {value: 'red', hex: '#B03030', labelKey: 'TAROT_INTRO.CHAT.COLOR_RED'},
  {value: 'gold', hex: '#FFD700', labelKey: 'TAROT_INTRO.CHAT.COLOR_GOLD'},
  {value: 'purple', hex: '#5B2A86', labelKey: 'TAROT_INTRO.CHAT.COLOR_PURPLE'},
  {value: 'blue', hex: '#1A1F4E', labelKey: 'TAROT_INTRO.CHAT.COLOR_BLUE'},
  {value: 'green', hex: '#3B5F41', labelKey: 'TAROT_INTRO.CHAT.COLOR_GREEN'},
  {value: 'white', hex: '#F5F5DC', labelKey: 'TAROT_INTRO.CHAT.COLOR_WHITE'},
];

export const CHAT_SCRIPT: ChatStep[] = [
  {id: 'm1', type: 'message', key: 'TAROT_INTRO.CHAT.M1'},
  {id: 'm2', type: 'message', key: 'TAROT_INTRO.CHAT.M2'},
  {id: 'm3', type: 'message', key: 'TAROT_INTRO.CHAT.M3'},
  {id: 'm4', type: 'message', key: 'TAROT_INTRO.CHAT.M4'},
  {id: 'm5', type: 'message', key: 'TAROT_INTRO.CHAT.M5'},
  {id: 'name', type: 'name-input', key: 'TAROT_INTRO.CHAT.NAME_PROMPT'},
  {id: 'name-ack', type: 'message', key: 'TAROT_INTRO.CHAT.NAME_ACK'},
  {
    id: 'topic',
    type: 'choice',
    field: 'topic',
    key: 'TAROT_INTRO.CHAT.TOPIC_PROMPT',
    options: TOPIC_OPTIONS,
  },
  {id: 'topic-ack', type: 'message', key: 'TAROT_INTRO.CHAT.TOPIC_ACK'},
  {id: 'number', type: 'number-input', key: 'TAROT_INTRO.CHAT.NUMBER_PROMPT'},
  {id: 'number-ack', type: 'message', key: 'TAROT_INTRO.CHAT.NUMBER_ACK'},
  {
    id: 'color',
    type: 'color-choice',
    key: 'TAROT_INTRO.CHAT.COLOR_PROMPT',
    options: COLOR_OPTIONS,
  },
  {id: 'color-ack', type: 'message', key: 'TAROT_INTRO.CHAT.COLOR_ACK'},
  {
    id: 'feeling',
    type: 'choice',
    field: 'feeling',
    key: 'TAROT_INTRO.CHAT.FEELING_PROMPT',
    options: FEELING_OPTIONS,
  },
  {id: 'closing1', type: 'message', key: 'TAROT_INTRO.CHAT.CLOSING_1'},
  {id: 'closing2', type: 'message', key: 'TAROT_INTRO.CHAT.CLOSING_2'},
  {id: 'closing3', type: 'message', key: 'TAROT_INTRO.CHAT.CLOSING_3'},
];

export interface ChatAnswers {
  name: string;
  topic: string;
  number: string;
  color: string;
  feeling: string;
}
