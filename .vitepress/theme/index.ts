// https://vitepress.dev/guide/custom-theme
import Layout from './Layout.vue'
import type { Theme } from 'vitepress'
import ProjectsView from './components/ProjectsView.vue'
import MermaidViewer from './components/MermaidViewer.vue'
import FriendsView from './components/FriendsView.vue'
import PostsView from './components/PostsView.vue'
import './styles/vars.css'
import './icons/icons.css'
import './styles/base.css'
import './styles/components/custom-block.css'
import './styles/components/post.css'
import './styles/utilities.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('PostsView', PostsView)
    app.component('ProjectsView', ProjectsView)
    app.component('Mermaid', MermaidViewer)
    app.component('FriendsView', FriendsView)
  }
} satisfies Theme
