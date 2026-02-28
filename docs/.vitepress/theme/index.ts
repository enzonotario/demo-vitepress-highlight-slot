import DefaultTheme from 'vitepress/theme';
import ExampleBlock from './components/ExampleBlock.vue';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    // Register custom components.
    app.component('ExampleBlock', ExampleBlock);
  },
};
