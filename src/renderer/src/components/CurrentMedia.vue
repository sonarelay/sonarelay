<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { MusicMetadataSnapshot } from '../../../shared/types';

const props = defineProps<{ media?: MusicMetadataSnapshot }>();
const { t } = useI18n();
const trackDuration = computed(() => {
  const duration = props.media?.playback?.duration;
  if (duration == null || !Number.isFinite(duration) || duration <= 0) return '';
  const seconds = Math.floor(duration);
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, '0');
  if (minutes < 60) return `${minutes}:${remainder}`;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}:${remainder}`;
});
</script>

<template>
    <section class="current-media" :aria-label="t('monitor.nowPlaying')">
      <img v-if="media?.artwork" :src="media.artwork" alt="" width="54" height="54">
      <div>
        <strong>{{ media?.playback?.title || t('monitor.waiting') }}</strong>
        <p v-if="media?.playback?.artist">{{ media.playback.artist }}</p>
        <p v-if="media?.playback?.album.trim()">{{ media.playback.album }}</p>
        <p v-if="trackDuration">{{ t('monitor.duration', { duration: trackDuration }) }}</p>
        <p v-if="media?.playback?.playbackType">{{ t('monitor.playbackType', { type: media.playback.playbackType }) }}</p>
      </div>
    </section>
    <p v-if="media?.error" class="error" role="status">{{ t(media.error) }}</p>
</template>
