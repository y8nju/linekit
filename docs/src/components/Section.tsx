import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useToast,
} from 'linekit';
import { useLanguage, useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  copy: string;
  copied: string;
  packageManager: string;
  copiedTitle: string;
  copiedMessage: string;
  copyFailedTitle: string;
  copyFailedMessage: string;
  propType: string;
  propDefault: string;
  propDesc: string;
  codeTitle: string;
  propName: string;
}> = {
  ko: {
    copy: '코드 복사',
    copied: '복사됨',
    packageManager: '패키지 매니저',
    copiedTitle: '복사됨',
    copiedMessage: '코드 스니펫을 클립보드에 복사했습니다.',
    copyFailedTitle: '복사 실패',
    copyFailedMessage: '브라우저가 클립보드 접근을 막았습니다. 직접 선택해 복사하세요.',
    propType: '타입',
    propDefault: '기본값',
    propDesc: '설명',
    codeTitle: '코드',
    propName: '속성',
  },
  en: {
    copy: 'Copy code',
    copied: 'Copied',
    packageManager: 'Package manager',
    copiedTitle: 'Copied',
    copiedMessage: 'The code snippet was copied to your clipboard.',
    copyFailedTitle: 'Copy failed',
    copyFailedMessage: 'The browser blocked clipboard access. Select the code and copy it manually.',
    propType: 'Type',
    propDefault: 'Default',
    propDesc: 'Description',
    codeTitle: 'Code',
    propName: 'Prop',
  },
};

export function Section({
  id,
  no,
  title,
  en,
  lead,
  children,
}: {
  id: string;
  no: string;
  title: string;
  en: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="g-section" aria-labelledby={`${id}-title`}>
      <div className="g-section-head">
        <span className="g-section-no">{no}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="g-section-en">{en}</span>
      </div>
      {lead && <p className="g-lead">{lead}</p>}
      {children}
    </section>
  );
}

export function Demo({ children }: { children: ReactNode }) {
  return <div className="g-demo">{children}</div>;
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" stroke="currentColor" strokeWidth="2" />
      <path d="M5 15H3V3h12v2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12.5 9.5 18 20 6" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function CopyButton({ text }: { text: string }) {
  const { toast } = useToast();
  const t = useStrings(STRINGS);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
      toast({ title: t.copiedTitle, message: t.copiedMessage });
    } catch {
      toast({
        title: t.copyFailedTitle,
        message: t.copyFailedMessage,
        variant: 'strong',
      });
    }
  };

  return (
    <button
      type="button"
      className="g-copy-btn"
      onClick={copy}
      aria-label={copied ? t.copied : t.copy}
      title={copied ? t.copied : t.copy}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
}

export function Code({
  title,
  children,
}: {
  title?: string;
  children: string | Localized<string>;
}) {
  const { lang } = useLanguage();
  const t = useStrings(STRINGS);
  const text = typeof children === 'string' ? children : children[lang];
  return (
    <div className="g-code">
      <div className="g-code-head">
        <span>{title ?? t.codeTitle}</span>
        <CopyButton text={text} />
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}

const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const;
type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const PM_STORAGE_KEY = 'linekit-guide-pm';
const PM_EVENT = 'linekit-guide-pm-change';

function readPackageManager(): PackageManager {
  try {
    const saved = window.localStorage.getItem(PM_STORAGE_KEY);
    if (saved && (PACKAGE_MANAGERS as readonly string[]).includes(saved)) {
      return saved as PackageManager;
    }
  } catch {
    // localStorage unavailable — fall through to the default.
  }
  return 'npm';
}

/** Translate an npm command into the selected package manager's equivalent. */
export function convertCommand(command: string, pm: PackageManager): string {
  if (pm === 'npm') return command;
  const install = command.match(/^npm (?:install|i|add)\s+(.+)$/);
  if (install) {
    const rest = install[1].replace(/(^|\s)-D(?=\s|$)/, '$1-d').replace(/(^|\s)--save-dev(?=\s|$)/, '$1-d');
    return `${pm} add ${rest}`;
  }
  const exec = command.match(/^npx\s+(.+)$/);
  if (exec) {
    if (pm === 'pnpm') return `pnpm dlx ${exec[1]}`;
    if (pm === 'yarn') return `yarn dlx ${exec[1]}`;
    return `bunx ${exec[1]}`;
  }
  const run = command.match(/^npm run\s+(.+)$/);
  if (run) {
    return pm === 'yarn' ? `yarn ${run[1]}` : `${pm} run ${run[1]}`;
  }
  return command.replace(/^npm\b/, pm);
}

/**
 * shadcn-style command block: terminal icon + package-manager chips +
 * copy button in the header, a divider, then the command. Pass the npm
 * form of the command; it is converted for the selected manager.
 */
export function CommandBlock({ command }: { command: string }) {
  const t = useStrings(STRINGS);
  const [pm, setPm] = useState<PackageManager>(readPackageManager);

  useEffect(() => {
    const sync = () => setPm(readPackageManager());
    window.addEventListener(PM_EVENT, sync);
    return () => window.removeEventListener(PM_EVENT, sync);
  }, []);

  const select = (next: PackageManager) => {
    setPm(next);
    try {
      window.localStorage.setItem(PM_STORAGE_KEY, next);
    } catch {
      // Selection still applies for this page view.
    }
    window.dispatchEvent(new Event(PM_EVENT));
  };

  const converted = convertCommand(command, pm);

  return (
    <div className="g-code g-command">
      <div className="g-code-head g-command-head">
        <span className="g-terminal-icon" aria-hidden="true">
          &gt;_
        </span>
        <span className="g-pm-chips" role="group" aria-label={t.packageManager}>
          {PACKAGE_MANAGERS.map((name) => (
            <button
              key={name}
              type="button"
              className="g-pm-chip"
              aria-pressed={pm === name}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </span>
        <CopyButton text={converted} />
      </div>
      <pre>
        <code>{converted}</code>
      </pre>
    </div>
  );
}

export type PropRow = [name: string, type: string, def: string, desc: string];

export function PropsTable({ rows, note }: { rows: PropRow[]; note?: ReactNode }) {
  const t = useStrings(STRINGS);
  return (
    <>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>{t.propName}</TableHead>
            <TableHead>{t.propType}</TableHead>
            <TableHead>{t.propDefault}</TableHead>
            <TableHead>{t.propDesc}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([name, type, def, desc]) => (
            <TableRow key={name}>
              <TableCell>
                <code className="g-token-name">{name}</code>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{type}</code>
              </TableCell>
              <TableCell>
                <code className="g-token-name">{def}</code>
              </TableCell>
              <TableCell>{desc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {note && <p className="g-note">{note}</p>}
    </>
  );
}
