"use strict";

(() => {
  const messages = {
    ar: {
      "site.title": "albane.xyz — استوديو ASCII",
      "site.description": "albane.xyz — حوّل صورك إلى فن ASCII مباشرة في المتصفح وصدّرها كنص أو صورة PNG.",
      "brand.home": "albane.xyz - الصفحة الرئيسية",
      "badge": "مجاني · مدعوم بالإعلانات",
      "language.label": "اللغة",
      "footer.nav": "روابط قانونية",
      "settings.label": "إعدادات التحويل",
      "settings.advanced": "خيارات إضافية",
      "upload.title": "اختار صورة أو جرّها هنا",
      "upload.hint": "PNG, JPG, WebP, GIF · أو لصق بـ Ctrl+V (حد 20MB)",
      "width.label": "العرض (أعمدة)",
      "preset.label": "نمط الرموز",
      "preset.classic": "كلاسيكي",
      "preset.detailed": "تفاصيل أكثر",
      "preset.blocks": "مربعات",
      "preset.simple": "بسيط",
      "preset.custom": "مخصص",
      "chars.label": "الرموز",
      "chars.hint": "غامق ← فاتح",
      "contrast.label": "التباين",
      "options.label": "خيارات",
      "invert.label": "عكس الألوان",
      "reset": "إعادة الضبط",
      "ad.label": "إعلان",
      "ad.aria": "موضع إعلاني",
      "ad.sidebar": "مكان مخصص لإعلان جانبي (300×250)",
      "result.title": "النتيجة",
      "empty.title": "ما كايناش صورة دابا",
      "empty.hint": "حمّل أو لصق صورة باش يبان التحويل مباشرة.",
      "status.ready": "واجد للبداية.",
      "copy": "نسخ النص",
      "download.txt": "تنزيل TXT",
      "download.png": "تنزيل PNG",
      "ad.banner": "مكان مخصص لبنر إعلاني أفقي",
      "footer.note": "albane.xyz — تحويل الصور إلى ASCII محلياً في المتصفح",
      "footer.privacy": "الخصوصية",
      "footer.terms": "الشروط",
      "legal.back": "العودة للأداة",
      "privacy.pageTitle": "سياسة الخصوصية — albane.xyz",
      "privacy.meta": "سياسة الخصوصية لموقع albane.xyz وأداة ASCII.",
      "privacy.heading": "سياسة الخصوصية",
      "privacy.updated": "آخر تحديث: 1 دجنبر 2026",
      "privacy.intro": "كنحترمو خصوصيتك. هاد الصفحة كتشرح شنو كيتعالج ملي كتستعمل أداة ASCII فـ albane.xyz.",
      "privacy.images.heading": "الصور اللي كتختار",
      "privacy.images.body": "الصور كتتقرا وتتحوّل محلياً داخل المتصفح ديالك. الموقع ما كيرفعهاش لخادم وما كيخزنهاش عندنا. ملي كتسد الصفحة، الرابط المؤقت للصورة كيتحيد.",
      "privacy.technical.heading": "المعلومات التقنية",
      "privacy.technical.body": "هاد النسخة ما كتطلبش منك حساب وما كتجمعش معلومات شخصية عبر أداة التحويل. المتصفح أو مزود الاستضافة يقدر يعالج معلومات تقنية ضرورية لتقديم الصفحة وحمايتها حسب سياساته الخاصة.",
      "privacy.ads.heading": "الإعلانات وملفات تعريف الارتباط",
      "privacy.ads.body": "كاينين مواضع مخصصة للإعلانات، ولكنها مجرد أماكن عرض فهاد النسخة وما كتحمّل حتى شبكة إعلانية خارجية. إلا تفعّلات الإعلانات مستقبلاً، مزود الإعلان يقدر يستعمل ملفات تعريف الارتباط أو تقنيات مشابهة لتقديم الإعلانات وقياسها، حسب الإعدادات والقوانين المعمول بها. غادي نحدّثو هاد السياسة ونضيفو معلومات المزود قبل تفعيلها.",
      "privacy.changes.heading": "روابط خارجية والتغييرات",
      "privacy.changes.body": "يمكن نحدّثو سياسة الخصوصية ملي تتبدل الخدمة أو المتطلبات القانونية. النسخة الجديدة غادي تبان فهاد الصفحة مع تاريخ آخر تحديث.",
      "privacy.contact.heading": "التواصل",
      "privacy.contact.body": "للاستفسارات المتعلقة بالخصوصية، تواصل مع مالك الموقع عبر وسيلة التواصل اللي منشورة فالموقع المستضيف.",
      "terms.pageTitle": "شروط الاستخدام — albane.xyz",
      "terms.meta": "شروط استخدام موقع albane.xyz وأداة ASCII.",
      "terms.heading": "شروط الاستخدام",
      "terms.updated": "آخر تحديث: 1 دجنبر 2026",
      "terms.intro": "باستعمالك موقع albane.xyz وأداة ASCII، كتوافق على هاد الشروط. إلا ما وافقتيش عليها، ما تستعملش الخدمة.",
      "terms.service.heading": "الخدمة",
      "terms.service.body": "الأداة كتسمح لك تحوّل الصور إلى نص ASCII وتحمّل النتيجة بصيغة TXT أو PNG. التحويل كيدوز فالمتصفح ديالك، والنتائج كتختلف حسب الصورة والمتصفح والإعدادات.",
      "terms.content.heading": "مسؤوليتك على المحتوى",
      "terms.content.body": "خاصك تكون عندك الحقوق أو الإذن اللازم لاستعمال الصور اللي كتختارها. ما تستعملش الأداة بطريقة كتخالف القانون أو حقوق الآخرين.",
      "terms.liability.heading": "التوفر وحدود المسؤولية",
      "terms.liability.body": "الخدمة مقدمة كما هي، بلا ضمان أنها غادي تبقى متوفرة بلا انقطاع أو أنها غادي تلائم كل استعمال. كنحاولو نخليوها خدامة، ولكن ما كنضمنوش خلوها من الأخطاء. استعمل النتائج اللي كتصدّرها على مسؤوليتك.",
      "terms.changes.heading": "التغييرات",
      "terms.changes.body": "يمكن نحدّثو هاد الشروط ملي تتغير الخدمة أو المتطلبات القانونية. استمرارك فاستعمال الأداة من بعد نشر التغييرات كيعني قبولك بالنسخة الجديدة.",
      "terms.contact.heading": "التواصل",
      "terms.contact.body": "لأي استفسار، تواصل مع مالك الموقع عبر وسيلة التواصل المنشورة فالموقع المستضيف.",
      "error.emptyChars": "دخل رمز واحد على الأقل.",
      "error.fileType": "اختار صورة PNG أو JPG أو WebP أو GIF أقل من 20MB.",
      "file.pasted": "صورة ملصوقة",
      "error.readImage": "ما قدرناش نقراو هاد الصورة.",
      "status.done": "النتيجة واجدة.",
      "status.copied": "تنسخات النتيجة.",
      "error.clipboard": "ما قدرناش نوصلو للحافظة؛ انسخ النص يدوياً من المعاينة.",
      "error.canvas": "ما قدرناش نوجد صورة PNG.",
      "error.png": "ما قدرناش نصدّرو صورة PNG.",
      "status.txtDownloaded": "تحمّل ملف TXT.",
      "status.pngDownloaded": "تحمّلت صورة PNG."
    },
    en: {
      "site.title": "albane.xyz — ASCII Studio",
      "site.description": "albane.xyz — Turn images into ASCII art in your browser and export them as text or PNG.",
      "brand.home": "albane.xyz - Home",
      "badge": "Free · Ad-supported",
      "language.label": "Language",
      "footer.nav": "Legal links",
      "settings.label": "Conversion settings",
      "settings.advanced": "More options",
      "upload.title": "Choose an image or drop it here",
      "upload.hint": "PNG, JPG, WebP, GIF · or paste with Ctrl+V (20MB max)",
      "width.label": "Width (columns)",
      "preset.label": "Character style",
      "preset.classic": "Classic",
      "preset.detailed": "Detailed",
      "preset.blocks": "Blocks",
      "preset.simple": "Simple",
      "preset.custom": "Custom",
      "chars.label": "Characters",
      "chars.hint": "Dark ← light",
      "contrast.label": "Contrast",
      "options.label": "Options",
      "invert.label": "Invert colors",
      "reset": "Reset",
      "ad.label": "Advertisement",
      "ad.aria": "Advertisement placement",
      "ad.sidebar": "Sidebar ad space (300×250)",
      "result.title": "Result",
      "empty.title": "No image yet",
      "empty.hint": "Upload or paste an image to see the conversion.",
      "status.ready": "Ready to start.",
      "copy": "Copy text",
      "download.txt": "Download TXT",
      "download.png": "Download PNG",
      "ad.banner": "Horizontal banner ad space",
      "footer.note": "albane.xyz — Images are converted locally in your browser",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "legal.back": "Back to the tool",
      "privacy.pageTitle": "Privacy Policy — albane.xyz",
      "privacy.meta": "Privacy policy for albane.xyz and its ASCII tool.",
      "privacy.heading": "Privacy Policy",
      "privacy.updated": "Last updated: December 1, 2026",
      "privacy.intro": "We respect your privacy. This page explains how information is handled when you use the ASCII tool on albane.xyz.",
      "privacy.images.heading": "Images you choose",
      "privacy.images.body": "Images are read and converted locally in your browser. The site does not upload them to a server or store them. The temporary image URL is revoked when you leave the page.",
      "privacy.technical.heading": "Technical information",
      "privacy.technical.body": "This version does not require an account or collect personal information through the conversion tool. Your browser or hosting provider may process technical information needed to deliver and protect the site under its own policies.",
      "privacy.ads.heading": "Advertising and cookies",
      "privacy.ads.body": "Ad placements on this version are placeholders and do not load an external ad network. If advertising is enabled in the future, the ad provider may use cookies or similar technologies to deliver and measure ads, subject to your settings and applicable laws. We will update this policy with provider details before enabling ads.",
      "privacy.changes.heading": "External links and changes",
      "privacy.changes.body": "We may update this policy when the service or legal requirements change. The latest version and its update date will be posted on this page.",
      "privacy.contact.heading": "Contact",
      "privacy.contact.body": "For privacy questions, contact the site owner using the contact method published on the hosting site.",
      "terms.pageTitle": "Terms of Use — albane.xyz",
      "terms.meta": "Terms of use for albane.xyz and its ASCII tool.",
      "terms.heading": "Terms of Use",
      "terms.updated": "Last updated: December 1, 2026",
      "terms.intro": "By using albane.xyz and its ASCII tool, you agree to these terms. If you do not agree, do not use the service.",
      "terms.service.heading": "The service",
      "terms.service.body": "The tool converts images to ASCII text and lets you download the result as TXT or PNG. Conversion happens in your browser, and results vary based on the image, browser, and settings.",
      "terms.content.heading": "Your content and responsibility",
      "terms.content.body": "You must have the rights or permission needed to use the images you select. Do not use the tool in a way that violates the law or other people's rights.",
      "terms.liability.heading": "Availability and liability",
      "terms.liability.body": "The service is provided as is, without a guarantee that it will be uninterrupted or suitable for every purpose. We try to keep it working but cannot guarantee it will be error-free. You use exported results at your own risk.",
      "terms.changes.heading": "Changes",
      "terms.changes.body": "We may update these terms when the service or legal requirements change. Continuing to use the tool after changes are posted means you accept the updated terms.",
      "terms.contact.heading": "Contact",
      "terms.contact.body": "For questions, contact the site owner using the contact method published on the hosting site.",
      "error.emptyChars": "Enter at least one character.",
      "error.fileType": "Choose a PNG, JPG, WebP, or GIF image under 20MB.",
      "file.pasted": "Pasted image",
      "error.readImage": "We couldn't read this image.",
      "status.done": "Your result is ready.",
      "status.copied": "Result copied.",
      "error.clipboard": "Clipboard access failed; copy the text manually from the preview.",
      "error.canvas": "We couldn't prepare the PNG image.",
      "error.png": "We couldn't export the PNG image.",
      "status.txtDownloaded": "TXT file downloaded.",
      "status.pngDownloaded": "PNG image downloaded."
    },
    fr: {
      "site.title": "albane.xyz — Studio ASCII",
      "site.description": "albane.xyz — Convertissez vos images en art ASCII dans votre navigateur et exportez-les en texte ou en PNG.",
      "brand.home": "albane.xyz - Accueil",
      "badge": "Gratuit · Avec publicité",
      "language.label": "Langue",
      "footer.nav": "Liens juridiques",
      "settings.label": "Paramètres de conversion",
      "settings.advanced": "Options avancées",
      "upload.title": "Choisissez une image ou déposez-la ici",
      "upload.hint": "PNG, JPG, WebP, GIF · ou collez avec Ctrl+V (20 Mo max.)",
      "width.label": "Largeur (colonnes)",
      "preset.label": "Style de caractères",
      "preset.classic": "Classique",
      "preset.detailed": "Détaillé",
      "preset.blocks": "Blocs",
      "preset.simple": "Simple",
      "preset.custom": "Personnalisé",
      "chars.label": "Caractères",
      "chars.hint": "Foncé ← clair",
      "contrast.label": "Contraste",
      "options.label": "Options",
      "invert.label": "Inverser les couleurs",
      "reset": "Réinitialiser",
      "ad.label": "Publicité",
      "ad.aria": "Emplacement publicitaire",
      "ad.sidebar": "Emplacement publicitaire latéral (300×250)",
      "result.title": "Résultat",
      "empty.title": "Aucune image pour le moment",
      "empty.hint": "Importez ou collez une image pour voir la conversion.",
      "status.ready": "Prêt à commencer.",
      "copy": "Copier le texte",
      "download.txt": "Télécharger TXT",
      "download.png": "Télécharger PNG",
      "ad.banner": "Emplacement pour une bannière publicitaire",
      "footer.note": "albane.xyz — Les images sont converties localement dans votre navigateur",
      "footer.privacy": "Confidentialité",
      "footer.terms": "Conditions",
      "legal.back": "Retour à l’outil",
      "privacy.pageTitle": "Politique de confidentialité — albane.xyz",
      "privacy.meta": "Politique de confidentialité d’albane.xyz et de son outil ASCII.",
      "privacy.heading": "Politique de confidentialité",
      "privacy.updated": "Dernière mise à jour : 1 décembre 2026",
      "privacy.intro": "Nous respectons votre vie privée. Cette page explique le traitement des informations lorsque vous utilisez l’outil ASCII d’albane.xyz.",
      "privacy.images.heading": "Images sélectionnées",
      "privacy.images.body": "Les images sont lues et converties localement dans votre navigateur. Le site ne les envoie pas à un serveur et ne les stocke pas. L’URL temporaire de l’image est révoquée lorsque vous quittez la page.",
      "privacy.technical.heading": "Informations techniques",
      "privacy.technical.body": "Cette version ne nécessite pas de compte et ne collecte pas d’informations personnelles via l’outil de conversion. Votre navigateur ou votre hébergeur peut traiter les informations techniques nécessaires à la fourniture et à la protection du site, selon ses propres politiques.",
      "privacy.ads.heading": "Publicités et cookies",
      "privacy.ads.body": "Les espaces publicitaires de cette version sont des emplacements réservés et ne chargent aucun réseau publicitaire externe. Si les publicités sont activées à l’avenir, le fournisseur pourra utiliser des cookies ou des technologies similaires pour diffuser et mesurer les annonces, selon vos paramètres et les lois applicables. Nous mettrons cette politique à jour avec les informations du fournisseur avant leur activation.",
      "privacy.changes.heading": "Liens externes et modifications",
      "privacy.changes.body": "Nous pouvons modifier cette politique en cas d’évolution du service ou des exigences légales. La version à jour et sa date seront publiées sur cette page.",
      "privacy.contact.heading": "Contact",
      "privacy.contact.body": "Pour toute question relative à la confidentialité, contactez le propriétaire du site via le moyen de contact publié sur le site hébergé.",
      "terms.pageTitle": "Conditions d’utilisation — albane.xyz",
      "terms.meta": "Conditions d’utilisation d’albane.xyz et de son outil ASCII.",
      "terms.heading": "Conditions d’utilisation",
      "terms.updated": "Dernière mise à jour : 1 décembre 2026",
      "terms.intro": "En utilisant albane.xyz et son outil ASCII, vous acceptez ces conditions. Si vous ne les acceptez pas, n’utilisez pas le service.",
      "terms.service.heading": "Le service",
      "terms.service.body": "L’outil convertit des images en texte ASCII et permet de télécharger le résultat au format TXT ou PNG. La conversion s’effectue dans votre navigateur ; le résultat varie selon l’image, le navigateur et les paramètres.",
      "terms.content.heading": "Votre contenu et vos responsabilités",
      "terms.content.body": "Vous devez disposer des droits ou autorisations nécessaires pour utiliser les images sélectionnées. N’utilisez pas l’outil d’une manière qui enfreint la loi ou les droits d’autrui.",
      "terms.liability.heading": "Disponibilité et responsabilité",
      "terms.liability.body": "Le service est fourni en l’état, sans garantie de disponibilité continue ni d’adéquation à un usage particulier. Nous faisons de notre mieux pour le maintenir, sans garantir l’absence d’erreurs. Vous utilisez les résultats exportés sous votre responsabilité.",
      "terms.changes.heading": "Modifications",
      "terms.changes.body": "Nous pouvons mettre à jour ces conditions si le service ou les exigences légales évoluent. Continuer à utiliser l’outil après la publication des modifications vaut acceptation des nouvelles conditions.",
      "terms.contact.heading": "Contact",
      "terms.contact.body": "Pour toute question, contactez le propriétaire du site via le moyen de contact publié sur le site hébergé.",
      "error.emptyChars": "Saisissez au moins un caractère.",
      "error.fileType": "Choisissez une image PNG, JPG, WebP ou GIF de moins de 20 Mo.",
      "file.pasted": "Image collée",
      "error.readImage": "Impossible de lire cette image.",
      "status.done": "Votre résultat est prêt.",
      "status.copied": "Résultat copié.",
      "error.clipboard": "Accès au presse-papiers impossible ; copiez le texte depuis l’aperçu.",
      "error.canvas": "Impossible de préparer l’image PNG.",
      "error.png": "Impossible d’exporter l’image PNG.",
      "status.txtDownloaded": "Fichier TXT téléchargé.",
      "status.pngDownloaded": "Image PNG téléchargée."
    }
  };

  const storageKey = "albane-language";
  const supportedLanguages = Object.keys(messages);

  function readLanguage() {
    try {
      const savedLanguage = window.localStorage.getItem(storageKey);
      return supportedLanguages.includes(savedLanguage) ? savedLanguage : "ar";
    } catch {
      return "ar";
    }
  }

  let language = readLanguage();

  function translate(key) {
    return messages[language][key] || messages.en[key] || key;
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      element.setAttribute("content", translate(element.dataset.i18nContent));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });

    const languageSelect = document.querySelector("#language-select");
    if (languageSelect) languageSelect.value = language;
    document.title = translate(document.body.dataset.pageTitle || "site.title");
    window.dispatchEvent(new CustomEvent("albane-language-change", { detail: { language } }));
  }

  function setLanguage(nextLanguage) {
    if (!supportedLanguages.includes(nextLanguage)) return;
    language = nextLanguage;
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // The selected language still applies for this page if storage is unavailable.
    }
    applyLanguage();
  }

  const selector = document.querySelector("#language-select");
  if (selector) selector.addEventListener("change", () => setLanguage(selector.value));

  window.AlbaneI18n = { translate, setLanguage };
  applyLanguage();
})();
