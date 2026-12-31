import {
  Avatar,
  AvatarGroup,
} from 'linekit';
import { Code, Demo, PropsTable, Section, type PropRow } from '../../components/Section';
import { useStrings, type Localized } from '../../i18n';

const STRINGS: Localized<{
  subtitle: string;
  lead: string;
  online: string;
  busy: string;
  away: string;
  offline: string;
  iconLabel: string;
  personName: string;
  groupLabel: string;
  overflowLabel: (count: number) => string;
  props: PropRow[];
}> = {
  ko: {
    subtitle: 'Component',
    lead: '사진 없이 이니셜이나 아이콘을 각진 사각 프레임에 담습니다. name에서 이니셜을 자동으로 뽑고(첫 단어와 마지막 단어의 첫 글자), 접근성 이름이 있으면 role="img"로 노출됩니다. status는 모서리의 작은 사각 마커로, 선 종류만으로 구분합니다. AvatarGroup은 겹쳐 배치하고 max를 넘으면 "+N"으로 접습니다.',
    online: '온라인',
    busy: '바쁨',
    away: '자리 비움',
    offline: '오프라인',
    iconLabel: '게스트',
    personName: '최윤주',
    groupLabel: '참여자',
    overflowLabel: (count) => `${count}명 더 있음`,
    props: [
      ['name', 'string', '—', '표시 이름. 이니셜을 뽑고 접근성 이름이 됨'],
      ['initials', 'string', '—', '명시적 이니셜. name에서 뽑은 값보다 우선'],
      ['icon / children', 'ReactNode', '—', '이니셜 대신 그리는 아이콘 슬롯. children이 우선, 장식용(aria-hidden)'],
      ['size', "'sm' | 'md' | 'lg' | 'xl' | number", "'md'", '이름 크기 또는 픽셀 숫자'],
      ['variant', "'default' | 'dashed' | 'double' | 'soft'", "'default'", '프레임 선의 종류'],
      ['status', "'online' | 'offline' | 'busy' | 'away'", '—', '모서리 사각 마커. online=안쪽 사각, busy=이중선, away=점선(dotted), offline=파선(dashed)'],
      ['statusLabel', 'string', '한국어 기본값', '상태의 현지화 텍스트. 접근성 이름 뒤에 붙음'],
      ['alt', 'string', '—', '접근성 이름. aria-label과 name보다 우선. 빈 문자열이면 장식용(aria-hidden)'],
      ['AvatarGroup.max', 'number', '—', '보여줄 최대 개수. 나머지는 파선 "+N" 아바타로 접힘'],
      ['AvatarGroup.size / variant', 'AvatarSize | number / AvatarVariant', '—', '자식이 정하지 않은 size/variant를 전파'],
      ['AvatarGroup.overflowLabel', 'string | ((count) => string)', "'N명 더 있음'", '"+N" 아바타의 접근성 이름'],
    ],
  },
  en: {
    subtitle: '컴포넌트',
    lead: 'Initials or an icon in a sharp square frame, never a photo. Initials are derived from name (first letters of the first and last words), and with an accessible name the avatar exposes role="img". status is a small square marker on the corner, told apart by line style only. AvatarGroup overlaps its children and collapses past max into "+N".',
    online: 'online',
    busy: 'busy',
    away: 'away',
    offline: 'offline',
    iconLabel: 'Guest',
    personName: 'Yoonju Choi',
    groupLabel: 'Participants',
    overflowLabel: (count) => `${count} more people`,
    props: [
      ['name', 'string', '—', 'Display name; initials are derived from it and it names the avatar'],
      ['initials', 'string', '—', 'Explicit initials, overriding the ones derived from name'],
      ['icon / children', 'ReactNode', '—', 'Icon slot drawn instead of initials. children wins; decorative (aria-hidden)'],
      ['size', "'sm' | 'md' | 'lg' | 'xl' | number", "'md'", 'Named size or a pixel number'],
      ['variant', "'default' | 'dashed' | 'double' | 'soft'", "'default'", 'Line style of the frame'],
      ['status', "'online' | 'offline' | 'busy' | 'away'", '—', 'Corner square marker: online = inner square, busy = double, away = dotted, offline = dashed'],
      ['statusLabel', 'string', 'Korean status text', 'Localized status text, appended to the accessible name'],
      ['alt', 'string', '—', 'Accessible name; wins over aria-label and name. Empty string means decorative (aria-hidden)'],
      ['AvatarGroup.max', 'number', '—', 'Maximum shown; the rest collapse into a dashed "+N" avatar'],
      ['AvatarGroup.size / variant', 'AvatarSize | number / AvatarVariant', '—', 'Propagated to children that do not set their own'],
      ['AvatarGroup.overflowLabel', 'string | ((count) => string)', "'{count} more people'", 'Accessible name of the "+N" avatar'],
    ],
  },
};

function PersonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <rect x="5.5" y="2" width="5" height="5" />
      <path d="M2.5 14v-2.5h11V14" />
    </svg>
  );
}

export function AvatarSection() {
  const t = useStrings(STRINGS);
  return (
    <Section
      id="avatar"
      no="32"
      title="Avatar"
      en={t.subtitle}
      lead={t.lead}
    >
      <Demo>
        <div className="g-stack">
          <div className="g-row">
            <Avatar name={t.personName} size="sm" />
            <Avatar name={t.personName} size="md" />
            <Avatar name="Ada Lovelace" size="lg" />
            <Avatar name="Ada Lovelace" size="xl" />
            <Avatar initials="LK" size={44} alt="linekit" />
            <Avatar icon={<PersonIcon />} size="lg" alt={t.iconLabel} />
          </div>
          <div className="g-row">
            <Avatar name={t.personName} variant="default" />
            <Avatar name={t.personName} variant="dashed" />
            <Avatar name={t.personName} variant="double" />
            <Avatar name={t.personName} variant="soft" />
          </div>
          <div className="g-row">
            <Avatar name="Ada Lovelace" size="lg" status="online" statusLabel={t.online} />
            <Avatar name="Ada Lovelace" size="lg" status="busy" statusLabel={t.busy} />
            <Avatar name="Ada Lovelace" size="lg" status="away" statusLabel={t.away} />
            <Avatar name="Ada Lovelace" size="lg" status="offline" statusLabel={t.offline} />
          </div>
          <div className="g-row">
            <AvatarGroup size="lg" max={3} aria-label={t.groupLabel} overflowLabel={t.overflowLabel}>
              <Avatar name={t.personName} />
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Alan Turing" />
              <Avatar name="Edsger Dijkstra" />
            </AvatarGroup>
            <AvatarGroup size="sm" aria-label={t.groupLabel}>
              <Avatar name={t.personName} />
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
            </AvatarGroup>
          </div>
        </div>
      </Demo>
      <Code>{{
        ko: `import { Avatar, AvatarGroup } from 'linekit';

<Avatar name="최윤주" />
<Avatar name="Ada Lovelace" size="lg" status="online" statusLabel="온라인" />
<Avatar initials="LK" size={44} alt="linekit" />
<AvatarGroup size="lg" max={3} aria-label="참여자">
  <Avatar name="최윤주" />
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" />
</AvatarGroup>`,
        en: `import { Avatar, AvatarGroup } from 'linekit';

<Avatar name="Yoonju Choi" />
<Avatar name="Ada Lovelace" size="lg" status="online" statusLabel="online" />
<Avatar initials="LK" size={44} alt="linekit" />
<AvatarGroup size="lg" max={3} aria-label="Participants">
  <Avatar name="Yoonju Choi" />
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" />
</AvatarGroup>`,
      }}</Code>
      <PropsTable rows={t.props} />
    </Section>
  );
}
