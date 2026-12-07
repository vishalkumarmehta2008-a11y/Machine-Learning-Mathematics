export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語' },
  { code: 'zh-CN', label: 'Chinese', nativeLabel: '中文' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português' },
];

export interface UiStrings {
  clearAllLines: string;
  exportHtml: string;
  definition: string;
  roleInML: string;
  mathWorking: string;
  interactiveVisual: string;
  realLifeExample: string;
  pythonImplementation: string;
  aiLibraryUseCases: string;
  useCaseQuestion: string;
  allLibraries: string;
  copyLibraryCode: string;
  endToEndUseCase: string;
  quickRecap: string;
  copyCode: string;
  copied: string;
  activeLines: string;
  clickToTraceHint: string;
  expectedOutput: string;
  givenParameters: string;
  epochBreakdown: string;
  finalConclusion: string;
  weightsAndBiases: string;
  matrixTitle: string;
}

const DICT: Record<string, UiStrings> = {
  en: {
    clearAllLines: 'Clear All Lines',
    exportHtml: 'Export HTML',
    definition: '1. Definition',
    roleInML: '2. Role in Machine Learning',
    mathWorking: '3. Step-by-Step Mathematical Working & Formula',
    interactiveVisual: 'Interactive 2D / 3D Visualization',
    realLifeExample: '4. Real-Life Machine Learning Example & Full Solution',
    pythonImplementation: '5. Python Implementation (Example-Specific)',
    aiLibraryUseCases: 'Applied AI / ML Library Use Cases (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'Production ML Use-Case Question',
    allLibraries: 'All Libraries',
    copyLibraryCode: 'Copy Code',
    endToEndUseCase: 'Use Case — End-to-End Real ML Pipeline',
    quickRecap: '6. Quick Recap',
    copyCode: 'Copy Python',
    copied: 'Copied',
    activeLines: 'Active traces',
    clickToTraceHint: 'Click any formula term, matrix entry, or calculation step to draw dependency lines.',
    expectedOutput: 'Verified Output',
    givenParameters: 'Given Parameters & Input Matrices',
    epochBreakdown: '4-Epoch Iterative Breakdown (Full Formulas Rewritten Each Epoch)',
    finalConclusion: 'Final Verified Result',
    weightsAndBiases: 'Layer Weights & Bias (All Weights Distinct)',
    matrixTitle: '4×5 Unique Input Matrix',
  },
  es: {
    clearAllLines: 'Borrar Todas las Líneas',
    exportHtml: 'Exportar HTML',
    definition: '1. Definición',
    roleInML: '2. Rol en Aprendizaje Automático',
    mathWorking: '3. Desarrollo Matemático Paso a Paso y Fórmula',
    interactiveVisual: 'Visualización Interactiva 2D / 3D',
    realLifeExample: '4. Ejemplo Real de ML y Solución Completa',
    pythonImplementation: '5. Implementación en Python (Específica del Ejemplo)',
    aiLibraryUseCases: 'Casos de Uso en Librerías IA/ML (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'Pregunta de Caso de Uso ML',
    allLibraries: 'Todas las Librerías',
    copyLibraryCode: 'Copiar Código',
    endToEndUseCase: 'Caso de Uso — Pipeline Real de ML',
    quickRecap: '6. Resumen Rápido',
    copyCode: 'Copiar Python',
    copied: 'Copiado',
    activeLines: 'Trazos activos',
    clickToTraceHint: 'Haz clic en cualquier término, celda de matriz o paso para trazar líneas de dependencia.',
    expectedOutput: 'Salida Verificada',
    givenParameters: 'Parámetros Dados y Matrices de Entrada',
    epochBreakdown: 'Desglose Iterativo de 4 Épocas',
    finalConclusion: 'Resultado Final Verificado',
    weightsAndBiases: 'Pesos y Sesgo de Capa',
    matrixTitle: 'Matriz Única 4×5',
  },
  fr: {
    clearAllLines: 'Effacer Toutes les Lignes',
    exportHtml: 'Exporter HTML',
    definition: '1. Définition',
    roleInML: '2. Rôle en Apprentissage Automatique',
    mathWorking: '3. Développement Mathématique Étape par Étape',
    interactiveVisual: 'Visualisation Interactive 2D / 3D',
    realLifeExample: '4. Exemple Réel de ML et Solution Complète',
    pythonImplementation: '5. Implémentation Python (Spécifique)',
    aiLibraryUseCases: 'Cas d’Usage Bibliothèques IA/ML (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'Question Cas d’Usage ML',
    allLibraries: 'Toutes',
    copyLibraryCode: 'Copier Code',
    endToEndUseCase: 'Cas d’Usage — Pipeline ML Complet',
    quickRecap: '6. Récapitulatif Rapide',
    copyCode: 'Copier Python',
    copied: 'Copié',
    activeLines: 'Tracés actifs',
    clickToTraceHint: 'Cliquez sur un terme, une cellule ou une étape pour tracer les dépendances.',
    expectedOutput: 'Sortie Vérifiée',
    givenParameters: 'Paramètres et Matrices d’Entrée',
    epochBreakdown: 'Itérations sur 4 Époques',
    finalConclusion: 'Résultat Final Vérifié',
    weightsAndBiases: 'Poids et Biais de Couche',
    matrixTitle: 'Matrice Unique 4×5',
  },
  de: {
    clearAllLines: 'Alle Linien Löschen',
    exportHtml: 'HTML Exportieren',
    definition: '1. Definition',
    roleInML: '2. Rolle im Maschinellen Lernen',
    mathWorking: '3. Schrittweise Herleitung & Formel',
    interactiveVisual: 'Interaktive 2D / 3D Visualisierung',
    realLifeExample: '4. Reales ML-Beispiel & Vollständige Lösung',
    pythonImplementation: '5. Python-Implementierung',
    aiLibraryUseCases: 'Praxisfälle in KI/ML-Bibliotheken (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'ML-Anwendungsfall & Fragestellung',
    allLibraries: 'Alle Bibliotheken',
    copyLibraryCode: 'Code Kopieren',
    endToEndUseCase: 'Anwendungsfall — End-to-End ML-Pipeline',
    quickRecap: '6. Kurze Zusammenfassung',
    copyCode: 'Python Kopieren',
    copied: 'Kopiert',
    activeLines: 'Aktive Linien',
    clickToTraceHint: 'Klicken Sie auf einen Term, Matrixwert oder Schritt, um Abhängigkeitslinien zu zeichnen.',
    expectedOutput: 'Verifizierte Ausgabe',
    givenParameters: 'Gegebene Parameter & Eingabematrizen',
    epochBreakdown: '4-Epochen-Iteration',
    finalConclusion: 'Endergebnis',
    weightsAndBiases: 'Schichtgewichte & Bias',
    matrixTitle: 'Eindeutige 4×5-Matrix',
  },
  hi: {
    clearAllLines: 'सभी रेखाएँ साफ़ करें',
    exportHtml: 'HTML निर्यात करें',
    definition: '1. परिभाषा',
    roleInML: '2. मशीन लर्निंग में भूमिका',
    mathWorking: '3. चरण-दर-चरण गणितीय सूत्र एवं कार्यविधि',
    interactiveVisual: 'इंटरैक्टिव 2D / 3D विज़ुअलाइज़ेशन',
    realLifeExample: '4. वास्तविक ML उदाहरण एवं पूर्ण हल',
    pythonImplementation: '5. पायथन कार्यान्वयन',
    aiLibraryUseCases: 'AI / ML लाइब्रेरी उपयोग-केस (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'प्रोडक्शन ML उपयोग-केस प्रश्न',
    allLibraries: 'सभी लाइब्रेरीज़',
    copyLibraryCode: 'कोड कॉपी करें',
    endToEndUseCase: 'Use Case — पूर्ण ML मॉडल एवं लाइब्रेरी उपयोग',
    quickRecap: '6. त्वरित सारांश',
    copyCode: 'Python कॉपी करें',
    copied: 'कॉपी हो गया',
    activeLines: 'सक्रिय रेखाएँ',
    clickToTraceHint: 'निर्भरता रेखाएँ खींचने के लिए किसी भी सूत्र, मैट्रिक्स मान या चरण पर क्लिक करें।',
    expectedOutput: 'सत्यापित आउटपुट',
    givenParameters: 'दिए गए मान एवं इनपुट मैट्रिक्स',
    epochBreakdown: '4-एपोक पुनरावृत्त गणना',
    finalConclusion: 'अंतिम सत्यापित परिणाम',
    weightsAndBiases: 'लेयर वेट्स और बायस',
    matrixTitle: 'अद्वितीय 4×5 मैट्रिक्स',
  },
  ja: {
    clearAllLines: 'すべての線を消去',
    exportHtml: 'HTMLを書き出す',
    definition: '1. 定義',
    roleInML: '2. 機械学習における役割',
    mathWorking: '3. ステップごとの数式展開',
    interactiveVisual: 'インタラクティブ 2D / 3D 可視化',
    realLifeExample: '4. 実践的な機械学習の例と完全な解答',
    pythonImplementation: '5. Python 実装',
    aiLibraryUseCases: 'AI/ML ライブラリ実践ユースケース (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'ML ユースケース問題',
    allLibraries: 'すべて表示',
    copyLibraryCode: 'コードをコピー',
    endToEndUseCase: 'ユースケース — エンドツーエンド ML 実装',
    quickRecap: '6. クイックまとめ',
    copyCode: 'Pythonをコピー',
    copied: 'コピー済み',
    activeLines: 'アクティブな線',
    clickToTraceHint: '数式の項・行列要素・計算ステップをクリックすると依存関係の線が描画されます。',
    expectedOutput: '検証済み出力',
    givenParameters: '与えられたパラメータと入力行列',
    epochBreakdown: '4エポック反復計算',
    finalConclusion: '最終結果',
    weightsAndBiases: '重みとバイアス',
    matrixTitle: '固有値を持つ 4×5 行列',
  },
  'zh-CN': {
    clearAllLines: '清除所有连线',
    exportHtml: '导出 HTML',
    definition: '1. 定义',
    roleInML: '2. 在机器学习中的作用',
    mathWorking: '3. 逐步数学推导与公式',
    interactiveVisual: '交互式 2D / 3D 可视化',
    realLifeExample: '4. 真实机器学习案例与完整求解',
    pythonImplementation: '5. Python 代码实现',
    aiLibraryUseCases: 'AI / ML 框架实战用例 (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'ML 实战用例问题',
    allLibraries: '全部框架',
    copyLibraryCode: '复制代码',
    endToEndUseCase: '实际用例 — 端到端机器学习实战代码',
    quickRecap: '6. 核心要点回顾',
    copyCode: '复制 Python',
    copied: '已复制',
    activeLines: '当前连线',
    clickToTraceHint: '点击任意公式项、矩阵元素或计算步骤即可绘制依赖连线。',
    expectedOutput: '验证输出',
    givenParameters: '已知参数与输入矩阵',
    epochBreakdown: '4 轮迭代完整推导',
    finalConclusion: '最终验证结果',
    weightsAndBiases: '网络层权重与偏置',
    matrixTitle: '唯一数值 4×5 矩阵',
  },
  ar: {
    clearAllLines: 'مسح جميع الخطوط',
    exportHtml: 'تصدير HTML',
    definition: '1. التعريف',
    roleInML: '2. الدور في تعلم الآلة',
    mathWorking: '3. الشرح الرياضي خطوة بخطوة والصيغة',
    interactiveVisual: 'تصور تفاعلي ثنائي وثلاثي الأبعاد',
    realLifeExample: '4. مثال عملي في تعلم الآلة والحل الكامل',
    pythonImplementation: '5. تطبيق بايثون',
    aiLibraryUseCases: 'حالات استخدام مكتبات الذكاء الاصطناعي (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'سؤال حالة الاستخدام العملي',
    allLibraries: 'جميع المكتبات',
    copyLibraryCode: 'نسخ الكود',
    endToEndUseCase: 'حالة الاستخدام — تطبيق متكامل لنموذج تعلم الآلة',
    quickRecap: '6. ملخص سريع',
    copyCode: 'نسخ بايثون',
    copied: 'تم النسخ',
    activeLines: 'الخطوط النشطة',
    clickToTraceHint: 'انقر فوق أي حد رياضي أو عنصر مصفوفة لرسم خطوط التبعية.',
    expectedOutput: 'المخرجات المتحقق منها',
    givenParameters: 'المعطيات ومصفوفات الإدخال',
    epochBreakdown: 'تحليل 4 دورات تكرارية',
    finalConclusion: 'النتيجة النهائية',
    weightsAndBiases: 'الأوزان والانحياز',
    matrixTitle: 'مصفوفة فريدة 4×5',
  },
  pt: {
    clearAllLines: 'Limpar Todas as Linhas',
    exportHtml: 'Exportar HTML',
    definition: '1. Definição',
    roleInML: '2. Papel no Aprendizado de Máquina',
    mathWorking: '3. Desenvolvimento Matemático Passo a Passo',
    interactiveVisual: 'Visualização Interativa 2D / 3D',
    realLifeExample: '4. Exemplo Real de ML e Solução Completa',
    pythonImplementation: '5. Implementação em Python',
    aiLibraryUseCases: 'Casos de Uso em Bibliotecas IA/ML (PyTorch · TensorFlow · Scikit-Learn)',
    useCaseQuestion: 'Questão de Caso de Uso ML',
    allLibraries: 'Todas as Bibliotecas',
    copyLibraryCode: 'Copiar Código',
    endToEndUseCase: 'Caso de Uso — Pipeline Real de ML',
    quickRecap: '6. Resumo Rápido',
    copyCode: 'Copiar Python',
    copied: 'Copiado',
    activeLines: 'Traços ativos',
    clickToTraceHint: 'Clique em qualquer termo, elemento da matriz ou passo para traçar linhas de dependência.',
    expectedOutput: 'Saída Verificada',
    givenParameters: 'Parâmetros e Matrizes de Entrada',
    epochBreakdown: 'Detalhamento em 4 Épocas',
    finalConclusion: 'Resultado Final Verificado',
    weightsAndBiases: 'Pesos e Viés da Camada',
    matrixTitle: 'Matriz Única 4×5',
  },
};

export function getUiStrings(langCode: string): UiStrings {
  return DICT[langCode] ?? DICT.en;
}

export function triggerGoogleTranslate(langCode: string): void {
  try {
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo) {
      combo.value = langCode === 'en' ? '' : langCode;
      combo.dispatchEvent(new Event('change'));
    }
    if (langCode === 'en') {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } else {
      document.cookie = `googtrans=/en/${langCode}; path=/;`;
    }
  } catch {
    // Ignore if Google Translate widget script is blocked in offline/sandbox mode
  }
}
