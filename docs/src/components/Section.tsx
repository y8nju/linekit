import { type ReactNode } from 'react';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useToast,
} from 'linekit';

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

export function Code({ title = 'Code', children }: { title?: string; children: string }) {
  const { toast } = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(children);
      toast({ title: '복사됨', message: '코드 스니펫을 클립보드에 복사했습니다.' });
    } catch {
      toast({
        title: '복사 실패',
        message: '브라우저가 클립보드 접근을 막았습니다. 직접 선택해 복사하세요.',
        variant: 'strong',
      });
    }
  };
  return (
    <div className="g-code">
      <div className="g-code-head">
        <span>{title}</span>
        <Button variant="ghost" size="sm" onClick={copy}>
          복사
        </Button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

export type PropRow = [name: string, type: string, def: string, desc: string];

export function PropsTable({ rows, note }: { rows: PropRow[]; note?: ReactNode }) {
  return (
    <>
      <Table grid>
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
            <TableHead>타입</TableHead>
            <TableHead>기본값</TableHead>
            <TableHead>설명</TableHead>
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
