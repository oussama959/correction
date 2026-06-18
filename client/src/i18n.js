import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  en: {
    translation: {
      welcome: "Welcome to Grammatical",
      hello: "Hello",
      TopHeadline:
        "Discover Grammatical, the multilingual proofreader optimized with AI.",
      TopParagraph:
        "This advanced technology improves the structure of your sentences by real time, for a professional and convincing result, without errors or major problems.",
      Correction: "Correct",
      TypeHere: "Type here",
      TotalCharacters: "Total Characters",
      Remaining: "Remaining",
      Search: "Search",
      QuickMenu: "QUICK MENU",
      Conjugaison: "Conjugation",
      Grammaire: "Grammar",
      Vocabulaire: "Vocabulary",
      Orthographe: "Spelling",
      Settings: "SETTINGS",
      AboutUs: "About us",
      ModeSombre: "Dark Mode",
      LogOut: "Log out",
      HelpCenter: {
        Title: "Help Center",
        Paragraph:
          "Having trouble in Grammatical, please contact us from for more questions.",
        ParagraphAdmin: "Manage comments and requests",
        ButtonText: "Go to help Center",
        ButtonTextAdmin: "Examine",
      },
      Verb: "Verb",
      Conjugaison: "Conjugaison",
    },
  },
  fr: {
    translation: {
      welcome: "Bienvenue à Grammatical",
      hello: "Salut",
      TopHeadline:
        "Découvrez Grammatical, le correcteur multilingue optimisé grâce à l'IA.",
      TopParagraph:
        "Cette technologie avancée améliore la structure de vos phrases en en temps réel, pour un résultat professionnel et convaincant, sans erreurs ou problèmes majeurs.",
      Correction: "Corriger",
      TypeHere: "Taper ici",
      TotalCharacters: "Caractères totaux",
      Remaining: "Restante",
      Search: "Rechercher",
      QuickMenu: "MENU RAPIDE",
      Conjugaison: "Conjugaison",
      Grammaire: "Grammaire",
      Vocabulaire: "Vocabulaire",
      Orthographe: "Orthographe",
      Settings: "PARAMÈTRES",
      AboutUs: "À propos de nous",
      ModeSombre: "Mode Sombre",
      LogOut: "Se déconnecter",
      HelpCenter: {
        Title: "Centre d'aide",
        Paragraph: "Si vous rencontrez des problèmes  ",
        ParagraphAdmin: "Gérer les commentaires et les réclamations",
        ButtonText: "Contactez-nous",
        ButtonTextAdmin: "Examiner",
      },
      Verb: "Verbe",
      Conjugaison: "Conjugaison",
    },
  },
  ar: {
    translation: {
      welcome: "مرحبا بكم في Grammatical",
      hello: "مرحبًا",
      TopHeadline:
        "اكتشف Grammatical ، المصحح اللغوي متعدد اللغات المحسن باستخدام AI.",
      TopParagraph:
        "تعمل هذه التقنية المتقدمة على تحسين بنية جملك في الوقت الفعلي ، للحصول على نتيجة احترافية ومقنعة ، دون أخطاء أو مشاكل كبيرة.",
      Correction: "تصحيح",
      TypeHere: "أكتب هنا",
      TotalCharacters: "مجموع الأحرف",
      Remaining: "متبقي",
      Search: "بحث",
      QuickMenu: "القائمة السريعة",
      Conjugaison: "التصريف",
      Grammaire: "قواعد",
      Vocabulaire: "مفردات",
      Orthographe: "تهجئة",
      Settings: "إعدادات",
      AboutUs: "معلومات عنا",
      ModeSombre: "الوضع المظلم",
      LogOut: "تسجيل خروج",
      HelpCenter: {
        Title: "مركز المساعدة",
        Paragraph:
          "إذا كانت لديك مشكلات نحوية ، فيرجى الاتصال بنا لمزيد من الأسئلة.",
        ParagraphAdmin: "إدارة التعليقات والشكاوى",
        ButtonText: "قم بالوصول إلى مركز المساعدة",
        ButtonTextAdmin: "فحص",
      },
      Verb: "الفعل",
      Conjugaison: "التصريف",
      Français : "فرنسي",
      Langue: "لغة",
      Anglais: "إنجليزي",
      Arabe: "عربي",
      Temps: "وقت",
      Présent: "الحاضر",
      Passé: "الماضي",
      composé: "",
      Futur: "المستقبل",
      Rechercher: "بحث",
      Je: "أنا",
      Tu: "أنت",
      Il: "هو",
      Elle: "هي",
      On: "",
      Nous: "نحن",
      Vous: "أنتم",
      Ils: "هم",
      Elles: "هن",
      Grammaire: "قواعد اللغة",
      Mot: "الكلمة",
      Type: "النوع",
      grammatical: "النحوي",
      Exemple: "مثال",
      Example: "مثال",
      TypeOrthographique: "نوع التهجئة",
      Orthographe: "التهجئة",
      Suggestion: "اقتراح",
      Misspelled: "الكلمات التي بها أخطاء إملائية",
      Words: "",
      Element: "العناصر",
      Form: "الشكل",
      Arabic: "عربي",
      English: "إنجليزي",
      Frensh: "فرنسي",
      Language: "اللغة",
      Not: "التحقق من قائمة الكلمات غير موجود",
      Found: "",
      List: "",
      Context: "الكلمة",
      Action: "الحدث",



    },
  },
};
i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: "fr", // language to use, more information here: https://www.i18next.com/overview/configuration-options#languages-namespaces-resources
    // you can use the i18n.changeLanguage function to change the language manually: https://www.i18next.com/overview/api#changelanguage
    // if you're using a language detector, do not define the lng option

    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
