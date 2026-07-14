import {MarkdownIt} from 'react-native-markdown-display';

export const markdownParser = MarkdownIt({
  typographer: true,
  linkify: true,
  breaks: true,
}).disable(['blockquote', 'list', 'code']);
