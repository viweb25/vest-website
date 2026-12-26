import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  normalizeLanguageCode,
  SupportedLanguage,
} from '@/src/i18n/geoLanguage';

export type ApiMessageKey =
  | 'required_contact_fields'
  | 'invalid_email'
  | 'invalid_phone'
  | 'consultation_failed'
  | 'email_send_failed';

const API_MESSAGES: Record<ApiMessageKey, Record<SupportedLanguage, string>> = {
  required_contact_fields: {
    en: 'Name, company name, email, and phone number are required.',
    ta: 'பெயர், நிறுவனத்தின் பெயர், மின்னஞ்சல் மற்றும் தொலைபேசி எண் ஆகியவை அவசியம்.',
    de: 'Name, Firmenname, E-Mail-Adresse und Telefonnummer sind erforderlich.',
    es: 'El nombre, empresa, correo electrónico y teléfono son obligatorios.',
    ar: 'الاسم واسم الشركة والبريد الإلكتروني ورقم الهاتف مطلوبة.',
    fr: 'Le nom, le nom de l’entreprise, l’e-mail et le numéro de téléphone sont requis.',
    zh: '请填写姓名、公司名称、电子邮箱和联系电话。',
    ja: 'お名前、会社名、メールアドレス、電話番号は必須です。',
    ko: '성명, 회사명, 이메일 및 전화번호는 필수 입력 항목입니다.',
    nl: 'Naam, bedrijfsnaam, e-mailadres en telefoonnummer zijn verplicht.',
    pt: 'Nome, empresa, e-mail e telefone são obrigatórios.',
    it: 'Nome, ragione sociale, email e numero di telefono sono obbligatori.',
  },
  invalid_email: {
    en: 'Please provide a valid email address.',
    ta: 'சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
    de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    es: 'Por favor, proporcione una dirección de correo electrónico válida.',
    ar: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
    fr: 'Veuillez fournir une adresse e-mail valide.',
    zh: '请输入有效的电子邮箱地址。',
    ja: '有効なメールアドレスを入力してください。',
    ko: '유효한 이메일 주소를 입력해 주세요.',
    nl: 'Voer een geldig e-mailadres in.',
    pt: 'Por favor, informe um endereço de e-mail válido.',
    it: 'Inserisci un indirizzo email valido.',
  },
  invalid_phone: {
    en: 'Please provide a valid phone number.',
    ta: 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்.',
    de: 'Bitte geben Sie eine gültige Telefonnummer ein.',
    es: 'Por favor, proporcione un número de teléfono válido.',
    ar: 'يرجى إدخال رقم هاتف صحيح.',
    fr: 'Veuillez fournir un numéro de téléphone valide.',
    zh: '请输入有效的电话号码。',
    ja: '有効な電話番号を入力してください。',
    ko: '유효한 전화번호를 입력해 주세요.',
    nl: 'Voer een geldig telefoonnummer in.',
    pt: 'Por favor, informe um número de telefone válido.',
    it: 'Inserisci un numero di telefono valido.',
  },
  consultation_failed: {
    en: 'Unable to submit consultation request right now.',
    ta: 'தற்போது ஆலோசனை கோரிக்கையைச் சமர்ப்பிக்க முடியவில்லை.',
    de: 'Beratungsanfrage kann derzeit nicht gesendet werden.',
    es: 'No se puede enviar la solicitud de consulta en este momento.',
    ar: 'تعذر إرسال طلب الاستشارة في الوقت الحالي.',
    fr: "Impossible d'envoyer la demande de consultation pour le moment.",
    zh: '目前无法提交咨询请求，请稍后再试。',
    ja: '現在、相談リクエストを送信できません。',
    ko: '현재 상담 요청을 제출할 수 없습니다.',
    nl: 'Kan het adviesverzoek momenteel niet verzenden.',
    pt: 'Não é possível enviar a solicitação de consultoria no momento.',
    it: 'Impossibile inviare la richiesta di consulenza in questo momento.',
  },
  email_send_failed: {
    en: 'Failed to send email',
    ta: 'மின்னஞ்சல் அனுப்ப முடியவில்லை',
    de: 'E-Mail konnte nicht gesendet werden',
    es: 'No se pudo enviar el correo electrónico',
    ar: 'تعذر إرسال البريد الإلكتروني',
    fr: "Impossible d'envoyer l'e-mail",
    zh: '发送电子邮件失败',
    ja: 'メールの送信に失敗しました',
    ko: '이메일 전송에 실패했습니다',
    nl: 'E-mail verzenden mislukt',
    pt: 'Falha ao enviar e-mail',
    it: "Impossibile inviare l'email",
  },
};

export function resolveRequestLanguage(request: Request): SupportedLanguage {
  const raw =
    request.headers.get('x-language') ||
    request.headers.get('accept-language')?.split(',')[0] ||
    DEFAULT_LANGUAGE;
  return isSupportedLanguage(raw) ? normalizeLanguageCode(raw) : DEFAULT_LANGUAGE;
}

export function getLocalizedApiMessage(key: ApiMessageKey, lang: SupportedLanguage): string {
  return API_MESSAGES[key][lang] || API_MESSAGES[key][DEFAULT_LANGUAGE];
}
