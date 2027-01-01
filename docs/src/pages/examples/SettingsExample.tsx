import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  Avatar,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  RadioGroup,
  Radio,
  Segmented,
  Select,
  Slider,
  Switch,
  Textarea,
  useToast,
} from 'linekit';
import { useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  appTitle: string;
  appSub: string;
  save: string;
  profileTitle: string;
  displayName: string;
  bio: string;
  bioPlaceholder: string;
  language: string;
  languages: [string, string, string];
  notifyTitle: string;
  notifyRows: { label: string; desc: string }[];
  displayTitle: string;
  density: string;
  densities: [string, string, string];
  fontSize: string;
  fontSizeUnit: string;
  themeMode: string;
  themeModes: { label: string; desc: string }[];
  dangerTitle: string;
  dangerBody: string;
  dangerButton: string;
  savedTitle: string;
  savedMessage: string;
}> = {
  ko: {
    title: '설정',
    en: 'Settings',
    lead: 'Switch·Select·Slider·RadioGroup을 모은 설정 화면입니다. 저장하면 Toast로 확인합니다.',
    appTitle: '설정',
    appSub: '계정과 화면 표시를 관리합니다',
    save: '변경사항 저장',
    profileTitle: '프로필',
    displayName: '표시 이름',
    bio: '소개',
    bioPlaceholder: '한 줄로 소개해 주세요',
    language: '언어',
    languages: ['한국어', 'English', '日本語'],
    notifyTitle: '알림',
    notifyRows: [
      { label: '이메일 알림', desc: '주문과 결제 소식을 메일로 받습니다' },
      { label: '푸시 알림', desc: '앱을 열지 않아도 중요한 알림을 받습니다' },
      { label: '주간 리포트', desc: '매주 월요일 오전에 요약 리포트를 받습니다' },
    ],
    displayTitle: '화면 표시',
    density: '목록 밀도',
    densities: ['넓게', '보통', '촘촘히'],
    fontSize: '글자 크기',
    fontSizeUnit: 'px',
    themeMode: '테마',
    themeModes: [
      { label: '시스템 설정 따르기', desc: '기기의 라이트/다크 설정을 따릅니다' },
      { label: '라이트', desc: '흰 배경에 붉은 선' },
      { label: '다크', desc: '검은 배경에 밝은 붉은 선' },
    ],
    dangerTitle: '계정 삭제',
    dangerBody: '삭제하면 모든 워크스페이스 데이터가 사라지고 되돌릴 수 없습니다.',
    dangerButton: '계정 삭제',
    savedTitle: '저장됨',
    savedMessage: '설정이 적용되었습니다.',
  },
  en: {
    title: 'Settings',
    en: '설정',
    lead: 'A settings screen built from Switch, Select, Slider, and RadioGroup. Saving confirms with a Toast.',
    appTitle: 'Settings',
    appSub: 'Manage your account and display preferences',
    save: 'Save changes',
    profileTitle: 'Profile',
    displayName: 'Display name',
    bio: 'Bio',
    bioPlaceholder: 'One line about yourself',
    language: 'Language',
    languages: ['한국어', 'English', '日本語'],
    notifyTitle: 'Notifications',
    notifyRows: [
      { label: 'Email notifications', desc: 'Order and billing updates by email' },
      { label: 'Push notifications', desc: 'Important alerts even when the app is closed' },
      { label: 'Weekly report', desc: 'A summary report every Monday morning' },
    ],
    displayTitle: 'Display',
    density: 'List density',
    densities: ['Comfortable', 'Default', 'Compact'],
    fontSize: 'Font size',
    fontSizeUnit: 'px',
    themeMode: 'Theme',
    themeModes: [
      { label: 'Follow system', desc: 'Match the device light/dark setting' },
      { label: 'Light', desc: 'Red lines on white' },
      { label: 'Dark', desc: 'Bright red lines on black' },
    ],
    dangerTitle: 'Delete account',
    dangerBody: 'Deleting removes every workspace and cannot be undone.',
    dangerButton: 'Delete account',
    savedTitle: 'Saved',
    savedMessage: 'Your settings have been applied.',
  },
};

