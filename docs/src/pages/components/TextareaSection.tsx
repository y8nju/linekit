import { useState } from 'react';
import {
  Textarea,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  en: string;
  lead: string;
  memoLabel: string;
  memoPlaceholder: string;
  helperText: string;
  autoResizeLabel: string;
  autoResizePlaceholder: string;
  underlinePlaceholder: string;
  dashedPlaceholder: string;
  errorLabel: string;
  errorValue: string;
  errorMessage: string;
  disabledLabel: string;
  rows: PropRow[];
}> = {
  ko: {
    en: 'Component',
    lead: 'Input과 같은 label·helperText·error 구성을 가진 여러 줄 입력입니다. autoResize를 켜면 내용에 맞춰 높이가 자라고 maxRows에서 멈춥니다.',
    memoLabel: '검수 메모',
    memoPlaceholder: '예: A축 치수 재확인 필요',
    helperText: '입력값은 이 데모 안에서만 유지됩니다.',
    autoResizeLabel: '자동 높이 (autoResize)',
    autoResizePlaceholder: '줄을 늘려 보세요',
    underlinePlaceholder: '하단 직선만',
    dashedPlaceholder: '점선 박스',
    errorLabel: '오류 상태',
    errorValue: '너무 짧음',
    errorMessage: '최소 20자 이상 입력하세요.',
    disabledLabel: '비활성',
    rows: [
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Input과 같은 변형'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", '글자·패딩 크기'],
      ['label / helperText / error', 'ReactNode', '—', 'Input과 같은 필드 구성. error 시 aria-invalid 자동'],
      ['rows', 'number', '4', '초기 표시 줄 수'],
      ['autoResize / maxRows', 'boolean / number', 'false / 10', '내용에 맞춰 높이 자동 조절, maxRows에서 스크롤'],
      ['containerClassName', 'string', '—', '필드 래퍼 클래스'],
      ['...rest', 'TextareaHTMLAttributes', '—', '네이티브 textarea 속성 그대로'],
    ],
  },
  en: {
    en: '컴포넌트',
    lead: 'A multi-line input with the same label, helperText, and error composition as Input. Turn on autoResize and the height grows with the content, stopping at maxRows.',
    memoLabel: 'Review memo',
    memoPlaceholder: 'e.g. Recheck the dimension on grid A',
    helperText: 'The value is kept only within this demo.',
    autoResizeLabel: 'Auto height (autoResize)',
    autoResizePlaceholder: 'Try adding more lines',
    underlinePlaceholder: 'Bottom line only',
    dashedPlaceholder: 'Dashed box',
    errorLabel: 'Error state',
    errorValue: 'Too short',
    errorMessage: 'Enter at least 20 characters.',
    disabledLabel: 'Disabled',
    rows: [
      ['variant', "'default' | 'underline' | 'dashed'", "'default'", 'Same variants as Input'],
      ['size', "'sm' | 'md' | 'lg'", "'md'", 'Text and padding size'],
      ['label / helperText / error', 'ReactNode', '—', 'Same field composition as Input. aria-invalid is set automatically when error is present'],
      ['rows', 'number', '4', 'Initial number of visible rows'],
      ['autoResize / maxRows', 'boolean / number', 'false / 10', 'Height adjusts automatically to the content; scrolls at maxRows'],
      ['containerClassName', 'string', '—', 'Field wrapper class'],
      ['...rest', 'TextareaHTMLAttributes', '—', 'Native textarea attributes, passed through as-is'],
    ],
  },
};

export function TextareaSection() {
  const t = useStrings(STRINGS);
  const [memo, setMemo] = useState('');
  return (
    <Section
      id="textarea"
      no="11"
      title="Textarea"
      en={t.en}
      lead={t.lead}
    >
      <Demo>
        <div className="g-grid-2">
          <Textarea
            label={t.memoLabel}
            placeholder={t.memoPlaceholder}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            helperText={t.helperText}
            rows={4}
          />
          <Textarea
            label={t.autoResizeLabel}
            placeholder={t.autoResizePlaceholder}
            autoResize
            maxRows={6}
            rows={2}
          />
          <Textarea label="underline" variant="underline" placeholder={t.underlinePlaceholder} rows={3} />
          <Textarea label="dashed" variant="dashed" placeholder={t.dashedPlaceholder} rows={3} />
          <Textarea
            label={t.errorLabel}
            defaultValue={t.errorValue}
            error={t.errorMessage}
            rows={3}
          />
          <Textarea label={t.disabledLabel} placeholder={t.disabledLabel} disabled rows={3} />
        </div>
      </Demo>
      <Code>{{
        ko: `import { Textarea } from 'linekit';

<Textarea
  label="검수 메모"
  placeholder="예: A축 치수 재확인 필요"
  helperText="도면 번호를 포함해 입력하세요."
  rows={4}
/>
<Textarea label="설명" autoResize maxRows={6} />`,
        en: `import { Textarea } from 'linekit';

<Textarea
  label="Inspection memo"
  placeholder="e.g. Recheck the grid A dimension"
  helperText="Include the drawing number."
  rows={4}
/>
<Textarea label="Description" autoResize maxRows={6} />`,
      }}</Code>
      <PropsTable rows={t.rows} />
    </Section>
  );
}
