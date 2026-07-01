import { defineConfig } from 'vitepress'

const mainBlog = 'https://blog.zkkysqs.top/'
const aiLab = 'https://ai.zkkysqs.top/'

export default defineConfig({
  title: '3D Lab',
  description: 'WebGL & Three.js 学习笔记与 Demo',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '3D Lab',

    nav: [
      { text: '首页', link: '/' },
      { text: 'Three.js', link: '/threejs/' },
      { text: 'WebGL', link: '/webgl/' },
      {
        text: 'Demo',
        items: [
          { text: 'WebGL Demos（本地 5173）', link: 'https://github.com/Keekuun/3d-lab/tree/main/apps/webgl-demos' },
          { text: 'Three.js Demos（本地 5174）', link: 'https://github.com/Keekuun/3d-lab/tree/main/apps/threejs-demos' },
          { text: '主博客', link: mainBlog },
          { text: 'AI Lab', link: aiLab },
        ],
      },
    ],

    sidebar: {
      '/': [
        {
          text: '总览',
          items: [
            { text: '3D Lab 首页', link: '/' },
            { text: 'Three.js 系列', link: '/threejs/' },
            { text: 'WebGL 系列', link: '/webgl/' },
          ],
        },
      ],

      '/threejs/': [
        { text: 'Three.js 总览', link: '/threejs/' },
        { text: '01 从大屏到 3D', link: '/threejs/01-from-dashboard-to-3d' },
        { text: '02 第一个场景', link: '/threejs/02-first-scene' },
        { text: '03 场景图与坐标', link: '/threejs/03-scene-graph-and-coordinates' },
        { text: '04 相机', link: '/threejs/04-camera' },
        { text: '05 几何与材质', link: '/threejs/05-geometry-and-material' },
        { text: '06 光与阴影', link: '/threejs/06-lights-and-shadows' },
        { text: '07 加载 glTF', link: '/threejs/07-load-gltf' },
        { text: '08 交互', link: '/threejs/08-interaction' },
        { text: '09 性能与释放', link: '/threejs/09-performance-and-dispose' },
        { text: '10 进项目', link: '/threejs/10-project-integration' },
        {
          text: '进阶 11–19',
          collapsed: true,
          items: [
            { text: '进阶总览', link: '/threejs/advanced/' },
            { text: '11 HDRI', link: '/threejs/advanced/11-hdri-and-environment' },
            { text: '12 后处理', link: '/threejs/advanced/12-post-processing' },
            { text: '13 动画与相机', link: '/threejs/advanced/13-animation-and-camera' },
            { text: '14 大场景加载', link: '/threejs/advanced/14-large-scene-loading' },
            { text: '15 HTML 标注', link: '/threejs/advanced/15-html-labels' },
            { text: '16 自定义 Shader', link: '/threejs/advanced/16-custom-shader' },
            { text: '17 GIS 坐标', link: '/threejs/advanced/17-gis-coordinates' },
            { text: '18 R3F / Tres', link: '/threejs/advanced/18-r3f-tres' },
            { text: '19 WebGPU', link: '/threejs/advanced/19-webgpu' },
          ],
        },
        {
          text: '工程实践',
          collapsed: true,
          items: [
            { text: '工程总览', link: '/threejs/engineering/' },
            { text: '01 为何不只裸 Three', link: '/threejs/engineering/01-why-not-raw-threejs' },
            { text: '02 技术选型', link: '/threejs/engineering/02-tech-selection' },
            { text: '03 项目结构', link: '/threejs/engineering/03-project-structure' },
            { text: '04 资源管线', link: '/threejs/engineering/04-asset-pipeline' },
            { text: '05 数据与状态', link: '/threejs/engineering/05-data-and-state' },
            { text: '06 质量与交付', link: '/threejs/engineering/06-quality-and-delivery' },
            { text: '07 开源参考', link: '/threejs/engineering/07-open-source-reference' },
          ],
        },
        {
          text: '动手实践',
          collapsed: true,
          items: [
            { text: '实践总览', link: '/threejs/practices/' },
            { text: '01 微实验', link: '/threejs/practices/01-micro-labs-by-chapter' },
            { text: '02 作品集', link: '/threejs/practices/02-portfolio-projects' },
            { text: '03 项目评估', link: '/threejs/practices/03-project-evaluation' },
          ],
        },
      ],

      '/webgl/': [
        { text: 'WebGL 总览', link: '/webgl/' },
        { text: '01 基础概念', link: '/webgl/01' },
        { text: '02 工作原理', link: '/webgl/02' },
        { text: '03 顶点着色器', link: '/webgl/03' },
        { text: '04 片段着色器', link: '/webgl/04' },
        { text: '05 GLSL', link: '/webgl/05' },
        { text: '06 Canvas 对比', link: '/webgl/06' },
        { text: '07 API 速查', link: '/webgl/07' },
        { text: '08 Canvas 交互', link: '/webgl/08' },
        { text: '09 矩阵与 3D', link: '/webgl/09-matrices-and-3d' },
        { text: '10 索引缓冲', link: '/webgl/10-index-buffer' },
        { text: '11 深度与剔除', link: '/webgl/11-depth-and-culling' },
        { text: '12 纹理', link: '/webgl/12-textures' },
        { text: '13 光照', link: '/webgl/13-lighting' },
        { text: '14 多物体', link: '/webgl/14-multiple-objects' },
        { text: '15 FBO', link: '/webgl/15-framebuffer' },
        { text: '16 调试', link: '/webgl/16-debugging' },
        {
          text: 'WebGL2',
          collapsed: true,
          items: [
            { text: 'WebGL2 总览', link: '/webgl/webgl2/' },
            { text: '01 GLSL 300 es', link: '/webgl/webgl2/01-glsl-300-es' },
            { text: '02 VAO 与 UBO', link: '/webgl/webgl2/02-vao-and-ubo' },
            { text: '03 实例化', link: '/webgl/webgl2/03-instancing' },
            { text: '04 3D 纹理与 MRT', link: '/webgl/webgl2/04-3d-textures-and-mrt' },
          ],
        },
        {
          text: 'WebGPU',
          collapsed: true,
          items: [
            { text: 'WebGPU 总览', link: '/webgl/webgpu/' },
            { text: '01 第一个三角形', link: '/webgl/webgpu/01-first-triangle' },
            { text: '02 Compute 粒子', link: '/webgl/webgpu/02-compute-particles' },
          ],
        },
        {
          text: '进阶',
          collapsed: true,
          items: [
            { text: '进阶总览', link: '/webgl/advanced/' },
            { text: '01 拾取', link: '/webgl/advanced/01-picking' },
            { text: '02 粒子', link: '/webgl/advanced/02-particles' },
            { text: '03 热力 Shader', link: '/webgl/advanced/03-heatmap-shader' },
            { text: '04 阴影贴图', link: '/webgl/advanced/04-shadow-mapping' },
            { text: '05 后处理链', link: '/webgl/advanced/05-post-processing' },
            { text: '06 Cubemap', link: '/webgl/advanced/06-cubemap-skybox' },
            { text: '07 法线贴图', link: '/webgl/advanced/07-normal-mapping' },
            { text: '08 Bloom', link: '/webgl/advanced/08-bloom' },
          ],
        },
        {
          text: '实践实验室',
          collapsed: true,
          items: [
            { text: '实践总览', link: '/webgl/practices/' },
            { text: '02 轨道相机', link: '/webgl/practices/02-orbit-camera' },
            { text: '03 WebGL↔Three 对照', link: '/webgl/practices/03-webgl-threejs-crosswalk' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Keekuun/3d-lab' },
    ],

    footer: {
      message: 'MIT License',
      copyright: '前端Jeek · 3d.zkkysqs.top',
    },

    search: { provider: 'local' },
  },

  markdown: {
    mermaid: true,
    lineNumbers: true,
  },

  ignoreDeadLinks: [/^http:\/\/localhost/],
})
