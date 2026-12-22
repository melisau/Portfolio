import { useEffect, useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';

export function ResumeLink({ url, label, requestLabel, unavailableLabel }: { url: string; label: string; requestLabel: string; unavailableLabel: string }) {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    setAvailable(false);
    // Only the signature is requested, so opening the page does not download the whole file.
    // Vite may return index.html with status 200 for a missing file: validate the PDF signature too.
    fetch(url, { signal: controller.signal, headers: { Range: 'bytes=0-15' } })
      .then(async response => response.ok && (await response.text()).startsWith('%PDF-'))
      .then(valid => { if (!controller.signal.aborted) setAvailable(valid); })
      .catch(() => {});
    return () => controller.abort();
  }, [url]);
  return available
    ? <a className="text-link" href={url} download><Download size={17} />{label}</a>
    : <a className="text-link" href={`mailto:${profile.email}`} title={unavailableLabel}><Mail size={17} />{requestLabel}</a>;
}
