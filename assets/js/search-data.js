// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-yuqian-hu-ph-d-principal-research-scientist",
    title: "Yuqian Hu, Ph.D. — Principal Research Scientist",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "news-our-poster-efficient-passive-tracking-using-commodity-wifi-with-single-shot-training-was-presented-at-acm-mobisys-2025",
          title: 'Our poster Efficient Passive Tracking using Commodity WiFi with Single-Shot Training was presented...',
          description: "Poster on efficient passive WiFi tracking with single-shot training presented at ACM MobiSys 2025.",
          section: "News",},{id: "news-our-paper-csi-bench-a-large-scale-in-the-wild-dataset-for-multi-task-wifi-sensing-was-accepted-to-the-neurips-2025-datasets-and-benchmarks-track",
          title: 'Our paper CSI-Bench: A Large-Scale In-the-Wild Dataset for Multi-task WiFi Sensing was accepted...',
          description: "CSI-Bench was accepted to the NeurIPS 2025 Datasets and Benchmarks Track.",
          section: "News",},{id: "news-two-papers-accepted-to-neurips-2026-ambientfm-a-foundation-model-for-ambient-sensing-and-csi-textbench-a-dataset-and-benchmark-for-language-grounded-sensing-perception",
          title: 'Two papers accepted to NeurIPS 2026: AmbientFM, a foundation model for ambient sensing,...',
          description: "AmbientFM and CSI-TextBench were accepted to NeurIPS 2026.",
          section: "News",},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/yuqian-hu", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=k1G0E9AAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
