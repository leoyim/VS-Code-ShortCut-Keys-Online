<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { shortcutData, type Lang } from './data';
import { Globe, Check, ChevronDown, Github, ExternalLink } from 'lucide-vue-next';
import { Motion, AnimatePresence } from 'motion-v';
import SectionBlock from './SectionBlock.vue';

const languages: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'ru', label: 'Русский' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
];

const headerTitle: Record<Lang, string> = {
  en: 'Keyboard shortcuts for Windows',
  zh: 'Windows 键盘快捷键',
  ja: 'Windows キーボード ショートカット',
  ko: 'Windows 키보드 단축키',
  ru: 'Сочетания клавиш для Windows',
  fr: 'Raccourcis clavier pour Windows',
  de: 'Tastenkombinationen für Windows'
};

const footerNote: Record<Lang, string> = {
  en: "Other operating systems' keyboard shortcuts and additional unassigned shortcuts available at ",
  zh: "其他操作系统的键盘快捷键和更多未分配的快捷键，请访问 ",
  ja: "その他のオペレーティングシステムのキーボードショートカットや未割り当てのショートカットについては、次を参照してください: ",
  ko: "기타 운영 체제의 키보드 단축키 및 추가 할당되지 않은 단축키는 다음에서 확인할 수 있습니다: ",
  ru: "Сочетания клавиш для других операционных систем и дополнительные неназначенные сочетания клавиш доступны по адресу ",
  fr: "Les raccourcis clavier pour d'autres systèmes d'exploitation et des raccourcis non assignés supplémentaires sont disponibles sur ",
  de: "Tastenkombinationen für andere Betriebssysteme und weitere nicht zugewiesene Tastenkombinationen finden Sie unter "
};

function getBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const browserLang = navigator.language.toLowerCase();

  if (browserLang.includes("zh")) return "zh";
  if (browserLang.includes("ja")) return "ja";
  if (browserLang.includes("ko")) return "ko";
  if (browserLang.includes("ru")) return "ru";
  if (browserLang.includes("fr")) return "fr";
  if (browserLang.includes("de")) return "de";

  return "en";
}

const lang = ref<Lang>('en');
const isOpen = ref(false);
const switcherRef = ref<HTMLDivElement | null>(null);

function handleClickOutside(event: MouseEvent) {
  if (switcherRef.value && !switcherRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
}

function setLang(code: Lang) {
  lang.value = code;
  isOpen.value = false;
}

onMounted(() => {
  lang.value = getBrowserLang();
  document.addEventListener('mousedown', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside);
});
</script>

<template>
  <div class="min-h-screen bg-white">
    <div class="max-w-[1280px] mx-auto p-8 font-sans text-gray-900 selection:bg-blue-100">

      <!-- Header -->
      <header class="flex items-end justify-between mb-8 pb-4">
        <div class="flex items-center gap-4">
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" alt="VS Code logo" class="w-12 h-12" />
          <div>
            <h1 class="text-4xl leading-none tracking-tight">Visual Studio Code</h1>
            <p class="text-xl text-gray-600 font-light mt-2 tracking-wide">
              {{ headerTitle[lang] }} <span class="opacity-70 text-base">({{ headerTitle['en'] }})</span>
            </p>
          </div>
        </div>

        <div class="flex self-center items-center gap-3">
          <a
            href="https://code.visualstudio.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 text-[#007acc] hover:text-[#005a9e] transition-all shadow-sm hover:shadow"
            title="VS Code Official Website"
          >
            <ExternalLink class="w-[18px] h-[18px]" />
          </a>
          <a
            href="https://github.com/leoyim/VS-Code-ShortCut-Keys-Online"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center w-9 h-9 rounded-full bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900 transition-all shadow-sm hover:shadow"
            title="GitHub"
          >
            <Github class="w-[18px] h-[18px]" />
          </a>

          <!-- Language Switcher -->
          <div class="relative" ref="switcherRef">
            <button
              @click="isOpen = !isOpen"
              class="flex items-center gap-2 px-4 py-2 bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 rounded-full transition-all text-sm font-medium text-gray-700 hover:text-gray-900 shadow-sm hover:shadow"
            >
              <Globe class="w-4 h-4 text-[#007acc]" />
              <span>{{ languages.find(l => l.code === lang)?.label }}</span>
              <ChevronDown :class="['w-4 h-4 text-gray-400 transition-transform duration-300', isOpen ? 'rotate-180' : '']" />
            </button>

            <AnimatePresence>
              <Motion
                v-if="isOpen"
                :initial="{ opacity: 0, y: 10, scale: 0.95 }"
                :animate="{ opacity: 1, y: 0, scale: 1 }"
                :exit="{ opacity: 0, y: 10, scale: 0.95 }"
                :transition="{ duration: 0.15, ease: 'easeOut' }"
                class="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-xl shadow-gray-200/50 py-2 z-50 overflow-hidden"
              >
                <button
                  v-for="l in languages"
                  :key="l.code"
                  @click="setLang(l.code)"
                  :class="['w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors',
                    lang === l.code ? 'bg-[#007acc]/5 text-[#007acc] font-medium' : 'text-gray-700 hover:bg-gray-50']"
                >
                  {{ l.label }}
                  <Check v-if="lang === l.code" class="w-4 h-4" />
                </button>
              </Motion>
            </AnimatePresence>
          </div>
        </div>
      </header>

      <!-- 3 Columns Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">

        <!-- Column 1 -->
        <div class="flex flex-col gap-6">
          <div v-for="(section, i) in shortcutData.col1" :key="i">
            <SectionBlock :title="section.title" :title-en="section.title['en']" :shortcuts="section.shortcuts" :lang="lang" />
          </div>
        </div>

        <!-- Column 2 -->
        <div class="flex flex-col gap-6">
          <div v-for="(section, i) in shortcutData.col2" :key="i">
            <SectionBlock :title="section.title" :title-en="section.title['en']" :shortcuts="section.shortcuts" :lang="lang" />
          </div>
        </div>

        <!-- Column 3 -->
        <div class="flex flex-col gap-6">
          <div v-for="(section, i) in shortcutData.col3" :key="i">
            <SectionBlock :title="section.title" :title-en="section.title['en']" :shortcuts="section.shortcuts" :lang="lang" />
          </div>

          <!-- Footer Note -->
          <div class="mt-8 pt-4 border-t border-gray-200 text-[#444] text-[13px] leading-relaxed">
            <p>{{ footerNote[lang] }}</p>
            <a href="https://aka.ms/vscodekeybindings" class="text-[#0066b8] hover:underline break-all">
              aka.ms/vscodekeybindings
            </a>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
