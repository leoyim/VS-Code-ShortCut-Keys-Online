<script setup lang="ts">
import type { Lang, ShortcutDef } from './data';

const props = defineProps<{
  title: Record<Lang, string>;
  titleEn: string;
  shortcuts: ShortcutDef[];
  lang: Lang;
}>();

import { computed } from 'vue';

const displayTitle = computed(() => {
  return props.lang === 'en' ? props.title.en : `${props.title[props.lang]} (${props.titleEn})`;
});
</script>

<template>
  <section>
    <h2 class="text-[17px] font-bold text-gray-800 border-b-2 border-gray-200 pb-[2px] mb-3">
      {{ displayTitle }}
    </h2>
    <ul class="flex flex-col gap-1.5">
      <li v-for="(s, idx) in shortcuts" :key="idx" class="flex items-start text-[13px] leading-tight group">
        <span class="w-[145px] shrink-0 font-semibold text-gray-800 break-words pr-2">
          {{ s.keys }}
        </span>
        <span class="text-gray-700 flex-1 group-hover:text-black">
          {{ s.desc[lang] }}
        </span>
      </li>
    </ul>
  </section>
</template>
