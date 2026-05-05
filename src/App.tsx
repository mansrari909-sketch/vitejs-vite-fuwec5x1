import { useState } from 'react';

const CATEGORIES = [
  { id: 'image', label: '🎨 توليد صور', icon: '🖼️', color: '#FF6B35' },
  { id: 'content', label: '✍️ كتابة محتوى', icon: '📝', color: '#4ECDC4' },
  { id: 'code', label: '💻 برمجة', icon: '⌨️', color: '#45B7D1' },
  { id: 'marketing', label: '📣 تسويق', icon: '📊', color: '#96CEB4' },
  { id: 'business', label: '💼 أعمال', icon: '🏢', color: '#FFEAA7' },
  { id: 'video', label: '🎬 فيديو وسكريبت', icon: '🎥', color: '#DDA0DD' },
];

const QUESTIONS = {
  image: [
    {
      id: 'subject',
      label: 'ما الموضوع الرئيسي للصورة؟',
      placeholder: 'مثال: امرأة تجلس في مقهى باريسي',
    },
    {
      id: 'style',
      label: 'الأسلوب الفني',
      placeholder: 'مثال: فوتوغرافي واقعي، رسوم متحركة، زيت على قماش...',
    },
    {
      id: 'mood',
      label: 'المزاج أو الإحساس المطلوب',
      placeholder: 'مثال: دافئ، غامض، مبهج...',
    },
    {
      id: 'details',
      label: 'تفاصيل إضافية (ضوء، ألوان، خلفية)',
      placeholder: 'مثال: إضاءة ذهبية، خلفية ضبابية...',
    },
  ],
  content: [
    {
      id: 'topic',
      label: 'موضوع المحتوى',
      placeholder: 'مثال: فوائد التأمل الصباحي',
    },
    {
      id: 'audience',
      label: 'الجمهور المستهدف',
      placeholder: 'مثال: شباب مهتمون بالصحة النفسية',
    },
    {
      id: 'tone',
      label: 'نبرة الكتابة',
      placeholder: 'مثال: رسمي، ودي، إلهامي...',
    },
    {
      id: 'length',
      label: 'الطول والنوع',
      placeholder: 'مثال: مقال 800 كلمة، منشور إنستغرام، سلسلة تغريدات...',
    },
  ],
  code: [
    {
      id: 'goal',
      label: 'ما الذي تريد بناؤه؟',
      placeholder: 'مثال: موقع محفظة شخصية، تطبيق قائمة مهام...',
    },
    {
      id: 'tech',
      label: 'التقنيات المفضلة',
      placeholder: 'مثال: React، Python، Node.js...',
    },
    {
      id: 'level',
      label: 'مستوى التعقيد',
      placeholder: 'مثال: مبتدئ، متوسط، متقدم...',
    },
    {
      id: 'features',
      label: 'المميزات الأساسية',
      placeholder: 'مثال: تسجيل دخول، قاعدة بيانات، واجهة مستخدم...',
    },
  ],
  marketing: [
    {
      id: 'product',
      label: 'المنتج أو الخدمة',
      placeholder: 'مثال: تطبيق لياقة بدنية للنساء',
    },
    {
      id: 'goal',
      label: 'هدف الحملة',
      placeholder: 'مثال: زيادة المبيعات، جذب مشتركين جدد...',
    },
    {
      id: 'platform',
      label: 'المنصة المستهدفة',
      placeholder: 'مثال: إنستغرام، ليندن إن، إيميل...',
    },
    {
      id: 'audience',
      label: 'الجمهور المستهدف',
      placeholder: 'مثال: نساء 25-40 سنة مهتمات بالصحة...',
    },
  ],
  business: [
    {
      id: 'task',
      label: 'المهمة التجارية',
      placeholder: 'مثال: كتابة خطة عمل، تحليل منافسين...',
    },
    {
      id: 'industry',
      label: 'القطاع أو الصناعة',
      placeholder: 'مثال: تقنية، عقارات، تعليم...',
    },
    {
      id: 'context',
      label: 'السياق والمعلومات الإضافية',
      placeholder: 'مثال: شركة ناشئة بميزانية 50,000 دولار...',
    },
    {
      id: 'output',
      label: 'النتيجة المطلوبة',
      placeholder: 'مثال: تقرير، عرض تقديمي، جدول بيانات...',
    },
  ],
  video: [
    {
      id: 'topic',
      label: 'موضوع الفيديو',
      placeholder: 'مثال: شرح كيفية الاستثمار للمبتدئين',
    },
    {
      id: 'platform',
      label: 'المنصة',
      placeholder: 'مثال: يوتيوب، تيك توك، ريلز...',
    },
    {
      id: 'duration',
      label: 'المدة الزمنية',
      placeholder: 'مثال: 3 دقائق، 60 ثانية...',
    },
    {
      id: 'style',
      label: 'أسلوب السرد',
      placeholder: 'مثال: تعليمي، ترفيهي، قصصي، إخباري...',
    },
  ],
};

