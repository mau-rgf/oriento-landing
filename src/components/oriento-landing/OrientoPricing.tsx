import { useState, useRef, useEffect } from 'react';
import { Check, X, Minus, ChevronDown, Loader2, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import MeetingScheduler from './MeetingScheduler';
import { useT } from '@/i18n/context';

/* ============================================================
   Stripe Price IDs (live)
   ============================================================ */

const STRIPE_PRICES: Record<string, { monthly: string; annual: string }> = {
  // Essencial (plan index 0)
  '0': {
    monthly: 'price_1T9PFYFJhXB9uD9r0NG8TGRf',
    annual: 'price_1T9PFaFJhXB9uD9r1laHYaT3',
  },
  // Avancado (plan index 1)
  '1': {
    monthly: 'price_1T9PFcFJhXB9uD9rcTFKmiRi',
    annual: 'price_1T9PFfFJhXB9uD9rGhMimgHE',
  },
};

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/* ============================================================
   Tipos dos planos
   ============================================================ */

interface Plan {
  name: string;
  subtitle: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  annualSavings: string | null;
  priceLabel: string | null;
  credits: string | null;
  creditsDetail: string | null;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

const LOCALE_MAP: Record<string, string> = { br: 'pt-BR', en: 'en-US', es: 'es-MX' };
const formatPrice = (value: number, locale: string): string => {
  return value.toLocaleString(LOCALE_MAP[locale] || 'pt-BR');
};

/* ============================================================
   Estilos
   ============================================================ */

const pricingStyles = `
@keyframes pricingGlow {
  0%, 100% { box-shadow: 0 4px 20px rgba(139,92,246,0.1); }
  50% { box-shadow: 0 4px 40px rgba(139,92,246,0.25); }
}
`;

/* ============================================================
   Sistemas integrados (mesma lista das orbitas)
   ============================================================ */

const INTEGRATED_SYSTEMS = [
  'Excel',
  'Google Sheets',
  'Stripe',
  'Salesforce',
  'PostgreSQL',
  'Slack',
  'Notion',
  'Zapier',
  'Pipedrive',
  'ContaAzul',
  'HubSpot',
  'Shopify',
  'MySQL',
  'Google Analytics',
  'Meta Ads',
  'Google Ads',
  'Airtable',
  'Power BI',
  'Mailchimp',
  'RD Station',
  'Monday.com',
  'Omie',
  'QuickBooks',
  'SAP',
  'MongoDB',
  'Tableau',
  'Zendesk',
  'Jira',
  'Asana',
  'Xero',
  'Tiny ERP',
  'Bling',
  'Nuvemshop',
];

/* ============================================================
   Multi-select com busca
   ============================================================ */

const SystemMultiSelect = ({
  selected,
  onChange,
  placeholder,
}: {
  selected: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = INTEGRATED_SYSTEMS.filter((s) => s.toLowerCase().includes(query.toLowerCase()));

  const toggle = (item: string) => {
    onChange(selected.includes(item) ? selected.filter((s) => s !== item) : [...selected, item]);
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Campo visual */}
      <div
        onClick={() => setOpen(!open)}
        className={`w-full border rounded-lg px-3 py-2 text-[14px] cursor-pointer transition-colors min-h-[42px] flex flex-wrap items-center gap-1.5 ${
          open ? 'border-[#8B5CF6]' : 'border-gray-200'
        }`}
      >
        {selected.length === 0 && <span className="text-[#b0bac6]">{placeholder}</span>}
        {selected.map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-1 bg-[#8B5CF6]/10 text-[#8B5CF6] text-[12px] font-medium rounded-md px-2 py-0.5"
          >
            {s}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggle(s);
              }}
              className="hover:text-[#6E71F9]"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        <ChevronDown
          className={`w-4 h-4 text-[#7d8a9a] ml-auto flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          {/* Busca */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100">
            <Search className="w-4 h-4 text-[#7d8a9a] flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-[13px] text-[#061b31] placeholder:text-[#b0bac6] outline-none"
              placeholder="Buscar..."
              autoFocus
            />
          </div>
          {/* Lista */}
          <div className="max-h-[180px] overflow-y-auto">
            {filtered.length === 0 && <div className="px-3 py-2 text-[13px] text-[#7d8a9a]">Nenhum resultado</div>}
            {filtered.map((item) => {
              const isSelected = selected.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggle(item)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-[13px] text-left transition-colors hover:bg-gray-50 ${
                    isSelected ? 'text-[#8B5CF6] font-medium' : 'text-[#425466]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'bg-[#8B5CF6] border-[#8B5CF6]' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================
   Componente principal
   ============================================================ */

const OrientoPricing = () => {
  const { t, locale } = useT('pricing');

  const [isAnnual, setIsAnnual] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number | null>(null);
  const [formStep, setFormStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    empresa: '',
    ramo: '',
    faturamento: '',
    sistema: [] as string[],
    desafio: '',
    expectativa: '',
  });
  const [isMeeting, setIsMeeting] = useState(false);
  const [meetingDate, setMeetingDate] = useState<string | null>(null);
  const [meetingTime, setMeetingTime] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /* Opcoes dos selects do formulario - construidas a partir do i18n */
  const RAMOS = [t('ramo0'), t('ramo1'), t('ramo2'), t('ramo3'), t('ramo4'), t('ramo5'), t('ramo6')];
  const FATURAMENTOS = [
    t('faturamento0'),
    t('faturamento1'),
    t('faturamento2'),
    t('faturamento3'),
    t('faturamento4'),
    t('faturamento5'),
  ];
  const DESAFIOS = [t('desafio0'), t('desafio1'), t('desafio2'), t('desafio3'), t('desafio4')];
  const STEP_TITLES = [t('form_step0_title'), t('form_step1_title'), t('form_step2_title')];

  /* Dados dos planos - construidos a partir do i18n */
  const plans: Plan[] = [
    {
      name: t('plan0_name'),
      subtitle: t('plan0_subtitle'),
      monthlyPrice: parseInt(t('plan0_price_monthly')),
      annualPrice: parseInt(t('plan0_price_annual')),
      annualSavings: t('plan0_annual_savings'),
      priceLabel: t('price_suffix'),
      credits: t('plan0_credits'),
      creditsDetail: t('plan0_credits_detail'),
      features: [
        t('plan0_feature0'),
        t('plan0_feature1'),
        t('plan0_feature2'),
        t('plan0_feature3'),
        t('plan0_feature4'),
        t('plan0_feature5'),
        t('plan0_feature6'),
      ],
      cta: t('plan0_cta'),
      highlighted: false,
    },
    {
      name: t('plan1_name'),
      subtitle: t('plan1_subtitle'),
      monthlyPrice: parseInt(t('plan1_price_monthly')),
      annualPrice: parseInt(t('plan1_price_annual')),
      annualSavings: t('plan1_annual_savings'),
      priceLabel: t('price_suffix'),
      credits: t('plan1_credits'),
      creditsDetail: t('plan1_credits_detail'),
      features: [
        t('plan1_feature0'),
        t('plan1_feature1'),
        t('plan1_feature2'),
        t('plan1_feature3'),
        t('plan1_feature4'),
        t('plan1_feature5'),
        t('plan1_feature6'),
      ],
      cta: t('plan1_cta'),
      highlighted: true,
      badge: t('plan1_badge'),
    },
    {
      name: t('plan2_name'),
      subtitle: t('plan2_subtitle'),
      monthlyPrice: null,
      annualPrice: null,
      annualSavings: null,
      priceLabel: null,
      credits: null,
      creditsDetail: null,
      features: [
        t('plan2_feature0'),
        t('plan2_feature1'),
        t('plan2_feature2'),
        t('plan2_feature3'),
        t('plan2_feature4'),
        t('plan2_feature5'),
        t('plan2_feature6'),
      ],
      cta: t('plan2_cta'),
      highlighted: false,
    },
  ];

  /* Dados da comparacao "Fazer sozinho" */
  const sozinhoItems = [
    { label: t('comparison0_label'), value: t('comparison0_value') },
    { label: t('comparison1_label'), value: t('comparison1_value') },
    { label: t('comparison2_label'), value: t('comparison2_value') },
    { label: t('comparison3_label'), value: t('comparison3_value') },
    { label: t('comparison4_label'), value: t('comparison4_value') },
    { label: t('comparison5_label'), value: t('comparison5_value') },
  ];

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const closeForm = () => {
    setSelectedPlan(null);
    setSelectedPlanIndex(null);
    setIsMeeting(false);
    setMeetingDate(null);
    setMeetingTime(null);
    setCheckoutLoading(false);
    setFormStep(0);
    setDirection(1);
    setFormData({
      nome: '',
      whatsapp: '',
      empresa: '',
      ramo: '',
      faturamento: '',
      sistema: [],
      desafio: '',
      expectativa: '',
    });
  };

  const totalSteps = isMeeting ? 4 : 3;
  const lastStep = totalSteps - 1;

  const nextStep = () => {
    // Step 3 (agenda) nao tem campos required no form
    if (formStep < 3 && !formRef.current?.reportValidity()) return;
    setDirection(1);
    setFormStep((s) => Math.min(s + 1, lastStep));
  };

  const prevStep = () => {
    setDirection(-1);
    setFormStep((s) => Math.max(s - 1, 0));
  };

  const PLAN_META: Record<string, { planName: string; credits: number }> = {
    '0': { planName: 'data_ai_starter', credits: 2400 },
    '1': { planName: 'data_ai_pro', credits: 4800 },
  };

  const handleCheckout = async () => {
    if (selectedPlanIndex === null) return;
    const prices = STRIPE_PRICES[String(selectedPlanIndex)];
    const meta = PLAN_META[String(selectedPlanIndex)];
    if (!prices || !meta) return;

    setCheckoutLoading(true);
    try {
      const priceId = isAnnual ? prices.annual : prices.monthly;
      const res = await fetch(`${SUPABASE_URL}/functions/v1/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          priceId,
          planName: meta.planName,
          credits: meta.credits,
          billing: isAnnual ? 'annual' : 'monthly',
          leadData: {
            nome: formData.nome,
            whatsapp: formData.whatsapp,
            empresa: formData.empresa,
            ramo: formData.ramo,
            faturamento: formData.faturamento,
            sistema: formData.sistema,
            desafio: formData.desafio,
          },
          successUrl: `${window.location.origin}/oriento?success=true`,
          cancelUrl: `${window.location.origin}/oriento?canceled=true`,
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error('Stripe error:', data.error);
        setCheckoutLoading(false);
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setCheckoutLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Lead:', { plano: selectedPlan, reuniao_data: meetingDate, reuniao_hora: meetingTime, ...formData });

    // Essencial/Avancado: redirecionar ao Stripe Checkout
    if (selectedPlanIndex !== null && STRIPE_PRICES[String(selectedPlanIndex)]) {
      await handleCheckout();
    } else {
      // Enterprise: apenas registra o lead
      closeForm();
    }
  };

  return (
    <>
      <style>{pricingStyles}</style>
      <section id="pricing" className="bg-white py-20 md:py-28">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* ========== ANCORA DE VALOR ========== */}
          <AnimatedSection>
            <div className="text-center mb-14 max-w-[640px] mx-auto">
              <h2
                className="font-aldrich leading-[1.2] tracking-[-0.64px]"
                style={{ fontSize: 'clamp(26px, 4vw, 32px)', fontWeight: 300 }}
              >
                <span className="text-[#061b31]">{t('section_title')}</span>
              </h2>
            </div>
          </AnimatedSection>

          {/* Ancora de valor — Fazer sozinho */}
          <AnimatedSection delay={0.08}>
            <div className="rounded-2xl bg-[#f8f8f8] p-5 sm:p-7 md:p-8 max-w-[540px] mx-auto mb-16">
              <div className="flex items-center gap-2.5 mb-7">
                <div className="w-8 h-8 rounded-full bg-[#fee2e2] flex items-center justify-center">
                  <Minus className="w-4 h-4 text-[#dc2626]" />
                </div>
                <h3 className="font-aldrich text-[16px] text-[#7d8a9a] tracking-wider uppercase">
                  {t('comparison_title')}
                </h3>
              </div>
              <ul className="space-y-4 mb-7">
                {sozinhoItems.map((item) => (
                  <li key={item.label} className="flex items-center gap-3">
                    <X className="w-3.5 h-3.5 text-[#dc2626]/40 flex-shrink-0" />
                    <span className="text-[14px] text-[#7d8a9a] flex-1">{item.label}</span>
                    <span className="text-[14px] text-[#94444d] font-medium whitespace-nowrap">{item.value}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-200 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[14px] text-[#7d8a9a]">{t('total_estimated_label')}</span>
                  <span className="font-aldrich text-[20px] sm:text-[24px] text-[#94444d] line-through decoration-[#dc2626]/30">
                    {t('total_estimated_value')}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* ========== TOGGLE MENSAL / ANUAL ========== */}
          <AnimatedSection>
            <div className="flex justify-center mb-12">
              <div className="bg-gray-100 rounded-full p-1 flex">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`text-[13px] sm:text-[14px] font-medium px-4 sm:px-5 py-2.5 rounded-full transition-all ${
                    !isAnnual ? 'bg-white shadow-sm text-[#061b31]' : 'text-[#7d8a9a] hover:text-[#586a80]'
                  }`}
                >
                  {t('toggle_monthly')}
                </button>
                <button
                  onClick={() => setIsAnnual(true)}
                  className={`text-[13px] sm:text-[14px] font-medium px-4 sm:px-5 py-2.5 rounded-full transition-all ${
                    isAnnual ? 'bg-white shadow-sm text-[#061b31]' : 'text-[#7d8a9a] hover:text-[#586a80]'
                  }`}
                >
                  {t('toggle_annual')}
                </button>
              </div>
            </div>
          </AnimatedSection>

          {/* ========== CARDS DE PLANOS ========== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {plans.map((plan, index) => (
              <AnimatedSection key={plan.name} delay={index * 0.08} className="h-full">
                <div
                  className={`relative h-full rounded-2xl p-6 sm:p-8 flex flex-col ${
                    plan.highlighted ? 'bg-white border-2 border-[#8B5CF6]' : 'bg-white border border-gray-200'
                  }`}
                  style={plan.highlighted ? { animation: 'pricingGlow 3s ease-in-out infinite' } : undefined}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="text-[12px] font-medium text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] rounded-full px-4 py-1 whitespace-nowrap">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Nome + subtitulo */}
                  <h3 className="font-aldrich text-[18px] text-[#061b31] mb-1">{plan.name}</h3>
                  <p className="text-[13px] text-[#8898a9] mb-5">{plan.subtitle}</p>

                  {/* Preco com slot machine */}
                  <div className="mb-4">
                    {plan.monthlyPrice !== null ? (
                      <>
                        <div className="flex items-baseline overflow-hidden">
                          <span className="font-aldrich text-[30px] sm:text-[40px] text-[#061b31] leading-none flex items-baseline">
                            {t('price_prefix')}&nbsp;
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={isAnnual ? 'annual' : 'monthly'}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="inline-block"
                              >
                                {formatPrice(isAnnual ? plan.annualPrice! : plan.monthlyPrice, locale)}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                          <span className="text-[16px] text-[#7d8a9a] ml-1">{plan.priceLabel}</span>
                        </div>
                        <AnimatePresence>
                          {isAnnual && plan.annualSavings && (
                            <motion.span
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-[13px] text-[#10b981] font-medium mt-1 block overflow-hidden"
                            >
                              {plan.annualSavings}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <span className="font-aldrich text-[30px] sm:text-[40px] text-[#061b31] leading-none">
                        {t('price_custom')}
                      </span>
                    )}
                  </div>

                  {/* Creditos destaque */}
                  {plan.credits && (
                    <div className="mb-6">
                      <span className="inline-block text-[14px] font-medium text-[#8B5CF6] bg-[#8B5CF6]/8 rounded-full px-4 py-1.5">
                        {plan.credits}
                      </span>
                      <p className="text-[12px] text-[#8898a9] mt-2 leading-relaxed">{plan.creditsDetail}</p>
                    </div>
                  )}

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                        <span className="text-[14px] text-[#425466]">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => {
                      setSelectedPlan(plan.name);
                      setSelectedPlanIndex(index);
                    }}
                    className={`w-full text-center inline-flex items-center justify-center text-[15px] font-normal rounded-[4px] px-5 py-3 transition-opacity mt-auto ${
                      plan.highlighted
                        ? 'text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90'
                        : 'text-[#061b31] bg-white border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* ========== CTA AGENDAR REUNIAO ========== */}
          <AnimatedSection delay={0.15}>
            <div className="mt-16 text-center">
              <p className="text-[15px] text-[#7d8a9a] mb-4">{t('meeting_text')}</p>
              <button
                onClick={() => {
                  setSelectedPlan('Reunião');
                  setSelectedPlanIndex(null);
                  setIsMeeting(true);
                }}
                className="inline-flex items-center justify-center text-[15px] font-normal text-[#061b31] bg-white border border-gray-300 hover:bg-gray-50 rounded-[4px] px-6 py-3 transition-colors"
              >
                {t('meeting_cta')}
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ========== POPUP FORMULARIO MULTI-STEP ========== */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
            onClick={closeForm}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className={`bg-white rounded-2xl p-8 w-full relative overflow-hidden ${formStep === 3 ? 'max-w-[640px]' : 'max-w-[440px]'}`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Fechar */}
              <button
                onClick={closeForm}
                className="absolute top-4 right-4 text-[#7d8a9a] hover:text-[#061b31] transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Barra de progresso */}
              <div className="h-1 bg-gray-100 rounded-full mb-6 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED]"
                  animate={{ width: `${((formStep + 1) / totalSteps) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Header */}
              <p className="text-[12px] text-[#8B5CF6] font-medium uppercase tracking-wider mb-1">
                {isMeeting ? (
                  t('meeting_cta')
                ) : (
                  <>
                    {t('form_plan_label')} {selectedPlan}
                  </>
                )}{' '}
                — {t('form_step_label')} {formStep + 1} {t('form_step_of')} {totalSteps}
              </p>
              <h3 className="font-aldrich text-[20px] text-[#061b31] mb-6">
                {formStep < 3 ? STEP_TITLES[formStep] : t('meeting_step_title')}
              </h3>

              {/* Formulario */}
              <form ref={formRef} onSubmit={handleSubmit}>
                <AnimatePresence mode="wait" custom={direction}>
                  {/* Passo 1 — Sobre voce */}
                  {formStep === 0 && (
                    <motion.div
                      key="step0"
                      custom={direction}
                      initial={{ x: direction * 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: direction * -60, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_name_label')}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.nome}
                          onChange={(e) => updateField('nome', e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] placeholder:text-[#b0bac6] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                          placeholder={t('form_name_placeholder')}
                        />
                      </div>
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_whatsapp_label')}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.whatsapp}
                          onChange={(e) => updateField('whatsapp', e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] placeholder:text-[#b0bac6] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                          placeholder={t('form_whatsapp_placeholder')}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Passo 2 — Sobre a empresa */}
                  {formStep === 1 && (
                    <motion.div
                      key="step1"
                      custom={direction}
                      initial={{ x: direction * 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: direction * -60, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_company_label')}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.empresa}
                          onChange={(e) => updateField('empresa', e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] placeholder:text-[#b0bac6] focus:outline-none focus:border-[#8B5CF6] transition-colors"
                          placeholder={t('form_company_placeholder')}
                        />
                      </div>
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_segment_label')}
                        </label>
                        <div className="relative">
                          <select
                            required
                            value={formData.ramo}
                            onChange={(e) => updateField('ramo', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] focus:outline-none focus:border-[#8B5CF6] transition-colors appearance-none bg-white"
                          >
                            <option value="" disabled>
                              {t('form_segment_placeholder')}
                            </option>
                            {RAMOS.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7d8a9a] pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_revenue_label')}
                        </label>
                        <div className="relative">
                          <select
                            required
                            value={formData.faturamento}
                            onChange={(e) => updateField('faturamento', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] focus:outline-none focus:border-[#8B5CF6] transition-colors appearance-none bg-white"
                          >
                            <option value="" disabled>
                              {t('form_revenue_placeholder')}
                            </option>
                            {FATURAMENTOS.map((f) => (
                              <option key={f} value={f}>
                                {f}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7d8a9a] pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_system_label')}
                        </label>
                        <SystemMultiSelect
                          selected={formData.sistema}
                          onChange={(v) => setFormData((prev) => ({ ...prev, sistema: v }))}
                          placeholder={t('form_system_placeholder')}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Passo 3 — O que busca */}
                  {formStep === 2 && (
                    <motion.div
                      key="step2"
                      custom={direction}
                      initial={{ x: direction * 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: direction * -60, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_challenge_label')}
                        </label>
                        <div className="relative">
                          <select
                            required
                            value={formData.desafio}
                            onChange={(e) => updateField('desafio', e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] focus:outline-none focus:border-[#8B5CF6] transition-colors appearance-none bg-white"
                          >
                            <option value="" disabled>
                              {t('form_challenge_placeholder')}
                            </option>
                            {DESAFIOS.map((d) => (
                              <option key={d} value={d}>
                                {d}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7d8a9a] pointer-events-none" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[13px] text-[#425466] font-medium block mb-1.5">
                          {t('form_expectation_label')}
                        </label>
                        <textarea
                          value={formData.expectativa}
                          onChange={(e) => updateField('expectativa', e.target.value)}
                          rows={3}
                          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-[14px] text-[#061b31] placeholder:text-[#b0bac6] focus:outline-none focus:border-[#8B5CF6] transition-colors resize-none"
                          placeholder={t('form_expectation_placeholder')}
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Passo 4 — Agenda (somente reuniao) */}
                  {formStep === 3 && isMeeting && (
                    <motion.div
                      key="step3"
                      custom={direction}
                      initial={{ x: direction * 60, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: direction * -60, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <MeetingScheduler
                        onSelectSlot={(date, time) => {
                          setMeetingDate(date);
                          setMeetingTime(time);
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Botoes navegacao */}
                <div className="flex items-center gap-3 mt-6">
                  {formStep > 0 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="text-[14px] text-[#7d8a9a] hover:text-[#061b31] transition-colors"
                    >
                      {t('form_btn_back')}
                    </button>
                  )}
                  <div className="flex-1" />
                  {formStep < lastStep ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={formStep === 3 && (!meetingDate || !meetingTime)}
                      className="inline-flex items-center justify-center text-[15px] font-normal text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90 rounded-[4px] px-6 py-2.5 transition-opacity disabled:opacity-50"
                    >
                      {t('form_btn_next')}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={checkoutLoading || (isMeeting && (!meetingDate || !meetingTime))}
                      className="inline-flex items-center justify-center text-[15px] font-normal text-white bg-gradient-to-r from-[#6E71F9] via-[#8B5CF6] to-[#7C3AED] hover:opacity-90 rounded-[4px] px-6 py-2.5 transition-opacity disabled:opacity-50"
                    >
                      {checkoutLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : t('form_btn_submit')}
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default OrientoPricing;
