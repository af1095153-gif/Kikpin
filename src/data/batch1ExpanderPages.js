export const EXPANDER_HREFLANGS = {
  en: 'https://kikpin.me/pin-it-link-expander',
  es: 'https://kikpin.me/es/pin-it-link-expander',
  ru: 'https://kikpin.me/ru/pin-it-link-expander',
  pt: 'https://kikpin.me/pt/pin-it-link-expander',
  fr: 'https://kikpin.me/fr/pin-it-link-expander',
  de: 'https://kikpin.me/de/pin-it-link-expander',
  ar: 'https://kikpin.me/ar/pin-it-link-expander',
  'x-default': 'https://kikpin.me/pin-it-link-expander',
};

export const BATCH1_EXPANDER_PAGES = {
  es: {
    locale: 'es',
    path: '/es/pin-it-link-expander',
    title: '¿El enlace pin.it no abre? Expansor de URLs de Pinterest',
    description:
      'Expande cualquier enlace corto pin.it para ver su destino real en pinterest.com de forma segura. Soluciona enlaces rotos en Android, iPhone y navegador.',
    h1: 'Expansor de Enlaces pin.it — Solución si no abren',
    eyebrow: 'Utilidad de URLs de Pinterest · Verificación segura',
    intro:
      'Convierte cualquier enlace corto pin.it en su dirección completa pinterest.com/pin/ y su ID numérico antes de abrirlo. Ideal para solucionar enlaces rotos, bucles en la app o mensajes compartidos por WhatsApp.',
    howTo:
      'Pega el enlace corto pin.it (o todo el mensaje compartido), pulsa Expandir enlace, revisa la URL limpia de Pinterest y cópiala o ábrela directamente en el descargador.',
    stepsTitle: '3 pasos para arreglar un enlace pin.it que no abre',
    steps: [
      ['1. Comprueba el dominio exacto', 'Verifica que empiece por https://pin.it/ y no falten caracteres al final al copiar desde WhatsApp o Telegram.'],
      ['2. Expande la URL arriba', 'Muchos navegadores móviles entran en bucle con la app de Pinterest. Usar la URL completa pinterest.com/pin/ evita ese fallo.'],
      ['3. Revisa si el Pin sigue público', 'Si aparece "no encontrado" o "privado", el autor borró el Pin, pasó el tablero a secreto o aplicó restricciones.'],
    ],
    tableTitle: 'Causas comunes por las que falla pin.it',
    tableHeaders: ['Síntoma', 'Causa probable', 'Solución'],
    tableRows: [
      ['Página en blanco o bucle', 'Intercepción de enlaces en Android / iPhone', 'Usa el enlace completo devuelto arriba'],
      ['Error 404 / no encontrado', 'Pin eliminado, privado o enlace cortado', 'Pide reenviar el enlace de un Pin público'],
      ['Bloqueado en Wi-Fi / red', 'Filtro regional al acortador pin.it', 'Abre directamente la URL pinterest.com'],
    ],
    faqs: [
      ['¿Es seguro abrir enlaces pin.it?', 'pin.it es el acortador oficial de Pinterest y siempre debe redirigir a pinterest.com o sus subdominios regionales (es., mx., br.). Desconfía de dominios parecidos como pin-it.co.'],
      ['¿Por qué mi enlace pin.it no se abre en el celular?', 'Los fallos más comunes son tableros privados, Pines eliminados, redirecciones atrapadas por la app móvil o enlaces cortados al pegar.'],
      ['¿Puedo pegar un mensaje completo de WhatsApp?', 'Sí. El expansor detecta automáticamente la URL pin.it dentro del texto y te muestra el ID numérico limpio.'],
      ['¿Sirve para descargar el video o audio después?', 'Sí. Pulsa Abrir en el descargador o visita nuestro conversor de Pinterest a MP3 para extraer solo el sonido.'],
    ],
    backHref: '/es',
    backLabel: 'Volver al inicio',
    relatedLinks: [
      ['Descargar Videos de Pinterest', '/es'],
      ['Convertir Pinterest a MP3', '/es/pinterest-audio-downloader'],
    ],
    appName: 'KikPin — Expansor de enlaces pin.it',
    breadcrumbHome: 'KikPin',
    breadcrumbLabel: 'Expansor pin.it',
  },
  ru: {
    locale: 'ru',
    path: '/ru/pin-it-link-expander',
    title: 'Не открывается ссылка pin.it? Расширитель URL Pinterest',
    description:
      'Раскройте короткую ссылку pin.it в полный адрес pinterest.com безопасно без перехода. Решение проблем со ссылками Пинтерест на Android, iPhone и ПК.',
    h1: 'Не открывается ссылка pin.it — расширитель URL Pinterest',
    eyebrow: 'Инструмент для ссылок Pinterest · Безопасная проверка',
    intro:
      'Мгновенно проверьте, куда ведёт короткая ссылка pin.it, получите чистый URL pinterest.com/pin/ и числовой ID пина без открытия подозрительных страниц и сбоев мобильного приложения.',
    howTo:
      'Вставьте короткую ссылку pin.it (или целиком сообщение из Telegram/WhatsApp), нажмите «Раскрыть ссылку», проверьте полный URL и скопируйте его либо откройте в загрузчике.',
    stepsTitle: 'Как исправить ссылку pin.it за 3 шага',
    steps: [
      ['1. Проверьте корректность ссылки', 'Убедитесь, что адрес начинается с https://pin.it/ и не обрезан при копировании из мессенджера.'],
      ['2. Раскройте адрес через KikPin', 'Мобильные браузеры часто застревают между сайтом и приложением Pinterest. Прямой URL pinterest.com/pin/ открывается без цикла переадресаций.'],
      ['3. Убедитесь, что пин публичный', 'Если сервис пишет «не найден» или «приватный», автор удалил пин либо скрыл доску.'],
    ],
    tableTitle: 'Частые причины ошибок со ссылками pin.it',
    tableHeaders: ['Проблема', 'Возможная причина', 'Решение'],
    tableRows: [
      ['Бесконечный редирект или белый экран', 'Сбой открытия Universal Links на телефоне', 'Откройте полный URL, полученный выше'],
      ['Ошибка 404 / Пин не найден', 'Удалённый пин, секретная доска или обрезанный код', 'Скопируйте ссылку публичного пина заново'],
      ['Ограничение сети или региона', 'Блокировка домена-сокращателя у провайдера', 'Используйте прямой адрес ru.pinterest.com'],
    ],
    faqs: [
      ['Безопасно ли проверять ссылки pin.it?', 'Да. pin.it — официальный сокращатель Pinterest. KikPin проверяет переадресацию на сервере и показывает конечный адрес pinterest.com/pin/ без вашего перехода.'],
      ['Поддерживается ли ru.pinterest.com?', 'Да. Сервис корректно распознаёт ru.pinterest.com, www.pinterest.com и все региональные поддомены.'],
      ['Можно ли вставить весь текст сообщения?', 'Да. Инструмент сам извлечёт ссылку pin.it из сообщения и вернёт чистый адрес пина.'],
      ['Как сразу скачать видео или звук MP3?', 'После раскрытия нажмите «Открыть в загрузчике» или перейдите в раздел скачивания звука MP3.'],
    ],
    backHref: '/ru',
    backLabel: 'На главную KikPin',
    relatedLinks: [
      ['Скачать видео с Pinterest', '/ru'],
      ['Скачать звук с Пинтерест (MP3)', '/ru/pinterest-audio-downloader'],
      ['Шрифты для Пинтерест', '/ru/tools/pinterest-font-generator'],
    ],
    appName: 'KikPin — Расширитель ссылок pin.it',
    breadcrumbHome: 'KikPin',
    breadcrumbLabel: 'Расширитель pin.it',
  },
  pt: {
    locale: 'pt',
    path: '/pt/pin-it-link-expander',
    title: 'Link pin.it não abre? Expansor de URLs do Pinterest',
    description:
      'Expanda qualquer link curto pin.it para ver o endereço real no pinterest.com com segurança. Resolva links quebrados no Android, iPhone e PC grátis.',
    h1: 'Link pin.it não abre — Expansor de Links Pinterest',
    eyebrow: 'Utilitário de URLs do Pinterest · Verificação segura',
    intro:
      'Transforme links curtos pin.it na URL completa pinterest.com/pin/ e descubra o ID numérico do Pin antes de clicar. Resolva erros de redirecionamento no celular e WhatsApp.',
    howTo:
      'Cole o link curto pin.it (ou a mensagem inteira compartilhada), clique em Expandir link, confira a URL limpa e copie ou abra direto no baixador do KikPin.',
    stepsTitle: '3 passos para corrigir um link pin.it que não abre',
    steps: [
      ['1. Confira o domínio e a cópia', 'Veja se começa com https://pin.it/ e se nenhum caractere final foi cortado ao colar do WhatsApp.'],
      ['2. Expanda acima para evitar loops', 'Navegadores móveis às vezes travam abrindo o app do Pinterest. A URL completa pinterest.com/pin/ resolve o erro.'],
      ['3. Verifique se o Pin é público', 'Se aparecer "não encontrado" ou "privado", o Pin foi apagado ou movido para uma pasta secreta.'],
    ],
    tableTitle: 'Motivos comuns para falha em links pin.it',
    tableHeaders: ['Sintoma', 'Causa provável', 'Solução rápida'],
    tableRows: [
      ['Tela branca ou loop no app', 'Bloqueio de link universal no Android/iOS', 'Abra a URL completa exibida acima'],
      ['Erro 404 / não encontrado', 'Pin excluído, pasta secreta ou código incompleto', 'Peça para reenviar o link público'],
      ['Bloqueado no Wi-Fi', 'Rede filtra redirecionamentos curtos', 'Use o endereço direto br.pinterest.com'],
    ],
    faqs: [
      ['O que é um link pin.it e é seguro?', 'pin.it é o encurtador oficial do Pinterest. Um link verdadeiro sempre redireciona para pinterest.com (ou br.pinterest.com). Evite domínios falsos como pin-it.co.'],
      ['Consigo colar uma mensagem inteira do WhatsApp?', 'Sim. O expansor localiza automaticamente o link pin.it no texto e devolve a URL limpa.'],
      ['Funciona para Pins privados?', 'Não. Por privacidade, apenas Pins públicos disponíveis no Pinterest podem ser expandidos.'],
      ['Posso baixar o vídeo ou MP3 depois?', 'Sim. Clique em Abrir no baixador ou acesse nosso extrator de MP3 do Pinterest.'],
    ],
    backHref: '/pt',
    backLabel: 'Voltar ao início',
    relatedLinks: [
      ['Baixar vídeos do Pinterest', '/pt'],
      ['Baixar MP3 do Pinterest', '/pt/pinterest-audio-downloader'],
      ['Tamanho Capa de Pasta Pinterest', '/pt/tools/pinterest-size-guide'],
    ],
    appName: 'KikPin — Expansor de link pin.it',
    breadcrumbHome: 'KikPin',
    breadcrumbLabel: 'Expansor pin.it',
  },
  fr: {
    locale: 'fr',
    path: '/fr/pin-it-link-expander',
    title: 'Lien pin.it bloqué ? Développeur d’URL Pinterest gratuit',
    description:
      'Développez tout lien court pin.it pour révéler sa vraie URL pinterest.com en toute sécurité. Corrigez les liens cassés sur Android, iPhone et PC.',
    h1: 'Lien pin.it ne s’ouvre pas — Développeur d’URL Pinterest',
    eyebrow: 'Utilitaire URL Pinterest · Vérification sûre',
    intro:
      'Révélez l’adresse complète pinterest.com/pin/ et l’ID numérique cachés derrière n’importe quel lien court pin.it sans l’ouvrir directement ni subir les boucles de redirection mobiles.',
    howTo:
      'Collez un lien court pin.it (ou le message de partage complet), cliquez sur Développer le lien, vérifiez l’URL finale puis copiez-la ou envoyez-la vers le téléchargeur.',
    stepsTitle: '3 étapes pour réparer un lien pin.it qui ne s’ouvre pas',
    steps: [
      ['1. Vérifiez le domaine exact', 'Assurez-vous que le lien commence bien par https://pin.it/ et qu’aucun caractère n’est coupé à la fin.'],
      ['2. Développez-le ci-dessus', 'Les navigateurs mobiles bouclent parfois avec l’application Pinterest. L’URL complète contourne ce blocage.'],
      ['3. Vérifiez que le Pin est public', 'Si le résultat indique « introuvable » ou « privé », le Pin a été supprimé ou déplacé dans un tableau secret.'],
    ],
    tableTitle: 'Causes fréquentes d’un lien pin.it invalide',
    tableHeaders: ['Symptôme', 'Cause probable', 'Solution'],
    tableRows: [
      ['Page blanche ou boucle', 'Conflit d’ouverture de l’app Pinterest', 'Ouvrez l’URL complète résolue'],
      ['Erreur 404 / introuvable', 'Pin supprimé, privé ou lien tronqué', 'Recopiez le lien d’un Pin public'],
      ['Bloqué sur le réseau', 'Filtrage du domaine raccourci pin.it', 'Utilisez directement fr.pinterest.com'],
    ],
    faqs: [
      ['Un lien pin.it est-il officiel et sûr ?', 'Oui, pin.it est le raccourcisseur officiel de Pinterest. Un vrai lien redirige toujours vers pinterest.com ou fr.pinterest.com.'],
      ['Puis-je coller un message WhatsApp complet ?', 'Oui. KikPin extrait automatiquement le lien pin.it présent dans votre texte.'],
      ['Les tableaux secrets fonctionnent-ils ?', 'Non. Seuls les Pins publics accessibles peuvent être résolus.'],
      ['Comment télécharger la vidéo ou le MP3 ?', 'Cliquez sur Ouvrir dans le téléchargeur ou passez par notre extracteur audio Pinterest (MP3).'],
    ],
    backHref: '/fr',
    backLabel: 'Retour à l’accueil',
    relatedLinks: [
      ['Téléchargeur vidéo Pinterest', '/fr'],
      ['Télécharger Audio Pinterest (MP3)', '/fr/pinterest-audio-downloader'],
      ['Nuancier Couleur Pinterest', '/fr/tools/pinterest-color-palette-generator'],
    ],
    appName: 'KikPin — Développeur de lien pin.it',
    breadcrumbHome: 'KikPin',
    breadcrumbLabel: 'Développeur pin.it',
  },
  de: {
    locale: 'de',
    path: '/de/pin-it-link-expander',
    title: 'pin.it-Link geht nicht? Pinterest-URL sicher auflösen',
    description:
      'Löse jeden kurzen pin.it-Link sicher in die echte pinterest.com-Adresse auf. Behebe defekte Pinterest-Kurzlinks auf Android, iPhone und PC kostenlos.',
    h1: 'pin.it-Link öffnet sich nicht — URL-Expander für Pinterest',
    eyebrow: 'Pinterest-Link-Tool · Sicherer Redirect-Check',
    intro:
      'Sieh vor dem Klick genau, wohin ein kurzer pin.it-Link führt. Unser Expander liefert die bereinigte pinterest.com/pin/-URL samt numerischer Pin-ID – ideal bei Weiterleitungsfehlern.',
    howTo:
      'Füge einen pin.it-Kurzlink (oder die gesamte Teilen-Nachricht) ein, klicke auf Link auflösen, prüfe die vollständige URL und kopiere sie oder öffne sie im Downloader.',
    stepsTitle: '3 Schritte, wenn ein pin.it-Link nicht funktioniert',
    steps: [
      ['1. Domain und Vollständigkeit prüfen', 'Achte auf https://pin.it/ ohne abgeschnittene Zeichen am Ende durch Messenger-Apps.'],
      ['2. Link hier auflösen', 'Mobile Browser geraten oft in App-Weiterleitungsschleifen. Die direkte pinterest.com/pin/-URL öffnet sich zuverlässig.'],
      ['3. Sichtbarkeit bestätigen', 'Bei „nicht gefunden“ oder „privat“ wurde der Pin gelöscht oder auf eine geheime Pinnwand verschoben.'],
    ],
    tableTitle: 'Häufige Ursachen für defekte pin.it-Links',
    tableHeaders: ['Symptom', 'Wahrscheinliche Ursache', 'Lösung'],
    tableRows: [
      ['Weiße Seite / App-Schleife', 'Universal-Link-Konflikt auf dem Handy', 'Aufgelöste Voll-URL im Browser öffnen'],
      ['404 / nicht gefunden', 'Pin gelöscht, privat oder Link unvollständig', 'Öffentlichen Pin-Link neu kopieren'],
      ['Im WLAN gesperrt', 'Netzwerkfilter blockiert Kurzlink-Domains', 'Direkte de.pinterest.com-URL nutzen'],
    ],
    faqs: [
      ['Was ist ein pin.it-Link und ist er sicher?', 'pin.it ist der offizielle Kurzlink-Dienst von Pinterest und leitet auf pinterest.com oder regionale Domains wie de.pinterest.com weiter.'],
      ['Kann ich eine ganze WhatsApp-Nachricht einfügen?', 'Ja. Der Expander erkennt die pin.it-URL automatisch im eingefügten Text.'],
      ['Funktioniert das für private Pinnwände?', 'Nein. Es lassen sich nur öffentliche Pins auflösen.'],
      ['Kann ich das Video oder MP3 direkt speichern?', 'Ja. Klicke auf Im Downloader öffnen oder nutze den Pinterest Audio Downloader für MP3.'],
    ],
    backHref: '/de',
    backLabel: 'Zur Startseite',
    relatedLinks: [
      ['Pinterest Video-Downloader', '/de'],
      ['Pinterest Audio Downloader (MP3)', '/de/pinterest-audio-downloader'],
    ],
    appName: 'KikPin — pin.it-Link-Expander',
    breadcrumbHome: 'KikPin',
    breadcrumbLabel: 'pin.it-Expander',
  },
};
