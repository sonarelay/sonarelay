import { onMounted, onUnmounted, shallowRef } from 'vue';
import type { MusicMetadataSnapshot } from '../../../shared/types';
import { ipc } from './ipc';

export function useCurrentMedia() {
  const media = shallowRef<MusicMetadataSnapshot>();
  let unsubscribe: (() => void) | undefined;
  let disposed = false;

  onMounted(() => {
    unsubscribe = ipc.onMetadata(snapshot => { media.value = snapshot; });
    void ipc.getMetadata().then(snapshot => {
      if (!disposed && (!media.value || snapshot.updatedAt >= media.value.updatedAt)) media.value = snapshot;
    }).catch(() => {});
  });
  onUnmounted(() => {
    disposed = true;
    unsubscribe?.();
  });
  return media;
}
