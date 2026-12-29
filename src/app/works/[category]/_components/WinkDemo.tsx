'use client';

import { WinkEditor } from '@ampnet/wink-wysiwyg/react';
import '@ampnet/wink-wysiwyg/style.css';
import { useSyncExternalStore } from 'react';

const STARTING_TEXT = `<h2>Say hello to Wink</h2>
<p>This is the real editor. <strong>Change anything you like.</strong></p>
<ul data-type="taskList">
<li data-type="taskItem" data-checked="true"><p>Open the demo</p></li>
<li data-type="taskItem" data-checked="false"><p>Add a table or a picture</p></li>
</ul>
<p>Type @ to mention someone, or # to add a #hashtag.</p>`;

const PEOPLE = [
  { handle: 'ada', label: 'Ada Lovelace' },
  { handle: 'alan', label: 'Alan Turing' },
  { handle: 'grace', label: 'Grace Hopper' },
  { handle: 'katherine', label: 'Katherine Johnson' },
];

// The nav toggle sets data-theme on <html>.
function watchTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function readTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function WinkDemo() {
  const theme = useSyncExternalStore(watchTheme, readTheme, () => 'dark' as const);

  return (
    <WinkEditor
      defaultValue={STARTING_TEXT}
      theme={theme}
      ariaLabel="Wink demo editor"
      mentions={{
        suggest: query =>
          PEOPLE.filter(({ handle }) => handle.startsWith(query.toLowerCase())),
      }}
      hashtags
      // The picture stays in this browser tab. Nothing is uploaded.
      onImageUpload={async file => URL.createObjectURL(file)}
      // The fixed site header is 69px tall, or 65px from `md` up, at z-index 50.
      className="[--wink-accent:#0f766e] [--wink-min-height:300px] [--wink-toolbar-top:69px] md:[--wink-toolbar-top:65px] [--wink-z-index:40] dark:[--wink-accent:#2dd4bf] dark:[--wink-background:#020617] dark:[--wink-border:#334155] dark:[--wink-surface:#0f172a]"
    />
  );
}
