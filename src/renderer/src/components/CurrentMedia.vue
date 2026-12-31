<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import type { MusicMetadataSnapshot } from '../../../shared/types';

defineProps<{ media?: MusicMetadataSnapshot }>();
const { t } = useI18n();
</script>

<template>
    <section class="current-media" :aria-label="t('monitor.nowPlaying')">
      <img v-if="media?.artwork" :src="media.artwork" alt="" width="54" height="54">
      <div>
        <strong>{{ media?.playback?.title || t('monitor.waiting') }}</strong>
        <p v-if="media?.playback?.artist">{{ media.playback.artist }}</p>
        <p v-if="media?.playback?.album.trim()">{{ media.playback.album }}</p>
      </div>
    </section>
    <p v-if="media?.error" :class="{ error: media.error !== 'monitor.unavailable' }" role="status">{{ t(media.error) }}</p>
</template>
