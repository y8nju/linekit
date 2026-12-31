import { useState } from 'react';
import {
  Button,
  DropdownMenu,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  triggerLabel: string;
  triggerEndLabel: string;
  duplicate: string;
  rename: string;
  archive: string;
  remove: string;
  lastSelected: string;
  noneSelected: string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '트리거 버튼에 붙는 메뉴입니다. document.body로 포털되어 fixed로 배치되고, 뷰포트 경계에서는 위아래로 뒤집히거나 안쪽으로 밀립니다. 방향키·Home/End·Enter·Esc·Tab과 첫 글자 typeahead를 지원합니다.',
    triggerLabel: '작업',
    triggerEndLabel: '작업 (bottom-end)',
    duplicate: '복제',
    rename: '이름 변경',
    archive: '보관',
    remove: '삭제',
    lastSelected: '마지막 선택',
    noneSelected: '아직 없음',
    props: [
      ['trigger / children', 'ReactNode', '—', '트리거 요소 (보통 Button). aria-haspopup/expanded/controls 주입'],
      ['items', 'DropdownMenuItem[]', '—', 'label, onSelect, disabled, shortcut, separator, textValue'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', '제어/비제어 열림 상태'],
      ['placement', "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", "'bottom-start'", '선호 위치. 공간이 부족하면 위아래 flip'],
      ['offset', 'number', '4', '트리거와 메뉴 사이 간격 (px)'],
      ['disabled', 'boolean', 'false', '트리거 비활성, 열기 방지'],
      ['menuLabel', 'string', '—', '메뉴 aria-label. 없으면 트리거를 aria-labelledby로 참조'],
      ['closeOnSelect', 'boolean', 'true', '항목 선택 후 닫기'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'A menu anchored to a trigger button. It portals to document.body with fixed positioning, flips vertically or clamps at viewport edges, and supports Arrow keys, Home/End, Enter, Esc, Tab, and first-letter typeahead.',
    triggerLabel: 'Actions',
    triggerEndLabel: 'Actions (bottom-end)',
    duplicate: 'Duplicate',
    rename: 'Rename',
    archive: 'Archive',
    remove: 'Delete',
    lastSelected: 'Last selected',
    noneSelected: 'none yet',
    props: [
      ['trigger / children', 'ReactNode', '—', 'Trigger element (usually a Button). Receives aria-haspopup/expanded/controls'],
      ['items', 'DropdownMenuItem[]', '—', 'label, onSelect, disabled, shortcut, separator, textValue'],
      ['open / defaultOpen / onOpenChange', 'boolean / boolean / (open) => void', '—', 'Controlled/uncontrolled open state'],
      ['placement', "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", "'bottom-start'", 'Preferred placement; flips vertically when space runs out'],
      ['offset', 'number', '4', 'Gap between trigger and menu (px)'],
      ['disabled', 'boolean', 'false', 'Disable the trigger and prevent opening'],
      ['menuLabel', 'string', '—', 'Menu aria-label. Defaults to aria-labelledby pointing at the trigger'],
      ['closeOnSelect', 'boolean', 'true', 'Close after an item is selected'],
    ],
  },
};

export function DropdownMenuSection() {
  const t = useStrings(STRINGS);
  const [selected, setSelected] = useState<string | null>(null);
  const items = [
    { label: t.duplicate, shortcut: '⌘D', onSelect: () => setSelected(t.duplicate) },
    { label: t.rename, shortcut: 'F2', onSelect: () => setSelected(t.rename) },
    { separator: true },
    { label: t.archive, onSelect: () => setSelected(t.archive) },
    { label: t.remove, disabled: true, onSelect: () => setSelected(t.remove) },
  ];
  return (
    <Section
      id="dropdown-menu"
      no="29"
      title="DropdownMenu"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <DropdownMenu items={items}>
              <Button variant="secondary">{t.triggerLabel}</Button>
            </DropdownMenu>
            <DropdownMenu items={items} placement="bottom-end">
              <Button variant="secondary">{t.triggerEndLabel}</Button>
            </DropdownMenu>
          </div>
          <p style={{ margin: 0 }}>
            {t.lastSelected}: {selected ?? t.noneSelected}
          </p>
        </div>
      </Demo>
      <Code>{{
        ko: `import { DropdownMenu, Button } from 'linekit';

<DropdownMenu
  placement="bottom-start"
  items={[
    { label: '복제', shortcut: '⌘D', onSelect: duplicate },
    { label: '이름 변경', onSelect: rename },
    { separator: true },
    { label: '삭제', disabled: true, onSelect: remove },
  ]}
>
  <Button variant="secondary">작업</Button>
</DropdownMenu>`,
        en: `import { DropdownMenu, Button } from 'linekit';

<DropdownMenu
  placement="bottom-start"
  items={[
    { label: 'Duplicate', shortcut: '⌘D', onSelect: duplicate },
    { label: 'Rename', onSelect: rename },
    { separator: true },
    { label: 'Delete', disabled: true, onSelect: remove },
  ]}
>
  <Button variant="secondary">Actions</Button>
</DropdownMenu>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