export function SettingsExample() {
  const t = useStrings(STRINGS);
  const { toast } = useToast();
  const [fontSize, setFontSize] = useState(15);
  const [density, setDensity] = useState('default');

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Switch', slug: 'switch' },
        { name: 'Select', slug: 'select' },
        { name: 'Slider', slug: 'slider' },
        { name: 'RadioGroup', slug: 'radio-group' },
        { name: 'Segmented', slug: 'segmented' },
        { name: 'Accordion', slug: 'accordion' },
        { name: 'Input', slug: 'input' },
        { name: 'Textarea', slug: 'textarea' },
        { name: 'Avatar', slug: 'avatar' },
        { name: 'Toast', slug: 'toast' },
      ]}
    >
      <div className="g-ex-appbar">
        <div>
          <h3 className="g-ex-appbar-title">{t.appTitle}</h3>
          <p className="g-ex-appbar-sub">{t.appSub}</p>
        </div>
        <div className="g-ex-spacer">
          <Button
            onClick={() =>
              toast({ title: t.savedTitle, message: t.savedMessage })
            }
          >
            {t.save}
          </Button>
        </div>
      </div>

      <div className="g-ex-stack">
        <Card>
          <CardHeader>
            <CardTitle>{t.profileTitle}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="g-ex-row" style={{ alignItems: 'flex-start' }}>
              <Avatar name="아루" size="xl" variant="double" />
              <div
                className="g-ex-stack"
                style={{ flex: '1 1 260px', minWidth: 0 }}
              >
                <Input label={t.displayName} defaultValue="아루" />
                <Textarea
                  label={t.bio}
                  placeholder={t.bioPlaceholder}
                  rows={2}
                  autoResize
                />
                <Select
                  label={t.language}
                  defaultValue="ko"
                  options={[
                    { value: 'ko', label: t.languages[0] },
                    { value: 'en', label: t.languages[1] },
                    { value: 'ja', label: t.languages[2] },
                  ]}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="g-ex-cols-even">
          <Card>
            <CardHeader>
              <CardTitle>{t.notifyTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              {t.notifyRows.map((row, index) => (
                <div className="g-ex-setting-row" key={row.label}>
                  <div className="g-ex-setting-text">
                    <span className="g-ex-strong">{row.label}</span>
                    <p>{row.desc}</p>
                  </div>
                  <Switch
                    aria-label={row.label}
                    defaultChecked={index !== 1}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t.displayTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="g-ex-stack">
                <Segmented
                  label={t.density}
                  block
                  value={density}
                  onValueChange={setDensity}
                  options={[
                    { label: t.densities[0], value: 'comfortable' },
                    { label: t.densities[1], value: 'default' },
                    { label: t.densities[2], value: 'compact' },
                  ]}
                />
                <Slider
                  label={t.fontSize}
                  min={12}
                  max={20}
                  value={fontSize}
                  onValueChange={setFontSize}
                  showValue
                  formatValue={(value) => `${value}${t.fontSizeUnit}`}
                />
                <RadioGroup label={t.themeMode} defaultValue="system">
                  {t.themeModes.map((mode, index) => (
                    <Radio
                      key={mode.label}
                      value={['system', 'light', 'dark'][index] ?? 'system'}
                      label={mode.label}
                      description={mode.desc}
                    />
                  ))}
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        </div>

        <Accordion variant="dashed">
          <AccordionItem value="danger" title={t.dangerTitle}>
            <div className="g-ex-row-between">
              <p className="g-ex-muted" style={{ margin: 0 }}>
                {t.dangerBody}
              </p>
              <Button variant="double">{t.dangerButton}</Button>
            </div>
          </AccordionItem>
        </Accordion>
      </div>
    </ExampleShell>
  );
}
