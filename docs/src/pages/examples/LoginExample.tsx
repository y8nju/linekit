import { useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Divider,
  Input,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from 'linekit';
import { useStrings, type Localized } from '../../i18n';
import { ExampleShell } from './ExampleShell';

const STRINGS: Localized<{
  title: string;
  en: string;
  lead: string;
  brand: string;
  brandSub: string;
  tabLogin: string;
  tabSignup: string;
  email: string;
  emailPlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  passwordHelper: string;
  name: string;
  namePlaceholder: string;
  remember: string;
  forgot: string;
  loginButton: string;
  signupButton: string;
  agree: string;
  agreeDesc: string;
  dividerLabel: string;
  ssoButton: string;
  emailError: string;
  passwordError: string;
  nameError: string;
  agreeError: string;
  successTitle: string;
  successMessage: string;
  signupTitle: string;
  signupMessage: string;
  noticeTitle: string;
  noticeBody: string;
}> = {
  ko: {
    title: '로그인',
    en: 'Login',
    lead: 'Tabs로 로그인과 회원가입을 오가는 인증 화면입니다. 빈 값으로 제출하면 필드 오류가 표시됩니다.',
    brand: 'linekit 계정',
    brandSub: '한 번의 로그인으로 모든 워크스페이스에 접속하세요.',
    tabLogin: '로그인',
    tabSignup: '회원가입',
    email: '이메일',
    emailPlaceholder: 'aru@example.com',
    password: '비밀번호',
    passwordPlaceholder: '비밀번호 입력',
    passwordHelper: '8자 이상, 숫자와 특수문자 포함',
    name: '이름',
    namePlaceholder: '아루',
    remember: '로그인 상태 유지',
    forgot: '비밀번호 찾기',
    loginButton: '로그인',
    signupButton: '계정 만들기',
    agree: '이용약관에 동의합니다',
    agreeDesc: '필수 항목입니다. 마케팅 수신은 선택이에요.',
    dividerLabel: '또는',
    ssoButton: '회사 계정으로 계속하기',
    emailError: '올바른 이메일 형식이 아닙니다.',
    passwordError: '비밀번호는 8자 이상이어야 합니다.',
    nameError: '이름을 입력해 주세요.',
    agreeError: '약관에 동의해야 가입할 수 있습니다.',
    successTitle: '로그인 완료',
    successMessage: '환영합니다. 대시보드로 이동합니다.',
    signupTitle: '계정 생성 완료',
    signupMessage: '인증 메일을 보냈습니다. 메일함을 확인해 주세요.',
    noticeTitle: '점검 안내',
    noticeBody: '일요일 새벽 2시부터 30분간 정기 점검이 있습니다.',
  },
  en: {
    title: 'Login',
    en: '로그인',
    lead: 'An auth screen switching between sign-in and sign-up with Tabs. Submit it empty to see field errors.',
    brand: 'linekit account',
    brandSub: 'One sign-in for every workspace you belong to.',
    tabLogin: 'Sign in',
    tabSignup: 'Sign up',
    email: 'Email',
    emailPlaceholder: 'aru@example.com',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    passwordHelper: 'At least 8 characters, with a number and a symbol',
    name: 'Name',
    namePlaceholder: 'aru',
    remember: 'Keep me signed in',
    forgot: 'Forgot password?',
    loginButton: 'Sign in',
    signupButton: 'Create account',
    agree: 'I agree to the terms of service',
    agreeDesc: 'Required. Marketing emails stay optional.',
    dividerLabel: 'or',
    ssoButton: 'Continue with company account',
    emailError: 'Enter a valid email address.',
    passwordError: 'Password must be at least 8 characters.',
    nameError: 'Enter your name.',
    agreeError: 'You must agree to the terms to sign up.',
    successTitle: 'Signed in',
    successMessage: 'Welcome back. Taking you to the dashboard.',
    signupTitle: 'Account created',
    signupMessage: 'We sent a verification email. Check your inbox.',
    noticeTitle: 'Maintenance',
    noticeBody: 'Scheduled maintenance Sunday 2:00–2:30 AM.',
  },
};

export function LoginExample() {
  const t = useStrings(STRINGS);
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length >= 8;

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (emailValid && passwordValid) {
      toast({ title: t.successTitle, message: t.successMessage });
    }
  };

  const handleSignup = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (name.trim() && emailValid && passwordValid && agree) {
      toast({ title: t.signupTitle, message: t.signupMessage });
    }
  };

  return (
    <ExampleShell
      title={t.title}
      en={t.en}
      lead={t.lead}
      components={[
        { name: 'Tabs', slug: 'tabs' },
        { name: 'Input', slug: 'input' },
        { name: 'Checkbox', slug: 'checkbox' },
        { name: 'Button', slug: 'button' },
        { name: 'Alert', slug: 'alert' },
        { name: 'Divider', slug: 'divider' },
        { name: 'Card', slug: 'card' },
        { name: 'Toast', slug: 'toast' },
      ]}
    >
      <div className="g-ex-form g-ex-stack">
        <div className="g-ex-center">
          <h3 className="g-ex-appbar-title">{t.brand}</h3>
          <p className="g-ex-appbar-sub">{t.brandSub}</p>
        </div>

        <Alert variant="dashed" role="note" title={t.noticeTitle}>
          {t.noticeBody}
        </Alert>

        <Card variant="double" padding="lg">
          <Tabs defaultValue="login" variant="underline">
            <TabsList>
              <TabsTrigger value="login">{t.tabLogin}</TabsTrigger>
              <TabsTrigger value="signup">{t.tabSignup}</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form className="g-ex-stack" onSubmit={handleLogin} noValidate>
                <Input
                  label={t.email}
                  type="email"
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={submitted && !emailValid ? t.emailError : undefined}
                />
                <Input
                  label={t.password}
                  type="password"
                  autoComplete="current-password"
                  placeholder={t.passwordPlaceholder}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={
                    submitted && !passwordValid ? t.passwordError : undefined
                  }
                />
                <div className="g-ex-row-between">
                  <Checkbox label={t.remember} defaultChecked />
                  <Button variant="ghost" size="sm">
                    {t.forgot}
                  </Button>
                </div>
                <Button type="submit" size="lg" fullWidth>
                  {t.loginButton}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form className="g-ex-stack" onSubmit={handleSignup} noValidate>
                <Input
                  label={t.name}
                  autoComplete="name"
                  placeholder={t.namePlaceholder}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  error={
                    submitted && !name.trim() ? t.nameError : undefined
                  }
                />
                <Input
                  label={t.email}
                  type="email"
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  error={submitted && !emailValid ? t.emailError : undefined}
                />
                <Input
                  label={t.password}
                  type="password"
                  autoComplete="new-password"
                  placeholder={t.passwordPlaceholder}
                  helperText={t.passwordHelper}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  error={
                    submitted && !passwordValid ? t.passwordError : undefined
                  }
                />
                <Checkbox
                  label={t.agree}
                  description={
                    submitted && !agree ? t.agreeError : t.agreeDesc
                  }
                  checked={agree}
                  onCheckedChange={setAgree}
                />
                <Button type="submit" size="lg" fullWidth>
                  {t.signupButton}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <Divider spacing="lg" label={t.dividerLabel} />
          <Button variant="dashed" fullWidth>
            {t.ssoButton}
          </Button>
        </Card>
      </div>
    </ExampleShell>
  );
}
