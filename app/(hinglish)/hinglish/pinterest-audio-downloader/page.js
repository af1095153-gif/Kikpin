import { Batch1DownloaderView } from '../../../../src/components/Batch1PageView';
import { AUDIO_HREFLANGS, BATCH1_AUDIO_PAGES } from '../../../../src/data/batch1AudioPages';
import { buildBatch1Metadata } from '../../../../src/lib/batch1Meta';

const page = BATCH1_AUDIO_PAGES['hi-Latn'];

export const metadata = buildBatch1Metadata(page, AUDIO_HREFLANGS);

export default function HinglishAudioDownloaderPage() {
  return <Batch1DownloaderView page={page} />;
}
