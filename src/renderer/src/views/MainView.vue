<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { localizeError } from '../i18n';
const { t } = useI18n();
import { onMounted, onUnmounted } from 'vue';
import CurrentMedia from '../components/CurrentMedia.vue';
import { useCurrentMedia } from '../services/current-media';
import { useDevices } from '../stores/devices';
import DeviceList from '../components/DeviceList.vue';
import DeviceControls from '../components/DeviceControls.vue';
import AppSettings from '../components/AppSettings.vue';
import AppUpdates from '../components/AppUpdates.vue';
const store = useDevices();
const media = useCurrentMedia();
let cleanup: (() => void) | undefined;
let disposed = false;
onMounted(async () => {
  try { const stop = await store.init(); if (disposed) stop(); else cleanup = stop; }
  catch (error) { store.state.error = String(error); }
});
onUnmounted(() => { disposed = true; cleanup?.(); });
</script>
<template>
  <aside class="panel">
    <header><img src="/favicon.svg" width="40" height="40" alt="" aria-hidden="true"><span class="brand">{{ t('app.brand') }}</span><p>{{ t('app.protocols') }}</p></header>
    <CurrentMedia :media="media" />
    <p class="error" v-if="store.state.error" role="alert">{{ localizeError(store.state.error) }}</p>
    <DeviceList />
    <DeviceControls :source-id="media?.playback?.sourceId" :playing="media?.playback?.playing ?? false" />
    <AppSettings />
    <AppUpdates />
  </aside>
</template>
<style scoped>
header > img {
  clip-path: inset(1px round 26%);
}
</style>
