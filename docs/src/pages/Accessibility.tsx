import { type ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from 'linekit';
import { Section } from '../components/Section';
import { useStrings, type Localized } from '../i18n';

const STRINGS: Localized<{
  title: string;
  subtitle: string;
  lead: string;
  contrastTitle: string;
  contrastHead: [string, string, string, string, string];
  contrastRows: [token: string, opacity: string, ratio: string, darkRatio: string, scope: string][];
  contrastNote: ReactNode;
  keyboardTitle: string;
  keyboardHead: [string, string, string];
  keyboardDesc: string[];
  hoverFocus: string;
  focusNote: ReactNode;
}> = {
  ko: {
    title: '접근성',
    subtitle: 'Accessibility',
    lead: '두 컬러 제약 안에서도 WCAG 기준을 지키는 것이 linekit의 전제입니다. 위계는 색을 옅게 만드는 대신 선의 종류·굵기와 글자 굵기·크기로 만듭니다.',
    contrastTitle: '대비 규칙',
    contrastHead: ['토큰', '투명도', '라이트 대비', '다크 대비', '사용 범위'],
    contrastRows: [
      ['--lk-text', '1.00', '약 5.1:1', '약 6.1:1', '본문·제목'],
      ['--lk-text-secondary', '0.94', '약 4.8:1', '약 5.5:1', '보조 설명·레이블 (AA 통과)'],
      ['--lk-text-muted', '0.90', '약 4.6:1', '약 5.1:1', '메타 정보·비활성 탭 (AA 통과)'],
      ['--lk-text-faint', '0.70', '약 3.4:1', '약 3.4:1', '플레이스홀더·비활성 텍스트 전용'],
      ['--lk-line-medium', '0.65', '3:1 이상', '3:1 이상', '비텍스트 경계선 (WCAG 1.4.11)'],
    ],
    contrastNote: (
      <>
        <strong>규칙</strong> — 읽어야 하는 텍스트는 투명도 0.90 아래로 내리지
        않습니다. 다크 테마는 레드를 <code>#ff4d54</code>로 밝혀 같은
        투명도 단계에서 AA를 유지합니다. <code>--lk-accent-rgb</code>로 사용자 지정 컬러를 쓸 때도 같은 대비를 유지하세요.
      </>
    ),
    keyboardTitle: '키보드 조작',
    keyboardHead: ['컴포넌트', '키', '동작'],
    keyboardDesc: [
      '탭 이동과 동시에 활성화 (roving tabindex). 초기값이 없어도 첫 탭으로 진입할 수 있습니다.',
      'Esc로 닫기, 포커스 트랩, 닫을 때 원래 위치로 포커스 복원.',
      '토글. Switch는 role="switch" + aria-checked를 노출합니다.',
      '이동과 동시에 선택 (roving tabindex, 비활성 항목 건너뜀). 네이티브 radio라 폼 제출도 동작합니다.',
      '호버와 키보드 포커스 모두에서 열리고 Esc로 닫힙니다. aria-describedby로 트리거와 연결됩니다.',
      'Alert는 role="status"/"alert"로 공지되고, Pagination 현재 페이지는 aria-current="page"와 이중선으로 표시됩니다.',
      '자동 닫힘 타이머가 멈춥니다. 상시 라이브 영역이 스크린리더에 알립니다.',
      '↑↓로 step만큼, Shift+↑↓·PageUp/Down으로 10배, Home/End로 min/max로 이동합니다. role="spinbutton"입니다.',
      '방향키로 평점을 바꾸고 Home/End로 0/최대값으로 이동합니다. role="slider"입니다.',
      '이동과 동시에 선택합니다 (roving tabindex, 비활성 항목 건너뜀).',
    ],
    hoverFocus: '호버 / 포커스',
    focusNote: (
      <>
        모든 인터랙티브 요소는 포커스 링(점선 외곽선)을 표시하고,{' '}
        <code>prefers-reduced-motion</code> 환경에서는 애니메이션이 사실상
        꺼집니다(<code>base.css</code> 포함 시).
      </>
    ),
  },
  en: {
    title: 'Accessibility',
    subtitle: '접근성',
    lead: 'Meeting WCAG criteria within the two-color constraint is a premise of linekit. Hierarchy is built with line type and weight, and with font weight and size — not by fading the color.',
    contrastTitle: 'Contrast rules',
    contrastHead: ['Token', 'Opacity', 'Light contrast', 'Dark contrast', 'Used for'],
    contrastRows: [
      ['--lk-text', '1.00', '≈ 5.1:1', '≈ 6.1:1', 'Body text and headings'],
      ['--lk-text-secondary', '0.94', '≈ 4.8:1', '≈ 5.5:1', 'Supporting descriptions and labels (passes AA)'],
      ['--lk-text-muted', '0.90', '≈ 4.6:1', '≈ 5.1:1', 'Meta information and inactive tabs (passes AA)'],
      ['--lk-text-faint', '0.70', '≈ 3.4:1', '≈ 3.4:1', 'Placeholders and disabled text only'],
      ['--lk-line-medium', '0.65', '≥ 3:1', '≥ 3:1', 'Non-text boundaries (WCAG 1.4.11)'],
    ],
    contrastNote: (
      <>
        <strong>Rule</strong> — never take text that must be read below 0.90
        opacity. The dark theme brightens the red to <code>#ff4d54</code> so
        the same tiers keep AA. Keep the same contrast when you set a custom accent with{' '}
        <code>--lk-accent-rgb</code>.
      </>
    ),
    keyboardTitle: 'Keyboard interaction',
    keyboardHead: ['Component', 'Keys', 'Behavior'],
    keyboardDesc: [
      'Moves between tabs and activates on focus (roving tabindex). Even with no initial value, you can enter at the first tab.',
      'Esc closes, focus is trapped, and focus returns to where it was on close.',
      'Toggles. Switch exposes role="switch" + aria-checked.',
      'Moves and selects at the same time (roving tabindex, skipping disabled items). As a native radio, form submission works too.',
      'Opens on both hover and keyboard focus, and closes with Esc. It is linked to the trigger via aria-describedby.',
      'Alert is announced with role="status"/"alert", and the current Pagination page is marked with aria-current="page" and a double line.',
      'The auto-dismiss timer pauses. A persistent live region announces it to screen readers.',
      '↑↓ steps by step, Shift+↑↓ and PageUp/Down by 10×, Home/End jump to min/max. Exposes role="spinbutton".',
      'Arrow keys change the rating; Home/End jump to 0 and the maximum. Exposes role="slider".',
      'Moves and selects at the same time (roving tabindex, skipping disabled items).',
    ],
    hoverFocus: 'Hover / focus',
    focusNote: (
      <>
        Every interactive element shows a focus ring (a dashed outline), and in{' '}
        <code>prefers-reduced-motion</code> environments animation is
        effectively turned off (when <code>base.css</code> is included).
      </>
    ),
  },
};

export function Accessibility() {
  const t = useStrings(STRINGS);
  return (
    <Section id="accessibility" no="05" title={t.title} en={t.subtitle} lead={t.lead}>
      <h3 className="g-h3">{t.contrastTitle}</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            {t.contrastHead.map((head) => (
              <TableHead key={head}>{head}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {t.contrastRows.map(([token, opacity, ratio, darkRatio, scope]) => (
            <TableRow key={token}>
              <TableCell>
                <code className="g-token-name">{token}</code>
              </TableCell>
              <TableCell numeric>{opacity}</TableCell>
              <TableCell numeric>{ratio}</TableCell>
              <TableCell numeric>{darkRatio}</TableCell>
              <TableCell>{scope}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="g-note">{t.contrastNote}</p>

      <h3 className="g-h3">{t.keyboardTitle}</h3>
      <Table grid>
        <TableHeader>
          <TableRow>
            {t.keyboardHead.map((head) => (
              <TableHead key={head}>{head}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Tabs</TableCell>
            <TableCell>
              <span className="g-kbd">←</span> <span className="g-kbd">→</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[0]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Modal</TableCell>
            <TableCell>
              <span className="g-kbd">Esc</span> <span className="g-kbd">Tab</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[1]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Checkbox / Switch</TableCell>
            <TableCell>
              <span className="g-kbd">Space</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[2]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>RadioGroup</TableCell>
            <TableCell>
              <span className="g-kbd">↑</span> <span className="g-kbd">↓</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[3]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Tooltip</TableCell>
            <TableCell>
              {t.hoverFocus} <span className="g-kbd">Esc</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[4]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Alert / Pagination</TableCell>
            <TableCell>
              <span className="g-kbd">Tab</span> <span className="g-kbd">Enter</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[5]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Toast</TableCell>
            <TableCell>{t.hoverFocus}</TableCell>
            <TableCell>{t.keyboardDesc[6]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>InputNumber</TableCell>
            <TableCell>
              <span className="g-kbd">↑</span> <span className="g-kbd">↓</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[7]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Rate</TableCell>
            <TableCell>
              <span className="g-kbd">←</span> <span className="g-kbd">→</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[8]}</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Segmented</TableCell>
            <TableCell>
              <span className="g-kbd">←</span> <span className="g-kbd">→</span>{' '}
              <span className="g-kbd">Home</span> <span className="g-kbd">End</span>
            </TableCell>
            <TableCell>{t.keyboardDesc[9]}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="g-note">{t.focusNote}</p>
    </Section>
  );
}
