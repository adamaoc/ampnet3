import {
  headline,
  primaryButton,
  secondaryButton,
  surface,
} from '@/lib/studio';
import type { WorkTryIt } from '@/types';
import { Download, Github, MessageSquare } from 'lucide-react';

type TryItSectionProps = {
  tryIt: WorkTryIt;
};

const TryItSection = ({ tryIt }: TryItSectionProps) => {
  const { download } = tryIt;

  return (
    <section className="mx-auto max-w-4xl px-6 pt-6">
      <div className={`${surface} p-6 md:p-8`}>
        <h2 className={`${headline} text-2xl`}>Try it</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
          {tryIt.intro}
        </p>
        {download ? (
          <>
            <ol className="mt-4 max-w-2xl list-decimal space-y-2 pl-5 leading-relaxed text-slate-600 dark:text-slate-300">
              {download.steps.map(step => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <a
              href={download.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButton} mt-6 w-full sm:w-auto`}
            >
              <Download className="h-4 w-4" />
              {download.label}
            </a>
            <p className="mt-8 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
              {download.commandsIntro}
            </p>
          </>
        ) : null}
        <pre className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
          <code>{tryIt.commands.join('\n')}</code>
        </pre>
        {tryIt.note ? (
          <p className="mt-5 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
            {tryIt.note}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={tryIt.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={download ? secondaryButton : primaryButton}
          >
            <Github className="h-4 w-4" />
            Get the code on GitHub
          </a>
          {tryIt.issuesUrl ? (
            <a
              href={tryIt.issuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <MessageSquare className="h-4 w-4" />
              Report a bug or idea
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default TryItSection;
