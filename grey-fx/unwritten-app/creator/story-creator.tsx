import { useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import styles from './story-creator.module.css';
import { createDefaultStory, type Story } from '../lib/session.js';
import { createStoryLink } from '../lib/story-link.js';

async function compressPhoto(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Choose an image file to add a photo.');
  if (file.size > 20 * 1024 * 1024) throw new Error('Choose a photo smaller than 20 MB.');
  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = objectUrl;
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('That photo could not be opened. Try another image.'));
    });
    const scale = Math.min(1, 560 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Your browser could not prepare that photo.');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const compressed = canvas.toDataURL('image/jpeg', 0.62);
    if (compressed.length > 180_000) throw new Error('That photo is still too large. Try a smaller image.');
    return compressed;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function updateList<T>(items: T[], index: number, item: T): T[] {
  return items.map((current, i) => (i === index ? item : current));
}

/** A no-account editor for building a story and generating its self-contained share link. */
export function StoryCreator() {
  const [story, setStory] = useState<Story>(() => createDefaultStory());
  const [shareUrl, setShareUrl] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const previousNames = useRef({ to: story.to, from: story.from });

  const updateStory = <K extends keyof Story>(key: K, value: Story[K]) => {
    setStory((current) => ({ ...current, [key]: value }));
    setShareUrl('');
    setError('');
  };

  const applyName = (field: 'to' | 'from') => {
    const previous = previousNames.current[field];
    const replacement = story[field].trim();
    if (!previous || !replacement || previous === replacement) return;
    const escaped = previous.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`(^|\\W)${escaped}(?=$|\\W)`, 'g');
    const replace = (text: string) => text.replace(pattern, (_match, prefix: string) => `${prefix}${replacement}`);
    setStory((current) => ({
      ...current,
      coverMessage: replace(current.coverMessage),
      tagline: replace(current.tagline),
      letters: current.letters.map((letter) => ({
        ...letter,
        title: replace(letter.title),
        body: letter.body.map(replace),
        ps: letter.ps ? replace(letter.ps) : undefined
      })),
      memories: current.memories.map((memory) => ({ ...memory, caption: replace(memory.caption), date: memory.date ? replace(memory.date) : '' })),
      wishes: current.wishes.map((wish) => ({ ...wish, text: replace(wish.text) })),
      gifts: current.gifts.map(replace),
      closing: current.closing.map(replace)
    }));
    previousNames.current[field] = replacement;
  };

  const updatePhoto = async (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    try {
      const image = await compressPhoto(file);
      setStory((current) => ({
        ...current,
        memories: updateList(current.memories, index, { ...current.memories[index], image })
      }));
      setShareUrl('');
      setStatus(`Photo ${index + 1} is ready to share.`);
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The photo could not be added.');
    }
  };

  const generateLink = async () => {
    setBusy(true);
    setError('');
    setStatus('');
    try {
      const url = await createStoryLink(story);
      setShareUrl(url);
      setStatus('Your story link is ready. Anyone with the link can open it.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The story link could not be created.');
    } finally {
      setBusy(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus('Link copied. Send it to your person ♡');
      setError('');
    } catch {
      setError('Could not copy automatically. Select and copy the link from the field above.');
    }
  };

  const reset = () => {
    const starter = createDefaultStory();
    setStory(starter);
    previousNames.current = { to: starter.to, from: starter.from };
    setShareUrl('');
    setStatus('Starter story restored.');
    setError('');
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.back} to="/">← Back to the story</Link>
        <div className={styles.eyebrow}>A LITTLE WORLD, MADE BY YOU</div>
        <h1>Make it yours <span>♡</span></h1>
        <p>Write your own notes, add your photos, then send one link. No account needed.</p>
        <div className={styles.note}>Photos and story text are packed into the link. Anyone with it can view them; links with more photos are longer. Share links from the published site (localhost links only work on your computer).</div>
      </header>

      <div className={styles.form}>
        <section className={styles.section}>
          <div className={styles.sectionHead}><span>01</span><div><h2>The dedication</h2><p>Who is this little surprise for?</p></div></div>
          <div className={styles.grid}>
            <label className={styles.field}>Their name<input maxLength={32} value={story.to} onChange={(e) => updateStory('to', e.target.value)} onBlur={() => applyName('to')} /></label>
            <label className={styles.field}>Your name<input maxLength={32} value={story.from} onChange={(e) => updateStory('from', e.target.value)} onBlur={() => applyName('from')} /></label>
            <label className={`${styles.field} ${styles.full}`}>The note on the storybook page<textarea maxLength={120} rows={2} value={story.coverMessage} onChange={(e) => updateStory('coverMessage', e.target.value)} /></label>
            <label className={`${styles.field} ${styles.full}`}>The cover tagline<input maxLength={100} value={story.tagline} onChange={(e) => updateStory('tagline', e.target.value)} /></label>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}><span>02</span><div><h2>Your letters</h2><p>Three little notes waiting inside the cottage.</p></div></div>
          <div className={styles.cards}>
            {story.letters.map((letter, index) => (
              <article className={styles.card} key={letter.id}>
                <h3>Letter {index + 1}</h3>
                <label className={styles.field}>Envelope title<input maxLength={60} value={letter.title} onChange={(e) => updateStory('letters', updateList(story.letters, index, { ...letter, title: e.target.value }))} /></label>
                <label className={styles.field}>Letter text<textarea rows={7} maxLength={2600} value={letter.body.join('\n\n')} onChange={(e) => updateStory('letters', updateList(story.letters, index, { ...letter, body: e.target.value.split(/\n\s*\n/).slice(0, 6) }))} /></label>
                <label className={styles.field}>A hidden P.S.<textarea rows={2} maxLength={300} value={letter.ps ?? ''} onChange={(e) => updateStory('letters', updateList(story.letters, index, { ...letter, ps: e.target.value }))} /></label>
              </article>
            ))}
          </div>
          <p className={styles.hint}>Changing either name also updates matching names in your letters and wishes. You can still edit every word.</p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}><span>03</span><div><h2>Your memory garden</h2><p>Replace any of the four sample photographs with your own.</p></div></div>
          <div className={styles.cards}>
            {story.memories.map((memory, index) => (
              <article className={styles.memoryCard} key={memory.id}>
                <img className={styles.preview} src={memory.image} alt={`Preview of memory ${index + 1}`} />
                <label className={styles.upload}>Choose photo<input type="file" accept="image/*" onChange={(e) => void updatePhoto(index, e)} /></label>
                <label className={styles.field}>Caption<input maxLength={100} value={memory.caption} onChange={(e) => updateStory('memories', updateList(story.memories, index, { ...memory, caption: e.target.value }))} /></label>
                <label className={styles.field}>Date or little detail<input maxLength={40} value={memory.date ?? ''} onChange={(e) => updateStory('memories', updateList(story.memories, index, { ...memory, date: e.target.value }))} /></label>
                <button className={styles.textButton} type="button" onClick={() => updateStory('memories', updateList(story.memories, index, { ...memory, image: createDefaultStory().memories[index].image }))}>Use sample photo</button>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHead}><span>04</span><div><h2>Wishes &amp; a goodbye</h2><p>Add your promises, little surprises and final words.</p></div></div>
          <div className={styles.grid}>
            {story.wishes.map((wish, index) => (
              <label className={styles.field} key={wish.id}>{wish.kind === 'wish' ? 'A wish' : wish.kind === 'promise' ? 'A promise' : 'A prediction'}<textarea rows={2} maxLength={500} value={wish.text} onChange={(e) => updateStory('wishes', updateList(story.wishes, index, { ...wish, text: e.target.value }))} /></label>
            ))}
            {story.gifts.map((gift, index) => (
              <label className={styles.field} key={`gift-${index}`}>Little gift {index + 1}<textarea rows={2} maxLength={400} value={gift} onChange={(e) => updateStory('gifts', updateList(story.gifts, index, e.target.value))} /></label>
            ))}
            {story.closing.map((line, index) => (
              <label className={styles.field} key={`closing-${index}`}>Final message {index + 1}<textarea rows={2} maxLength={400} value={line} onChange={(e) => updateStory('closing', updateList(story.closing, index, e.target.value))} /></label>
            ))}
          </div>
        </section>

        <section className={styles.publish}>
          <div><h2>Ready to send a little magic?</h2><p>Your story is carried in the link itself, so no account or server-side saving is needed. Anyone with the link can open it.</p></div>
          <button type="button" className={styles.createButton} onClick={() => void generateLink()} disabled={busy}>{busy ? 'Making your link…' : 'Create my story link ♡'}</button>
          {shareUrl && <div className={styles.shareRow}><input aria-label="Your shareable story link" readOnly value={shareUrl} onFocus={(e) => e.currentTarget.select()} /><button type="button" className={styles.copyButton} onClick={() => void copyLink()}>Copy link</button></div>}
          {status && <p className={styles.status} role="status">{status}</p>}
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="button" className={styles.reset} onClick={reset}>Restore starter story</button>
        </section>
      </div>
    </main>
  );
}
