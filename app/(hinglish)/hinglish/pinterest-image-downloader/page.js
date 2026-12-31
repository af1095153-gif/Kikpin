import { Batch1DownloaderView } from '../../../../src/components/Batch1PageView';
import { BATCH1_SUB_DOWNLOADERS } from '../../../../src/data/batch1SubDownloaders';
import { buildBatch1Metadata } from '../../../../src/lib/batch1Meta';

const page = BATCH1_SUB_DOWNLOADERS['/hinglish/pinterest-image-downloader'];

export const metadata = buildBatch1Metadata(page, page.hreflangs);

export default function HinglishImageDownloaderPage() {
  return <Batch1DownloaderView page={page} />;
}