export default function PromptGenerator() {
  const [step, setStep] = useState('category');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [answers, setAnswers] = useState({});
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setAnswers({});
    setGeneratedPrompt('');
    setStep('questions');
  };

  const handleAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const buildSystemPrompt = () => {
    return `أنت خبير في كتابة البرومبتات الاحترافية للذكاء الاصطناعي. مهمتك هي توليد برومبت احترافي ومفصّل بناءً على المدخلات المقدمة.

قواعد البرومبت الاحترافي:
1. كن محدداً ودقيقاً في الوصف
2. استخدم كلمات مفتاحية قوية
3. حدد الأسلوب والنبرة والجمهور
4. أضف تفاصيل تقنية عند الحاجة
5. رتّب المعلومات بشكل منطقي
6. اجعل البرومبت جاهزاً للاستخدام الفوري

أجب فقط بالبرومبت الاحترافي الجاهز للاستخدام، بدون مقدمات أو شرح. اكتب البرومبت باللغة العربية والإنجليزية معاً إذا كانت الفئة تتطلب ذلك (مثل توليد الصور يحتاج إنجليزي).`;
  };

  const buildUserMessage = () => {
    const questions = QUESTIONS[selectedCategory.id];
    const categoryName = selectedCategory.label;
    let message = `أريد برومبت احترافي لفئة: ${categoryName}\n\nالمعلومات المقدمة:\n`;
    questions.forEach((q) => {
      const answer = answers[q.id];
      if (answer && answer.trim()) {
        message += `- ${q.label}: ${answer}\n`;
      }
    });
    message += `\nقم بتوليد برومبت احترافي متكامل يمكن استخدامه مباشرة.`;
    return message;
  };

  const generatePrompt = async () => {
    const questions = QUESTIONS[selectedCategory.id];
    const filledAnswers = questions.filter((q) => answers[q.id]?.trim());
    if (filledAnswers.length < 2) {
      setError('يرجى ملء حقلين على الأقل للحصول على نتيجة جيدة');
      return;
    }
    setError('');
    setLoading(true);
    setGeneratedPrompt('');

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: buildSystemPrompt(),
          messages: [{ role: 'user', content: buildUserMessage() }],
        }),
      });

      const data = await response.json();
      const text = data.content?.map((i) => i.text || '').join('\n') || '';
      setGeneratedPrompt(text);
      setStep('result');
    } catch (err) {
      setError('حدث خطأ في توليد البرومبت. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reset = () => {
    setStep('category');
    setSelectedCategory(null);
    setAnswers({});
    setGeneratedPrompt('');
    setError('');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #0a0a0f 0%, #12121e 50%, #0d0d1a 100%)',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#e8e8f0',
        direction: 'rtl',
        padding: '20px',
      }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '40px',
          paddingTop: '20px',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #FF6B35, #F7C59F)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '42px',
            fontWeight: '900',
            letterSpacing: '-1px',
            marginBottom: '8px',
          }}
        >
          ⚡ مولّد البرومبت الذكي
        </div>
        <p style={{ color: '#8888aa', fontSize: '16px', margin: 0 }}>
          حوّل أفكارك إلى برومبتات احترافية في ثوانٍ
        </p>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        {/* STEP 1: Category Selection */}
        {step === 'category' && (
          <div>
            <h2
              style={{
                textAlign: 'center',
                color: '#ccccdd',
                marginBottom: '24px',
                fontSize: '20px',
              }}
            >
              اختر نوع البرومبت الذي تحتاجه
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
              }}
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat)}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid rgba(255,255,255,0.08)`,
                    borderRadius: '16px',
                    padding: '24px 20px',
                    cursor: 'pointer',
                    color: '#e8e8f0',
                    fontSize: '16px',
                    fontWeight: '600',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                    backdropFilter: 'blur(10px)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `rgba(255,255,255,0.09)`;
                    e.currentTarget.style.borderColor = cat.color;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor =
                      'rgba(255,255,255,0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>
                    {cat.icon}
                  </div>
                  <div>{cat.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Questions */}
        {step === 'questions' && selectedCategory && (
          <div>
            <button
              onClick={() => setStep('category')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#8888aa',
                cursor: 'pointer',
                fontSize: '14px',
                marginBottom: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              ← رجوع
            </button>

            <div
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding: '32px',
              }}
            >
              <h2
                style={{ marginBottom: '8px', fontSize: '22px', color: '#fff' }}
              >
                {selectedCategory.icon} {selectedCategory.label}
              </h2>
              <p
                style={{
                  color: '#8888aa',
                  marginBottom: '28px',
                  fontSize: '14px',
                }}
              >
                أجب على الأسئلة التالية للحصول على برومبت احترافي مخصص
              </p>

              {QUESTIONS[selectedCategory.id].map((q, i) => (
                <div key={q.id} style={{ marginBottom: '20px' }}>
                  <label
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontSize: '14px',
                      color: '#ccccdd',
                      fontWeight: '600',
                    }}
                  >
                    {i + 1}. {q.label}
                    {i < 2 && (
                      <span style={{ color: '#FF6B35', marginRight: '4px' }}>
                        *
                      </span>
                    )}
                  </label>
                  <input
                    type="text"
                    placeholder={q.placeholder}
                    value={answers[q.id] || ''}
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      padding: '12px 16px',
                      color: '#e8e8f0',
                      fontSize: '15px',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = selectedCategory.color)
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = 'rgba(255,255,255,0.12)')
                    }
                  />
                </div>
              ))}

              {error && (
                <div
                  style={{
                    background: 'rgba(255, 80, 80, 0.1)',
                    border: '1px solid rgba(255, 80, 80, 0.3)',
                    borderRadius: '10px',
                    padding: '12px 16px',
                    color: '#ff8080',
                    fontSize: '14px',
                    marginBottom: '16px',
                  }}
                >
                  ⚠️ {error}
                </div>
              )}

              <button
                onClick={generatePrompt}
                disabled={loading}
                style={{
                  width: '100%',
                  background: loading
                    ? 'rgba(255,107,53,0.4)'
                    : 'linear-gradient(135deg, #FF6B35, #ff8c5a)',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '16px',
                  color: '#fff',
                  fontSize: '17px',
                  fontWeight: '700',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  marginTop: '8px',
                  transition: 'all 0.2s',
                }}
              >
                {loading ? '⏳ جاري التوليد...' : '✨ ولّد البرومبت الاحترافي'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Result */}
        {step === 'result' && (
          <div>
            <div
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255, 107, 53, 0.3)',
                borderRadius: '20px',
                padding: '32px',
                marginBottom: '16px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '20px', color: '#fff' }}>
                  ✅ البرومبت الاحترافي جاهز
                </h2>
                <span
                  style={{
                    background: 'rgba(255,107,53,0.15)',
                    color: '#FF6B35',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600',
                  }}
                >
                  {selectedCategory?.label}
                </span>
              </div>

              <div
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '20px',
                  lineHeight: '1.8',
                  fontSize: '15px',
                  color: '#d0d0e8',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {generatedPrompt}
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button
                  onClick={copyToClipboard}
                  style={{
                    flex: 1,
                    background: copied
                      ? 'rgba(78, 205, 196, 0.2)'
                      : 'linear-gradient(135deg, #FF6B35, #ff8c5a)',
                    border: copied ? '1px solid #4ECDC4' : 'none',
                    borderRadius: '10px',
                    padding: '14px',
                    color: copied ? '#4ECDC4' : '#fff',
                    fontSize: '15px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                >
                  {copied ? '✅ تم النسخ!' : '📋 نسخ البرومبت'}
                </button>

                <button
                  onClick={() => setStep('questions')}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    padding: '14px',
                    color: '#ccccdd',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  🔄 توليد برومبت جديد
                </button>
              </div>
            </div>

            <button
              onClick={reset}
              style={{
                width: '100%',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                padding: '12px',
                color: '#8888aa',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              ← العودة لاختيار الفئة
            </button>
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '40px',
            color: '#555566',
            fontSize: '13px',
          }}
        >
          مولّد البرومبت الذكي — مدعوم بـ Claude AI
        </div>
      </div>
    </div>
  );
}
