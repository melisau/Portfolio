// Editorial snapshots from reviewed documentation and source; never fetched at runtime.
export const projectDetails = [
  {
    "slug": "luma",
    "title": "Liora",
    "image": "/projects/liora.webp",
    "gallery": [
      {
        "image": "/projects/liora.webp",
        "captions": {
          "tr": "Liora açılış sayfası: “Her kutlama kişisel bir dokunuşla başlar.”",
          "en": "Liora home page: “every celebration begins with something personal”.",
          "de": "Liora-Startseite: „jede Feier beginnt mit etwas Persönlichem“."
        }
      },
      {
        "image": "/projects/liora-openings.webp",
        "captions": {
          "tr": "Dört davetiye açılışı: Kemerli Kapı, Saten Perde, Pul ve Mühürlü Zarf.",
          "en": "Four invitation openings: arched doors, satin curtain, postage stamp and sealed envelope.",
          "de": "Vier Einladungsöffnungen: Flügeltür, Satinvorhang, Briefmarke und versiegelter Umschlag."
        }
      },
      {
        "image": "/projects/liora-mobile.webp",
        "captions": {
          "tr": "Telefonda ana sayfa ve dört örnek davetiyenin açılış ekranı.",
          "en": "The home page and the opening screens of four sample invitations on a phone.",
          "de": "Startseite und Öffnungsbildschirme von vier Beispieleinladungen auf dem Smartphone."
        }
      },
      {
        "image": "/projects/liora-guests.webp",
        "captions": {
          "tr": "Misafir listesi: davetiyeyi kim açtı, kim geliyor. Tanıtım sayfasındaki örnek veriler.",
          "en": "Guest list: who opened the invitation and who is coming. Sample data from the home page.",
          "de": "Gästeliste: wer die Einladung geöffnet hat und wer kommt. Beispieldaten von der Startseite."
        }
      },
      {
        "image": "/projects/liora-photos.webp",
        "captions": {
          "tr": "Masadaki QR kodla toplanan fotoğraflar, slayt gösterisi ve anı defteri.",
          "en": "Photos collected through table QR codes, with a slideshow and guest book.",
          "de": "Per Tisch-QR gesammelte Fotos, Diashow und Gästebuch."
        }
      }
    ],

    "stack": [
      "JavaScript",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Cloudflare R2",
      "GSAP"
    ],
    "sources": [
      {
        "label": "Frontend README",
        "url": "https://github.com/melisau/luma-frontend/blob/main/README.md"
      },
      {
        "label": "Backend README",
        "url": "https://github.com/melisau/luma-backend/blob/main/README.md"
      }
    ],
    "links": [
      {
        "label": "Frontend",
        "url": "https://github.com/melisau/luma-frontend"
      },
      {
        "label": "Backend",
        "url": "https://github.com/melisau/luma-backend"
      }
    ],
    "reviewedAt": "2026-10-21",
    "copy": {
      "tr": {
        "tagline": "Görsel davetiye tasarımından RSVP ve özel anı albümüne uzanan etkinlik platformu.",
        "problem": "Davetiyeler, katılım yanıtları ve etkinlik fotoğrafları farklı araçlara dağıldığında takip ve gizlilik yönetimi zorlaşıyor.",
        "goal": "Etkinlik sahibinin davetiyeyi kod yazmadan kişiselleştirmesini; misafir yanıtlarını, fotoğrafları ve mesajları aynı panelden yönetmesini sağlamak.",
        "role": "Full-stack geliştirme",
        "scope": "Bireysel full-stack proje: iki dilli tanıtım, görsel davetiye düzenleyicisi, mobil önizleme, misafir akışları, FastAPI servisleri ve özel medya yönetimi.",
        "features": [
          "Bölüm arka planları, sticker, kâğıt dokuları, fotoğraf çerçeveleri ve asimetrik sergi düzenleri",
          "Kapı, perde, pul ve mühürlü zarf açılışları; kaydırma animasyonları ve azaltılmış hareket desteği",
          "Kaydetmeden renk, görsel katman ve açılış ayarlarını gösteren 390 px mobil önizleme",
          "Kişisel düzenleme bağlantılı RSVP; kişi sayısı, beslenme notları ve CSV aktarımı",
          "Onaylı fotoğraf ve ziyaretçi defteri, QR yükleme, yinelenen fotoğraf kontrolü ve ZIP albüm aktarımı",
          "Etkinlik erişim kodu, bağımsız albüm gizliliği ve onaylı anı saklama politikası"
        ],
        "architecture": "Statik JavaScript arayüz → FastAPI REST API → SQLAlchemy / PostgreSQL. Alembic şema geçişlerini yönetir; özel R2/S3 medyası yetki kontrollü API üzerinden sunulur. GSAP açılışları ve bölüm animasyonlarını yürütür; üretim için veritabanı tabanlı hız sınırlama seçeneği bulunur.",
        "decisions": [
          "Düzenleyicinin 12 katmana kadar görsel verisi etkinliğe ait varlık kimlikleriyle saklanır; istemcinin verdiği rastgele medya URL’leri kalıcılaştırılmaz.",
          "Yüklenen görseller EXIF yönüne göre düzeltilir, boyutlandırılır ve şeffaflığı koruyan WebP’ye dönüştürülür.",
          "Davetiye görünümü yönetim panelinin marka stilinden ayrılır; PATCH isteğinde gönderilmeyen ayarlar korunur.",
          "Misafir RSVP bağlantılarında yalnız token hash’i saklanır; albümün görünürlüğü ile yükleme izni ayrı yönetilir."
        ],
        "challenges": [
          "Kaydedilmemiş tasarımı telefonda değerlendirmek: mobil tuval yerel dosyaları sunucuya yüklemeden gösterir; tam animasyon ayrı canlı önizlemede çalışır.",
          "Özel albüm erişimi: yeni medya okumaları güncel izinlerden geçer.",
          "Saklama süresi dolan anılar: başarısız dosya silmelerinin kayıtları yeniden deneme için tutulur; PostgreSQL satır kilitleri çoklu worker işlemlerini koordine eder."
        ],
        "limits": "Kaynak ve kod incelemesi yapıldı; canlı hizmet kapasitesi veya üretimde SMTP teslimatı bu portfolyo güncellemesinde test edilmedi.",
        "caption": "Liora giriş ekranı"
      },
      "en": {
        "tagline": "An event platform spanning visual invitation design, RSVPs and private shared memories.",
        "problem": "Invitations, attendance responses and event photos become difficult to manage when scattered across different tools.",
        "goal": "Let hosts personalize invitations without writing code and manage guest responses, photos and messages in one workspace.",
        "role": "Full-stack development",
        "scope": "Personal full-stack project: bilingual landing, visual invitation editor, mobile preview, guest flows, FastAPI services and private media management.",
        "features": [
          "Section backgrounds, stickers, paper textures, photo frames and asymmetric gallery layouts",
          "Door, curtain, postage stamp and sealed envelope openings, scroll animation and reduced-motion support",
          "A 390 px mobile preview for unsaved colors, visual layers and opening settings",
          "RSVP with private edit links, party size, dietary notes and CSV export",
          "Moderated photos and guestbook, QR uploads, duplicate detection and ZIP album export",
          "Event access codes, independent album privacy and explicitly confirmed retention settings"
        ],
        "architecture": "Static JavaScript UI → FastAPI REST API → SQLAlchemy / PostgreSQL. Alembic manages schema changes; private R2/S3 media is served through permission-checked APIs. GSAP drives openings and section animation; a database-backed rate-limit option supports production configuration.",
        "decisions": [
          "Up to 12 visual layers reference event-owned asset IDs; arbitrary client-provided media URLs are not persisted.",
          "Uploads are EXIF-oriented, resized and encoded as WebP while preserving transparency.",
          "Invitation presentation is separate from the administration brand; omitted PATCH settings retain their saved values.",
          "Only RSVP token hashes are stored; album visibility and upload permission remain independent."
        ],
        "challenges": [
          "Previewing unsaved designs on a phone-sized canvas: local files render without uploading; the full animation runs in a separate live preview.",
          "Private albums: new media reads check current permissions.",
          "Expiring memories: failed storage deletions retain their records for retry, while PostgreSQL row locks coordinate multiple workers."
        ],
        "limits": "Reviewed against documentation and code; this portfolio update does not test live capacity or production SMTP delivery.",
        "caption": "Liora landing screen"
      },
      "de": {
        "tagline": "Eine Eventplattform von der visuellen Einladung bis zu Zusagen und privaten Erinnerungen.",
        "problem": "Einladungen, Zusagen und Veranstaltungsfotos lassen sich in getrennten Werkzeugen nur schwer verwalten.",
        "goal": "Gastgeber sollen Einladungen ohne Programmierung gestalten und Gästeantworten, Fotos und Nachrichten gemeinsam verwalten können.",
        "role": "Full-Stack-Entwicklung",
        "scope": "Persönliches Full-Stack-Projekt: zweisprachige Landingpage, visueller Editor, mobile Vorschau, Gästeabläufe, FastAPI-Dienste und private Medienverwaltung.",
        "features": [
          "Abschnittshintergründe, Sticker, Papiertexturen, Fotorahmen und asymmetrische Galerien",
          "Öffnungen mit Tür, Vorhang, Briefmarke und versiegeltem Umschlag, Scrollanimationen und reduzierte Bewegung",
          "390-px-Mobilvorschau für ungespeicherte Farben, Ebenen und Öffnungseinstellungen",
          "Zusagen mit privaten Bearbeitungslinks, Personenzahl, Ernährungshinweisen und CSV-Export",
          "Moderierte Fotos und Gästebuch, QR-Uploads, Duplikatprüfung und ZIP-Albumexport",
          "Zugangscodes, separate Album-Privatsphäre und ausdrücklich bestätigte Aufbewahrung"
        ],
        "architecture": "Statische JavaScript-Oberfläche → FastAPI REST API → SQLAlchemy / PostgreSQL. Alembic verwaltet Schemaänderungen; private R2/S3-Medien werden über berechtigungsgeprüfte APIs bereitgestellt. GSAP steuert Öffnungs- und Scrollanimationen; eine datenbankgestützte Ratenbegrenzung ist konfigurierbar.",
        "decisions": [
          "Bis zu 12 Bildebenen referenzieren veranstaltungseigene Dateien; beliebige vom Client gelieferte Medien-URLs werden nicht gespeichert.",
          "Uploads werden anhand der EXIF-Ausrichtung korrigiert, verkleinert und mit erhaltener Transparenz als WebP gespeichert.",
          "Einladungsdesign und Verwaltungsdesign bleiben getrennt; ausgelassene PATCH-Felder behalten ihre bisherigen Werte.",
          "Für RSVP-Links werden nur Token-Hashes gespeichert; Albumansicht und Upload-Erlaubnis bleiben unabhängig."
        ],
        "challenges": [
          "Ungespeicherte Gestaltung mobil prüfen: lokale Dateien erscheinen ohne Upload auf der Vorschaufläche; die vollständige Animation läuft separat.",
          "Private Alben: neue Medienaufrufe prüfen aktuelle Rechte.",
          "Abgelaufene Erinnerungen: fehlgeschlagene Dateilöschungen bleiben erneut ausführbar; PostgreSQL-Zeilensperren koordinieren mehrere Worker."
        ],
        "limits": "Dokumentation und Code wurden geprüft; Live-Kapazität und SMTP-Zustellung wurden hier nicht getestet.",
        "caption": "Liora-Startseite"
      }
    },
    "sourceRevisions": {
      "luma-frontend": "150ec238d4cf939aed899dbea309f7594648ca7c",
      "luma-backend": "6dd571fab70f2b9dfd95984e926c6982636b9f96"
    }
  },
  {
    "slug": "mitzi-paw-path",
    "title": "Mitzi: Draw & Rescue Cats",
    "image": "/projects/mitzi-cover.webp",
    "gallery": [
      {
        "image": "/projects/mitzi-store-draw.webp",
        "captions": {
          "tr": "Kendi yolunu çiz: sokak bölümünde çizilen yol — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Draw your own path: a drawn path on the street level — Google Play store screenshot, 18 December 2026.",
          "de": "Zeichne deinen Weg: gezeichneter Weg im Straßenlevel — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      },
      {
        "image": "/projects/mitzi-store-rescue.webp",
        "captions": {
          "tr": "Kedi dostlarını kurtar: köpekten kaçış ve kapı — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Rescue cat friends: escaping the dog towards the gate — Google Play store screenshot, 18 December 2026.",
          "de": "Rette Katzenfreunde: Flucht vor dem Hund zum Tor — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      },
      {
        "image": "/projects/mitzi-store-home.webp",
        "captions": {
          "tr": "Kedilere bak, evi döşe: kedi evi ve bakım göstergeleri — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Care for cats, decorate home: the cat home and care indicators — Google Play store screenshot, 18 December 2026.",
          "de": "Katzen pflegen, Zuhause einrichten: Katzenzuhause und Pflegeanzeigen — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      },
      {
        "image": "/projects/mitzi-store-neo.webp",
        "captions": {
          "tr": "Neon şehirde zıpla: Neo Teknoloji bölümü — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Jump through a neon city: the Neo Technology level — Google Play store screenshot, 18 December 2026.",
          "de": "Spring durch die Neonstadt: Neo-Technologie-Level — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      },
      {
        "image": "/projects/mitzi-store-forest.webp",
        "captions": {
          "tr": "Büyülü orman kapısını bul: orman bölümü — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Find the magic forest gate: the forest level — Google Play store screenshot, 18 December 2026.",
          "de": "Finde das magische Waldtor: Waldlevel — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      },
      {
        "image": "/projects/mitzi-store-duck.webp",
        "captions": {
          "tr": "Engellerin altından eğilerek geç: cadde bölümü — Google Play mağaza görseli, 18 Aralık 2026.",
          "en": "Duck under obstacles: the avenue level — Google Play store screenshot, 18 December 2026.",
          "de": "Unter Hindernissen ducken: Avenue-Level — Google-Play-Store-Screenshot, 18. Dezember 2026."
        }
      }
    ],
    "stack": [
      "Unity 2022.3",
      "C#",
      "2D Physics",
      "ScriptableObject",
      "PlayerPrefs",
      "Android / IL2CPP"
    ],
    "sources": [
      {
        "label": "README",
        "url": "https://github.com/melisau/Mitzi/blob/main/README.md"
      },
      {
        "label": "Android release",
        "url": "https://github.com/melisau/Mitzi/blob/81d21c5150a8d4773c0be1707f5d431e0756cc22/ANDROID_RELEASE.md"
      }
    ],
    "links": [
      {
        "label": "Google Play",
        "url": "https://play.google.com/store/apps/details?id=com.mitzicat.game"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/Mitzi"
      }
    ],
    "reviewedAt": "2026-12-19",
    "copy": {
      "tr": {
        "tagline": "Çizerek ya da pati joystickleriyle ilerle; sekiz kediyi iki odalı evinde buluştur.",
        "problem": "Yalnızca bölüm geçmeye dayalı oyun döngüsüne, yaratıcı kontrol ve kalıcı bir bakım alanı ekleme fikri.",
        "goal": "İki kontrol biçimini, mekâna göre gelişen zorluğu ve kalıcı kedi bakımını birleştiren mobil 2D oyun geliştirmek.",
        "role": "Unity / C# oyun geliştirme",
        "scope": "Bireysel Unity / C# projesi: çizim fiziği, çift joystick kontrolü, bölüm ve kurtarma ilerlemesi, iki odalı ev, ekonomi, kayıt dayanıklılığı ve Android sürüm hazırlığı.",
        "features": [
          "Çizerek ve tuşlarla oynama; hareket, çift zıplama ve eğilme için pati joystickleri",
          "Sokak, Orman, Cadde ve Neo Teknoloji; ilerlemeyle açılan mekânlar ve mekâna özgü otomatik zorluk",
          "Mitzi ile başlayan, 7–70. bölümler arasında yedi farklı kedinin kurtarıldığı ilerleme",
          "İki oda, dokunarak veya joystick ile kedi yönlendirme; mama, su, uyku ve bakım etkileşimleri",
          "Mobilya yerleştirme, taşıma, döndürme, depolama, satış ve oda bazlı duvar kâğıdı",
          "Türkçe, İngilizce ve Almanca öğreticiler; sürümlü kayıt ve sekiz saatle sınırlı çevrimdışı ihtiyaç hesabı"
        ],
        "architecture": "Unity Built-in Render Pipeline üzerinde Core, Drawing, Levels, Hub, UI ve Economy modülleri. ScriptableObject içerik kataloglarını; PlayerPrefs içindeki şema 5 JSON ilerleme, envanter, oda düzeni ve ihtiyaçları taşır. Android sürüm hazırlığı ARM64 / IL2CPP ve imzalı paket doğrulamasını kapsar.",
        "decisions": [
          "Zorluk her mekânın kendi geçmişiyle ilerler; eski kayıtlarda genel ilerleme ve kurtarılan kediler korunur.",
          "Kayıtlar son sağlam yedekle tutulur; çevrimdışı ihtiyaç azalması sekiz saatle sınırlandırılır.",
          "İki joystick ayrı parmakları izler; odak kaybı, duraklatma ve bırakma sırasında giriş temizlenir.",
          "Reklam ödülü yalnız tamamlanmış izleme sonrası ve günlük sınırla verilir."
        ],
        "challenges": [
          "Çukur ve eğilme geometrisi: gerçek collider’larla dört mekânda, farklı kedi boyutları ve hareket durumlarında fizik senaryoları doğrulandı.",
          "Evde dokunma, oda kaydırma ve eşya düzenlemesini ayırmak: UI ve eşyalardan başlayan hareketler oda geçişi veya yanlış yürüme komutu üretmez.",
          "Mobil sürüm hazırlığı: imzalı AAB/APK, API 36 ve 16 KB sayfa uyumluluğu kontrolleri belgelendi."
        ],
        "limits": "Oyun Android için Google Play'de yayında; iOS sürümü yok. Fizik denemeleri tam oyun/gerçek cihaz kabulünün yerine geçmez.",
        "caption": "Mitzi, çizilen buz yolundan geçiyor — oyundan alınmış ekran görüntüsü, kırpılmış."
      },
      "en": {
        "tagline": "Draw a path or use paw joysticks, then bring eight cats together in a two-room home.",
        "problem": "Explore a level-based game loop that combines creative controls with a persistent cat-care space.",
        "goal": "Build a mobile 2D game combining two control modes, environment-specific difficulty and persistent cat care.",
        "role": "Unity / C# game development",
        "scope": "Personal Unity / C# project: drawing physics, dual-joystick controls, levels and rescues, a two-room home, economy, resilient saves and Android release preparation.",
        "features": [
          "Draw-to-play and direct controls with paw joysticks for movement, double jump and crouch",
          "Street, Forest, Avenue and Neo Technology, unlocked through progress with environment-specific difficulty",
          "Start with Mitzi and rescue seven more cats between levels 7 and 70",
          "Two rooms, tap or joystick cat movement, feeding, water, sleep and care interactions",
          "Place, move, rotate, store and sell furniture, with separate wallpapers for each room",
          "Turkish, English and German tutorials, versioned saves and offline needs capped at eight hours"
        ],
        "architecture": "Unity Built-in Render Pipeline with Core, Drawing, Levels, Hub, UI and Economy modules. ScriptableObjects define content; schema-5 JSON in PlayerPrefs stores progress, inventory, room layouts and needs. Android release preparation covers ARM64 / IL2CPP and signed-package verification.",
        "decisions": [
          "Difficulty follows each environment’s own history; legacy saves retain overall progress and rescued cats.",
          "Saves retain a last-known-good backup, while offline needs decay is capped at eight hours.",
          "Joysticks track separate fingers and clear input on focus loss, pause and release.",
          "Ad rewards require completed viewing and daily limits."
        ],
        "challenges": [
          "Gaps and crouch geometry: physics scenarios use real colliders across four environments, different cat sizes and movement states.",
          "Separating room swipes, taps and furniture editing prevents gestures starting on UI or objects from causing room changes or unintended movement.",
          "Mobile release preparation documents signed AAB/APK, API 36 and 16 KB compatibility checks."
        ],
        "limits": "The game is live on Google Play for Android; there is no iOS version. Physics checks are not complete gameplay or device acceptance.",
        "caption": "Mitzi crossing a drawn ice path — in-game screenshot, cropped."
      },
      "de": {
        "tagline": "Zeichne Wege oder steuere mit Pfoten-Joysticks und vereine acht Katzen in einem Zuhause mit zwei Zimmern.",
        "problem": "Ein Level-Spielkonzept, das kreative Steuerung mit einem dauerhaften Pflegebereich für Katzen verbindet.",
        "goal": "Ein mobiles 2D-Spiel mit zwei Steuerungen, umgebungsabhängiger Schwierigkeit und dauerhafter Katzenpflege entwickeln.",
        "role": "Unity-/C#-Spieleentwicklung",
        "scope": "Persönliches Unity-/C#-Projekt: Zeichenphysik, zwei Joysticks, Level- und Rettungsfortschritt, zwei Zimmer, Wirtschaft, robuste Spielstände und Android-Vorbereitung.",
        "features": [
          "Zeichenmodus und Direktsteuerung mit Pfoten-Joysticks für Bewegung, Doppelsprung und Ducken",
          "Straße, Wald, Avenue und Neo-Technologie mit freischaltbaren Umgebungen und eigener Schwierigkeit",
          "Mit Mitzi beginnen und sieben weitere Katzen zwischen Level 7 und 70 retten",
          "Zwei Zimmer, Katzen per Tippen oder Joystick führen, Futter, Wasser, Schlaf und Pflege",
          "Möbel platzieren, bewegen, drehen, lagern und verkaufen; eigene Tapeten je Zimmer",
          "Türkische, englische und deutsche Tutorials, versionierte Spielstände und höchstens acht Stunden Offline-Bedürfnisse"
        ],
        "architecture": "Unity Built-in Render Pipeline mit Core-, Drawing-, Levels-, Hub-, UI- und Economy-Modulen. ScriptableObjects definieren Inhalte; JSON mit Schema 5 in PlayerPrefs speichert Fortschritt, Inventar, Zimmer und Bedürfnisse. Die Android-Vorbereitung umfasst ARM64 / IL2CPP und signierte Pakete.",
        "decisions": [
          "Jede Umgebung hat einen eigenen Schwierigkeitsverlauf; alte Spielstände behalten Gesamtfortschritt und gerettete Katzen.",
          "Eine letzte intakte Sicherung schützt Spielstände; Offline-Bedürfnisse ändern sich höchstens über acht Stunden.",
          "Joysticks verfolgen Finger getrennt und setzen Eingaben bei Fokusverlust, Pause und Loslassen zurück.",
          "Werbebelohnungen gelten erst nach vollständiger Wiedergabe und mit Tageslimit."
        ],
        "challenges": [
          "Lücken und Duckpassagen: Physikprüfungen verwenden echte Collider in vier Umgebungen, unterschiedliche Katzengrößen und Bewegungszustände.",
          "Zimmerwechsel, Tippen und Möbelbearbeitung werden getrennt, damit Gesten über UI oder Objekten keine falschen Bewegungen auslösen.",
          "Signierte AAB/APK, API 36 und 16-KB-Kompatibilität sind dokumentiert."
        ],
        "limits": "Das Spiel ist für Android bei Google Play erhältlich; eine iOS-Version gibt es nicht.",
        "caption": "Mitzi überquert einen gezeichneten Eisweg — Spiel-Screenshot, zugeschnitten."
      }
    },
    "sourceRevisions": {
      "Mitzi": "81d21c5150a8d4773c0be1707f5d431e0756cc22"
    }
  },
  {
    "slug": "pin-paper-journal",
    "title": "Scraply",
    "image": "/projects/scraply-landing.webp",
    "liveUrl": "https://scraply.melisauyar.com/",
    "gallery": [
      {
        "image": "/projects/scraply-landing.webp",
        "captions": {
          "tr": "Canlı açılış sayfası: raftaki defterlerden biri açılıp bir anı kartı gösteriyor — scraply.melisauyar.com ekran görüntüsü, 15 Aralık 2026.",
          "en": "Live landing page: one of the shelf journals opens to show a memory card — screenshot of scraply.melisauyar.com, 15 December 2026.",
          "de": "Live-Startseite: Ein Journal im Regal öffnet sich und zeigt eine Erinnerungskarte — Aufnahme von scraply.melisauyar.com, 15. Dezember 2026."
        }
      },
      {
        "image": "/projects/scraply-landing-phone.webp",
        "captions": {
          "tr": "Aynı sayfanın telefon görünümü — scraply.melisauyar.com ekran görüntüsü.",
          "en": "The same page on a phone-sized screen — screenshot of scraply.melisauyar.com.",
          "de": "Dieselbe Seite auf einem Smartphone-Bildschirm — Aufnahme von scraply.melisauyar.com."
        }
      },
      {
        "image": "/projects/scraply-how-it-works.webp",
        "captions": {
          "tr": "Nasıl çalışır adımları ve gizliliği sade bir dille anlatan bölüm — scraply.melisauyar.com ekran görüntüsü.",
          "en": "How-it-works steps and the plain-language privacy section — screenshot of scraply.melisauyar.com.",
          "de": "„So funktioniert’s“ und der Datenschutz in einfachen Worten — Aufnahme von scraply.melisauyar.com."
        }
      }
    ],
    "stack": [
      "Next.js",
      "TypeScript",
      "Supabase Auth",
      "PostgreSQL / RLS",
      "Web Crypto API",
      "IndexedDB",
      "Flutter / Dart"
    ],
    "sources": [
      {
        "label": "README",
        "url": "https://github.com/melisau/pin-paper-journal/blob/main/README.md"
      },
      {
        "label": "Encrypted media",
        "url": "https://github.com/melisau/pin-paper-journal/blob/0962c8064032678f1a7a1e6130e3c09711acac31/lib/asset-repository.ts"
      },
      {
        "label": "Encrypted drafts",
        "url": "https://github.com/melisau/pin-paper-journal/blob/0962c8064032678f1a7a1e6130e3c09711acac31/lib/cloud-drafts.ts"
      },
      {
        "label": "Versioned sync",
        "url": "https://github.com/melisau/pin-paper-journal/blob/0962c8064032678f1a7a1e6130e3c09711acac31/supabase/migrations/011_delta_page_sync.sql"
      },
      {
        "label": "Mobile app",
        "url": "https://github.com/melisau/pin-paper-journal/blob/0962c8064032678f1a7a1e6130e3c09711acac31/mobile/README.md"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/pin-paper-journal"
      }
    ],
    "reviewedAt": "2026-12-15",
    "copy": {
      "tr": {
        "tagline": "Anıların için küçük bir yuva: web'de yayında, yakında Google Play'de olacak uçtan uca şifreli dijital günlük.",
        "problem": "Görsel günlüklerin kişisel içerikleri kolay düzenlemesi kadar, hesabın ve saklanan verinin sınırlarını koruması da önemli.",
        "goal": "Kâğıt defter hissi veren çok sayfalı günlüğü; hesaplara özel veri, cihazda şifrelenen içerik, kurtarma ve yerel taslak korumasıyla web'de ve telefonda aynı şekilde sunmak.",
        "role": "Full-stack geliştirme",
        "scope": "Bireysel full-stack proje: scraply.melisauyar.com'da yayında olan Next.js web uygulaması ve aynı Supabase hesabıyla aynı şifrelemeyi kullanan, Google Play'e hazırlanan Flutter Android uygulaması; görsel defter editörü, vizyon panosu, metin ve medya şifreleme, kurtarma kodu, yedek ve hesap silme.",
        "features": [
          "Deri ve keten kapaklı defter rafı; çizgili, noktalı ve kareli sayfalar, fotoğraf, sticker, washi bant ve kalem çizimi",
          "Gün, hafta, alışkanlık ve ruh hali şablonları; hedef kartları, kolaj düzenleri ve olumlamalarla mantar pano vizyon panosu",
          "Metin, fotoğraf ve çizimleri yüklemeden önce cihazda AES-256-GCM ile şifreleme; Supabase Auth ve sahip bazlı PostgreSQL RLS",
          "Şifreli IndexedDB medya önbelleği, şifreli bekleyen taslaklar ve yalnızca değişen sayfaları gönderen sürüm kontrollü eşitleme",
          "26 karakterlik kurtarma kodu: ilk defter oluşunca bir kez istenir, “sonra hatırlat” seçeneği vardır; parola değişse de içerik açılır",
          "Parolalı defter yedeği; hesabı ve tüm verileri web'den ya da uygulamadan silme",
          "Sunucuda render edilen açılış sayfası (/ ve /tr), SEO metadata, JSON-LD ve site haritası; Türkçe/İngilizce arayüz, sistemi izleyen açık/koyu tema",
          "Flutter Android uygulaması: aynı hesap ve uçtan uca şifreleme, defterlerden ayrı vizyon panosu, basılı tutup sürükleme ve web formatıyla uyumlu kalem çizimi"
        ],
        "architecture": "Next.js App Router → Supabase Auth / PostgreSQL / özel Storage. Metin ve medya tarayıcıda Web Crypto ile, Android uygulamasında aynı formatla şifrelenir; IndexedDB şifreli medya önbelleği tutar. Kayıt RPC'si defter satırını kilitleyip beklenen revizyonu aynı transaction içinde denetler; sonraki kayıtlarda yalnızca değişen şifreli sayfalar ve sayfa sırası gönderilir.",
        "decisions": [
          "Her şifreli değer yeni 96-bit IV kullanır; parola sarma anahtarı rastgele salt ve 600.000 PBKDF2-HMAC-SHA-256 yinelemesiyle türetilir.",
          "Kurtarma kodu 130 rastgele bitlik, I, L, O ve U harflerini içermeyen 26 karakterlik Crockford base32 metnidir; açık biçimi sunucuda tutulmaz.",
          "Parola değişiminde içerik anahtarı değil, sarılmış kopyası yenilenir.",
          "Çizimler en fazla 1600 px / 512 KiB şeffaf WebP olarak şifreli sayfa verisinde saklanır; hesap başına 250 MiB kota sayfa ve dosyaları birlikte sınırlar.",
          "Eşitlemede çakışma otomatik ezilmez; taslak yeni anahtarla ayrı deftere kurtarılır.",
          "Hesap silme önce şifreli defterleri ve Storage dosyalarını temizler, ardından Auth kullanıcısını kaldırır."
        ],
        "challenges": [
          "Metin dışında medyayı korumak: dosya ve metadata ayrı şifrelenir; çözülmüş object URL’leri kullanım sonunda temizlenir.",
          "Kesintide taslağı kaybetmemek: senkronize edilmemiş içerik cihazda yerel olarak şifreli saklanır.",
          "Birden fazla sekmeden eski kayıt: sürüm denetimi eski revizyonu reddeder ve sekme taslaklarını ayırır.",
          "Web ve telefonun aynı defteri açması: iki istemci ortak bir sözleşme ve şifreleme test verileriyle aynı formatı korur."
        ],
        "limits": "README’ye göre ilk güvenlik uygulamasıdır ve hassas veriler için bağımsız güvenlik incelemesi gerekir. Android uygulaması mağazada yayınlanmış olarak sunulmaz; site “Yakında Google Play'de” diyor. Web ve mobil uyumluluğu ortak sözleşme ve şifreleme testleriyle korunur.",
        "caption": "Canlı açılış sayfası — scraply.melisauyar.com ekran görüntüsü, 15 Aralık 2026"
      },
      "en": {
        "tagline": "A little home for your memories: an end-to-end encrypted digital journal, live on the web and coming soon to Google Play.",
        "problem": "A visual journal needs both flexible creative editing and clear boundaries around accounts and stored personal content.",
        "goal": "Offer a multi-page journal with the feel of paper, the same on web and phone, with owner-only data, on-device encryption, recovery and local draft protection.",
        "role": "Full-stack development",
        "scope": "Personal full-stack project: a Next.js web app live at scraply.melisauyar.com and a Flutter Android app being prepared for Google Play, sharing the same Supabase account and encryption; visual notebook editor, vision board, text/media encryption, recovery code, backups and account deletion.",
        "features": [
          "A shelf of leather and linen journals; lined, dotted and grid pages, photos, stickers, washi tape and pen drawing",
          "Day, week, habit and mood templates; a cork-board vision board with goal cards, collage layouts and affirmations",
          "AES-256-GCM encryption of text, photos and drawings on the device before upload; Supabase Auth and owner-scoped PostgreSQL RLS",
          "Encrypted IndexedDB media cache, encrypted pending drafts and versioned sync that sends only changed pages",
          "26-character recovery code, asked for once the first journal exists, with a “remind me later” option; content survives password changes",
          "Password-protected journal backups; delete the account and all data from the web or the app",
          "Server-rendered landing page (/ and /tr) with SEO metadata, JSON-LD and sitemap; Turkish/English interface and light/dark theme that follows the system",
          "Flutter Android app with the same account and end-to-end encryption, a standalone vision board, hold-and-drag editing and pen drawing compatible with the web format"
        ],
        "architecture": "Next.js App Router → Supabase Auth / PostgreSQL / private Storage. Text and media are encrypted with Web Crypto in the browser and in the same format in the Android app; IndexedDB stores encrypted media caches. The save RPC locks the journal row and checks the expected revision in the same transaction; later saves send only the changed encrypted pages plus the page order.",
        "decisions": [
          "Each encrypted value uses a fresh 96-bit IV; wrapping keys use a random salt and 600,000 PBKDF2-HMAC-SHA-256 iterations.",
          "The recovery code is 26 Crockford base32 characters (130 random bits, no I, L, O or U); its readable form is never stored on the server.",
          "Password changes replace the wrapped key, not the content key.",
          "Drawings are stored as transparent WebP (max 1600 px / 512 KiB) inside the encrypted page payload; a 250 MiB per-account allowance covers pages and files together.",
          "Sync never overwrites a conflict; the draft is recovered into a separate journal with a new key.",
          "Account deletion first removes encrypted journals and Storage files, then the Auth user."
        ],
        "challenges": [
          "Protecting media as well as text: files and metadata are encrypted separately, and decrypted object URLs are cleaned up after use.",
          "Preserving interrupted edits: unsynced drafts stay encrypted in local storage on the device.",
          "Stale saves from multiple tabs: revision checks reject old writes and isolate tab drafts.",
          "Opening the same journal on web and phone: both clients follow a shared contract and shared crypto test fixtures."
        ],
        "limits": "The README describes this as an initial security implementation that needs independent review before handling highly sensitive data. The Android app is not presented as a store release; the site says it is coming soon to Google Play. Web/mobile compatibility is guarded by a shared contract and crypto tests.",
        "caption": "Live landing page — screenshot of scraply.melisauyar.com, 15 December 2026"
      },
      "de": {
        "tagline": "Ein kleines Zuhause für Erinnerungen: ein Ende-zu-Ende-verschlüsseltes digitales Journal, live im Web und bald bei Google Play.",
        "problem": "Ein visuelles Tagebuch benötigt flexible Gestaltung und klare Grenzen für Konten und persönliche Inhalte.",
        "goal": "Ein mehrseitiges Journal mit Papiergefühl auf Web und Smartphone gleich anbieten: kontoeigene Daten, Verschlüsselung auf dem Gerät, Wiederherstellung und Schutz lokaler Entwürfe.",
        "role": "Full-Stack-Entwicklung",
        "scope": "Persönliches Full-Stack-Projekt: Next.js-Web-App, live unter scraply.melisauyar.com, und eine Flutter-App für Android in Vorbereitung für Google Play, mit demselben Supabase-Konto und derselben Verschlüsselung; visueller Editor, Vision Board, Text-/Medienverschlüsselung, Wiederherstellungscode, Sicherungen und Kontolöschung.",
        "features": [
          "Ein Regal mit Leder- und Leinen-Journalen; linierte, gepunktete und karierte Seiten, Fotos, Sticker, Washi-Tape und Stiftzeichnungen",
          "Vorlagen für Tag, Woche, Gewohnheiten und Stimmung; ein Vision Board auf Kork mit Zielkarten, Collagen und Affirmationen",
          "AES-256-GCM-Verschlüsselung von Texten, Fotos und Zeichnungen auf dem Gerät vor dem Upload; Supabase Auth und kontobezogenes PostgreSQL RLS",
          "Verschlüsselter IndexedDB-Mediencache, verschlüsselte ausstehende Entwürfe und versionierte Synchronisierung, die nur geänderte Seiten sendet",
          "26-stelliger Wiederherstellungscode, abgefragt sobald das erste Journal existiert, mit „Später erinnern“; Inhalte bleiben bei Passwortwechsel lesbar",
          "Passwortgeschützte Journal-Sicherungen; Konto und alle Daten im Web oder in der App löschen",
          "Serverseitig gerenderte Startseite (/ und /tr) mit SEO-Metadaten, JSON-LD und Sitemap; Türkisch/Englisch und Hell-/Dunkelmodus nach Systemeinstellung",
          "Flutter-App für Android mit demselben Konto und Ende-zu-Ende-Verschlüsselung, eigenständigem Vision Board, Halten-und-Ziehen und zum Web kompatiblem Stiftzeichnen"
        ],
        "architecture": "Next.js App Router → Supabase Auth / PostgreSQL / privater Storage. Text und Medien werden im Browser mit Web Crypto und in der Android-App im selben Format verschlüsselt; IndexedDB speichert verschlüsselte Medien. Der Speicher-RPC sperrt die Journalzeile und prüft die erwartete Revision in derselben Transaktion; spätere Speicherungen senden nur geänderte verschlüsselte Seiten und die Seitenreihenfolge.",
        "decisions": [
          "Jeder verschlüsselte Wert nutzt einen neuen 96-Bit-IV; Schlüsselableitung erfolgt mit zufälligem Salt und 600.000 PBKDF2-HMAC-SHA-256-Iterationen.",
          "Der Wiederherstellungscode besteht aus 26 Crockford-Base32-Zeichen (130 Zufallsbits, ohne I, L, O und U); lesbar wird er nie serverseitig gespeichert.",
          "Passwortänderungen erneuern den verpackten Schlüssel, nicht den Inhaltsschlüssel.",
          "Zeichnungen werden als transparentes WebP (max. 1600 px / 512 KiB) in der verschlüsselten Seite gespeichert; 250 MiB pro Konto gelten für Seiten und Dateien zusammen.",
          "Die Synchronisierung überschreibt keine Konflikte; der Entwurf wird mit neuem Schlüssel in ein eigenes Journal gerettet.",
          "Die Kontolöschung entfernt zuerst verschlüsselte Journale und Storage-Dateien, dann den Auth-Nutzer."
        ],
        "challenges": [
          "Medien ebenso wie Text schützen: Dateien und Metadaten werden separat verschlüsselt, entschlüsselte Object-URLs anschließend freigegeben.",
          "Unterbrochene Bearbeitung: ungesendete Entwürfe bleiben lokal auf dem Gerät verschlüsselt.",
          "Veraltete Speicherungen aus mehreren Tabs: Revisionsprüfung und getrennte Entwürfe verhindern Überschreiben.",
          "Dasselbe Journal im Web und auf dem Smartphone: Beide Clients folgen einem gemeinsamen Vertrag und gemeinsamen Krypto-Testdaten."
        ],
        "limits": "Laut README eine erste Sicherheitsimplementierung, die vor sensiblen Daten unabhängig geprüft werden sollte. Die Android-App wird nicht als Store-Veröffentlichung dargestellt; die Website kündigt sie als bald bei Google Play an. Web/Mobil-Kompatibilität sichern ein gemeinsamer Vertrag und Krypto-Tests.",
        "caption": "Live-Startseite — Aufnahme von scraply.melisauyar.com, 15. Dezember 2026"
      }
    },
    "sourceRevisions": {
      "pin-paper-journal": "0962c8064032678f1a7a1e6130e3c09711acac31"
    },
    "editorialNote": "Renamed to Scraply on 2026-12-06; re-reviewed against GitHub main (0962c80) and the live site scraply.melisauyar.com on 2026-12-15. Images are real screenshots of the live landing page. The Android app is not claimed as a deployed release: the site says it is coming soon to Google Play."
  },
  {
    "slug": "be-a-real-developer",
    "title": "Be a Real Developer",
    "image": "/projects/be-a-real-developer.png",
    "stack": [
      "JavaScript",
      "Node.js",
      "Cloudflare Workers",
      "D1 / Drizzle",
      "Firebase Auth",
      "QuickJS",
      "Docker / Piston",
      "OpenAI API"
    ],
    "sources": [
      {
        "label": "README",
        "url": "https://github.com/melisau/RealDev/blob/main/README.md"
      },
      {
        "label": "Project inventory",
        "url": "https://github.com/melisau/RealDev/blob/eab5f40d7024cb37da0788ba76dd969b62e449c6/PROJECT-STATUS.md"
      },
      {
        "label": "Project acceptance tests",
        "url": "https://github.com/melisau/RealDev/blob/eab5f40d7024cb37da0788ba76dd969b62e449c6/PROJECT-DELIVERY.md"
      },
      {
        "label": "Runner deployment",
        "url": "https://github.com/melisau/RealDev/blob/eab5f40d7024cb37da0788ba76dd969b62e449c6/docs/runner-vds.md"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/RealDev"
      }
    ],
    "reviewedAt": "2026-10-21",
    "copy": {
      "tr": {
        "tagline": "Soru çözmekten çalışan proje teslimine: kanıta dayalı geliştirici pratiği.",
        "problem": "Doğru seçeneği bulmak, kod yazma, hata ayıklama ve bir projeyi teslim etme becerilerini tek başına göstermiyor. Öğrenme geçmişinin hangi tür kanıta dayandığını ayırmak gerekiyor.",
        "goal": "Konu çalışmasını kod laboratuvarı, proje kabul testleri ve kişisel rotalarla birleştirmek; testle doğrulanmış davranışı yazılı öz değerlendirme ve geçici AI geri bildiriminden ayrı göstermek.",
        "role": "Full-stack geliştirme",
        "scope": "Bireysel full-stack proje: iki dilli öğrenme arayüzü, soru ve hata katalogları, hesap izolasyonu, kod sandbox’ı, şablonlu proje teslimi ve kaynak izlenebilirliği.",
        "features": [
          "13 alanda 1.312 TR/EN değerlendirme sorusu; konu araması, açıklama, not ve kayıtlı soru kütüphanesi",
          "Sekiz görevli başlangıç taraması, kişisel öğrenme rotaları ve kod/cevap geçmişi",
          "JavaScript için QuickJS; Python, C# ve Java için sınırlandırılmış Piston kod çalıştırma altyapısı",
          "Python HTTP/SQLite ve .NET proje teslimlerinde kaynak hash’i ve sürümlü sekiz kabul testi; Unity şablonu için ayrı yerel test kapsamı",
          "Hata laboratuvarı, kaynaklı teknik kod incelemeleri ve 24 özgün iki dilli kavram makalesi",
          "Aktif çalışma süresi ve takvim; hesap dışa aktarma, öğrenme sıfırlama ve hesap silme",
          "Rubrik ve öğrenci alıntısına dayanan isteğe bağlı AI geri bildirimi; onaylı ses transkripsiyonu",
          "Cihaz iznine bağlı Web Push hatırlatıcıları, saat dilimi ayarı ve test bildirimi"
        ],
        "architecture": "Vanilla JavaScript arayüz → Firebase kimliği doğrulanan Worker API → D1 / Drizzle. JavaScript görevleri önceden derlenmiş WebAssembly modülü kullanan QuickJS’te çalışır. Piston ve Python/.NET proje kabul servisi kimlik doğrulamalı ayrı gateway’ler kullanır; kalıcı Ubuntu runner için Docker Compose, Caddy, sağlık kontrolü ve geri alma akışı hazırlanmıştır.",
        "decisions": [
          "Her soru sürümü yanıtla birlikte tutulur; cevap anahtarı genel payload’a gönderilmez, not sunucuda hesaplanır.",
          "Test sonucu kaynak SHA-256, görev, motor ve test sürümüyle eşleşmeden beceri kanıtına katılmaz.",
          "Farklı dillerdeki eşdeğer görevler tek kanıt ailesidir; AI geçici değerlendirmesi gerçek test sonucuyla birleştirilmez.",
          "Worker çalışma anında WASM derleyemediği için QuickJS modülü derleme sırasında ayrıştırılır ve önceden derlenmiş olarak yüklenir.",
          "Runner sürümü production dalındaki commit’e bağlanır; sağlık kontrolü başarısız olduğunda önceki sürüme dönüş yolu bulunur."
        ],
        "challenges": [
          "Güvenilmeyen kod: QuickJS bellek/süre bütçeleri ve proje tesliminde sınırlı dosya listesi kullanılır; Python/.NET öğrenci ve test süreçleri ayrı kapsayıcılarda çalışır.",
          "Gerçek proje davranışını ölçmek: HTTP, SQLite, sahip izolasyonu, sürüm ve yeniden başlatma senaryoları özgün kabul testleriyle denetlenir.",
          "Yanıltıcı yetkinlik iddiaları: seçenekli sorular tek başına uzmanlık sayılmaz; notlar, AI yorumu ve sunucu testleri ayrı kanıt türleri olarak gösterilir."
        ],
        "limits": "Soru ve kod kapsamı kaynaklardan doğrulandı; 7/24 runner işletimi, gerçek cihaz bildirimleri ve canlı Unity öğrenci ortamı burada yeniden doğrulanmadı. Mesleki sertifikasyon değildir.",
        "caption": "İngilizce öğrenme paneli"
      },
      "en": {
        "tagline": "From answering questions to submitting working projects: evidence-based developer practice.",
        "problem": "Picking the right option alone does not demonstrate coding, debugging or project delivery. Learning records need to distinguish the kind of evidence behind each result.",
        "goal": "Connect topic practice with code labs, project acceptance tests and personal routes, keeping verified behavior separate from written self-review and provisional AI feedback.",
        "role": "Full-stack development",
        "scope": "Personal full-stack project: bilingual learning UI, question and debugging catalogs, account isolation, code sandboxing, template-based project submissions and source traceability.",
        "features": [
          "1,312 TR/EN assessment questions across 13 areas, with topic search, explanations, notes and a saved-question library",
          "Eight-task initial scan, personal learning routes and answer/code history",
          "QuickJS for JavaScript and a bounded Piston execution integration for Python, C# and Java",
          "Python HTTP/SQLite and .NET submissions with source hashes and eight versioned acceptance tests; separate local Unity template tests",
          "Debugging lab, sourced technical code reviews and 24 original bilingual concept articles",
          "Active study time and calendar, account export, learning reset and account deletion",
          "Optional rubric- and quotation-based AI feedback, plus consent-based audio transcription",
          "Permission-based Web Push reminders, timezone preferences and test notifications"
        ],
        "architecture": "Vanilla JavaScript UI → Firebase-verified Worker API → D1 / Drizzle. JavaScript tasks use QuickJS with a precompiled WebAssembly module. Piston and Python/.NET project acceptance services use separate authenticated gateways; an Ubuntu runner deployment includes Docker Compose, Caddy, health checks and rollback.",
        "decisions": [
          "Answers retain their question version; answer keys stay out of public payloads and grading runs on the server.",
          "A result must match the source SHA-256, assignment, engine and suite version before contributing skill evidence.",
          "Equivalent tasks across languages share one evidence family; provisional AI evaluation is not merged into test verification.",
          "The Worker cannot compile WASM at runtime, so the build extracts the QuickJS module for precompiled loading.",
          "Runner releases reference production-branch commits and include rollback when a health check fails."
        ],
        "challenges": [
          "Untrusted code: QuickJS has memory/time budgets, project files are allowlisted, and Python/.NET learner and tester run in separate containers.",
          "Project behavior: original acceptance checks exercise HTTP, SQLite, owner isolation, versions and restart persistence.",
          "Avoiding inflated proficiency claims: choice answers alone do not establish mastery; notes, AI comments and server tests remain separate evidence types."
        ],
        "limits": "Question and execution scope was reviewed from source; always-on runner operation, device delivery and a live Unity learner environment were not reverified. Not professional certification.",
        "caption": "English learning dashboard"
      },
      "de": {
        "tagline": "Von Fragen zu lauffähigen Projektabgaben: evidenzbasierte Entwicklungspraxis.",
        "problem": "Die richtige Auswahlantwort beweist weder Programmierung noch Debugging oder Projektabgabe. Lernfortschritt muss die Art der zugrunde liegenden Nachweise unterscheiden.",
        "goal": "Themenübungen, Code-Labor, Projektabnahmen und persönliche Lernpfade verbinden; geprüftes Verhalten bleibt von Selbsteinschätzung und vorläufigem KI-Feedback getrennt.",
        "role": "Full-Stack-Entwicklung",
        "scope": "Persönliches Full-Stack-Projekt: zweisprachige Lernoberfläche, Fragen- und Fehlerkataloge, Kontentrennung, Code-Sandbox, vorlagenbasierte Abgaben und Quellennachweise.",
        "features": [
          "1.312 TR/EN-Fragen in 13 Bereichen mit Themensuche, Erklärungen, Notizen und gespeicherten Fragen",
          "Einstiegsscan mit acht Aufgaben, persönliche Lernpfade und Antwort-/Codeverlauf",
          "QuickJS für JavaScript und begrenzte Piston-Anbindung für Python, C# und Java",
          "Python-HTTP/SQLite- und .NET-Abgaben mit Quellcode-Hash und acht versionierten Abnahmetests; separate lokale Unity-Vorlagentests",
          "Fehlerlabor, quellenbasierte Code-Reviews und 24 eigene zweisprachige Fachartikel",
          "Aktive Lernzeit und Kalender, Datenexport, Lernreset und Kontolöschung",
          "Optionales KI-Feedback mit Rubrik und Originalzitaten sowie Audiotranskription mit Zustimmung",
          "Web-Push-Erinnerungen mit Geräteerlaubnis, Zeitzoneneinstellung und Testbenachrichtigung"
        ],
        "architecture": "Vanilla-JavaScript-Oberfläche → Worker-API mit Firebase-Identitätsprüfung → D1 / Drizzle. JavaScript-Aufgaben laufen in QuickJS mit vorkompiliertem WebAssembly-Modul. Piston und Python/.NET-Abnahmen nutzen getrennte authentifizierte Gateways; die Ubuntu-Runner-Konfiguration enthält Docker Compose, Caddy, Gesundheitsprüfung und Rollback.",
        "decisions": [
          "Antworten behalten die Fragenversion; Lösungsschlüssel fehlen im öffentlichen Payload und die Bewertung erfolgt serverseitig.",
          "Ergebnisse müssen zu Quellcode-SHA-256, Aufgabe, Engine und Testsuite passen, bevor sie als Kompetenznachweis zählen.",
          "Gleichwertige Aufgaben in mehreren Sprachen bilden eine Nachweisfamilie; KI-Bewertung bleibt vorläufig.",
          "Da der Worker WASM nicht zur Laufzeit kompiliert, wird das QuickJS-Modul beim Build extrahiert und vorkompiliert eingebunden.",
          "Runner-Releases beziehen sich auf Commits des production-Branches und erlauben Rollback bei fehlgeschlagener Gesundheitsprüfung."
        ],
        "challenges": [
          "Nicht vertrauenswürdiger Code: QuickJS-Zeit-/Speicherlimits, erlaubte Abgabedateien und getrennte Python/.NET-Container für Lernende und Tests.",
          "Projektverhalten prüfen: eigene Tests untersuchen HTTP, SQLite, Kontentrennung, Versionen und Neustarts.",
          "Überhöhte Kompetenzurteile vermeiden: Auswahlantworten, Notizen, KI-Kommentare und serverseitige Tests bleiben unterschiedliche Nachweise."
        ],
        "limits": "Fragen- und Codeumfang wurden anhand der Quellen geprüft; Dauerbetrieb, Gerätebenachrichtigungen und eine Live-Unity-Lernumgebung wurden nicht erneut bestätigt. Keine Berufszertifizierung.",
        "caption": "Englisches Lern-Dashboard"
      }
    },
    "sourceRevisions": {
      "RealDev": "eab5f40d7024cb37da0788ba76dd969b62e449c6"
    }
  },
  {
    "slug": "budget-buddy",
    "title": "Budget Buddy",
    "image": "/projects/budget-buddy.png",
    "stack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase Auth",
      "PostgreSQL",
      "Groq",
      "Docker",
      "Caddy",
      "Resend",
      "GitHub Actions"
    ],
    "sources": [
      {
        "label": "GitHub README",
        "url": "https://github.com/melisau/budget-buddy/blob/main/README.md"
      },
      {
        "label": "Architecture",
        "url": "https://github.com/melisau/budget-buddy/blob/992f4bf555bccca21c515530aa1061b4723084c1/docs/architecture.md"
      },
      {
        "label": "Auth migration",
        "url": "https://github.com/melisau/budget-buddy/blob/992f4bf555bccca21c515530aa1061b4723084c1/docs/supabase-auth-migration.md"
      },
      {
        "label": "VDS hosting",
        "url": "https://github.com/melisau/budget-buddy/blob/992f4bf555bccca21c515530aa1061b4723084c1/docs/vds.md"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/budget-buddy"
      }
    ],
    "reviewedAt": "2026-11-16",
    "copy": {
      "tr": {
        "tagline": "Kişisel bütçeni, tekrarlayan ödemelerini ve aile planlarını tek yerde yönet; özel harcamaların sende kalsın.",
        "problem": "Kişisel harcamalar ile ortak aile planlarını aynı araçta yönetirken özel işlemleri gereksiz yere paylaşmamak gerekiyor.",
        "goal": "Gelir/gider takibini kişisel hedefler, harçlık planı, tekrarlayan ödemeler ve seçici aile paylaşımıyla birleştirmek; özel işlemleri ortak planlardan ayrı tutmak ve elle yapılan tekrar eden işleri otomatikleştirmek.",
        "role": "Full-stack geliştirme ve canlı ortam işletimi",
        "scope": "Bireysel full-stack proje: finans ekranları, Supabase Auth geçişi, sunucu sahiplik/rol kontrolleri, aile iş birliği, özel fiş depolama, onaylı AI işlem taslakları ve tekrarlayan işlemler. Uygulamayı kendi VDS sunucumda Docker ile yayınlıyor; veritabanı migration’larını, e-posta altyapısını ve günlük yedeklemeyi yönetiyorum.",
        "features": [
          "Hesaplar, gelir/gider, transfer, bütçe, rapor ve kişisel tasarruf hedefleri; işlemde banka hesabı isteğe bağlı",
          "Tekrarlayan işlemler ve abonelikler (kira, maaş, fatura, Netflix): işlemler zamanı gelince otomatik oluşur, aynı işlem iki kez yazılmaz",
          "Kategori kuralları: “açıklamada Migros geçiyorsa Market” gibi kurallarla yeni ve CSV’den gelen işlemler otomatik kategorilenir",
          "Bildirimler: bütçe ve hedef uyarıları uygulama içinde, isteğe bağlı günlük e-posta özetiyle",
          "Banka hesabı veya geçmiş işlem gerektirmeden hedef oluşturma; özel aylık harçlık ve tasarruf yüzdesi",
          "Aile grubu, davet ve roller; seçilen hedef ilerlemesini özel işlemleri açmadan paylaşma",
          "Ortak alışveriş listesi ve not; kişisel ya da aileyle paylaşılan istek listelerinde hediye rezervasyonu ve sürpriz modu",
          "Supabase Auth ile doğrulamalı kayıt, parola kurtarma, Google ile giriş ve iki adımlı doğrulama",
          "Özel fiş görselleri, CSV içe/dışa aktarma, Groq finans asistanı ve onay gerektiren sesli işlem taslakları",
          "Profil fotoğrafı veya simge avatar; kurulabilir web uygulaması (PWA) ve Android paketi",
          "Ayrı Türkçe/İngilizce giriş adresleri, canonical/hreflang, sitemap ve yerelleştirilmiş paylaşım metaverisi"
        ],
        "architecture": "Next.js 16 / React 19 / TypeScript → doğrulanmış Supabase Auth oturumuyla server routes → Supabase PostgreSQL, özel Storage ve RLS. Finans grafikleri Recharts; arayüz Tailwind ve shadcn/ui kullanır. Uygulama bir VDS üzerinde Docker konteyneri olarak, Caddy ters vekil sunucusunun arkasında çalışır. Bildirim e-postaları Resend (SMTP) ile gönderilir; günlük bildirim işi sunucudaki zamanlanmış görevle, gizli anahtarla korunan bir uç noktayı çağırır. Groq yalnız yetkilendirilmiş, temizlenmiş finans özetlerini alır.",
        "decisions": [
          "Clerk yerine Supabase Auth kullanılır; kimlik her korumalı kaynağın yanında auth.getUser() ile doğrulanır, istemci başlıklarına güvenilmez.",
          "Eski finans kayıtları korunur; e-posta eşleşmesi otomatik sahiplik vermez, doğrulanmış açık kimlik bağlantısı gerekir.",
          "Sunucu aile üyeliği, owner/member/viewer rolleri ve sürpriz hediye görünürlüğünü denetler; özel işlemler hedef paylaşımından ayrıdır.",
          "Fişler özel bucket ve kısa süreli imzalı URL kullanır; AI kullanıcı açıkça onaylamadan işlem oluşturamaz.",
          "TR/EN girişleri ayrı kanonik adreslerdir; indekslenebilir dil içeriği yalnız tarayıcı tercihine bırakılmaz.",
          "Veritabanı değişiklikleri yalnız ileriye dönük, geriye uyumlu SQL migration’larıdır; uygulama yeni tablo henüz yokken de çalışır, böylece kod migration’dan önce yayına alınabilir.",
          "Tekrarlayan işlemlerde aynı tarihe ait işlemin iki kez oluşması veritabanındaki benzersiz indeksle engellenir; eş zamanlı istekler bile kopya üretemez.",
          "Kategori kuralları kullanıcı başına, büyük/küçük harf duyarsız benzersizdir; bağlı kategori silinince kuralları da silinir."
        ],
        "challenges": [
          "Kimlik sağlayıcı geçişinin kesinti üretmesi: eksik yayın anahtarı tüm sayfalarda 500 yerine güvenli oturum-dışı duruma düşer; migration’lar mevcut veriyi korur.",
          "Aile gizliliği: üye olmayan, bekleyen davetli ve kaldırılan üyeler veri alamaz; hediye sahibi sürpriz rezervasyonları göremez.",
          "Yetki testleri: kişisel işlem sahipliği, aile rolleri ve başka hesaba ait hesap/kategori kullanımı bellek içi servislerle sınanır; şema geçişleri PostgreSQL üzerinde ayrıca doğrulanmıştır.",
          "Ücretsiz planda yedek olmaması: Supabase’in ücretsiz planı otomatik yedek almıyor. Sunucuda her gün veritabanı dökümü ve fiş dosyalarının aynası alınıyor; bunlar sunucudan çıkmadan şifrelenip Backblaze B2’ye gönderiliyor ve 60 gün saklanıyor. Geri yükleme yerel bir kopya üzerinde test edildi."
        ],
        "limits": "İçerik GitHub main dalındaki README, mimari, Auth geçişi ve VDS belgelerine dayanır. Canlı ödeme, AI servis kabulü ve yedekten geri yükleme bu portfolyo güncellemesinde yeniden test edilmedi.",
        "caption": "İngilizce giriş sayfası"
      },
      "en": {
        "tagline": "Manage your personal budget, recurring payments and family plans in one place, while your private spending stays yours.",
        "problem": "Managing personal spending and family plans in one tool should not require sharing private transactions.",
        "goal": "Combine income and expense tracking with personal goals, allowance planning, recurring payments and selective family sharing; keep private transactions separate from shared plans and automate repetitive manual work.",
        "role": "Full-stack development and production operations",
        "scope": "Personal full-stack project: finance screens, Supabase Auth migration, server-side ownership and role checks, family collaboration, private receipt storage, confirmed AI transaction drafts and recurring transactions. I run the app with Docker on my own VDS and manage the database migrations, email infrastructure and daily backups.",
        "features": [
          "Accounts, income/expenses, transfers, budgets, reports and personal savings goals; a bank account is optional on a transaction",
          "Recurring transactions and subscriptions (rent, salary, bills, Netflix): entries are created automatically when due and the same one is never written twice",
          "Category rules: rules such as “description contains Migros → Groceries” categorize new and CSV-imported transactions automatically",
          "Notifications: budget and goal alerts in the app, with an optional daily email digest",
          "Start goals without bank accounts or historical transactions; private monthly allowance and savings percentage",
          "Family groups, invitations and roles; share selected goal progress without exposing private transactions",
          "Shared shopping list and notes; gift reservations and surprise mode on personal or family-shared wishlists",
          "Verified Supabase Auth registration, password recovery, Google sign-in and two-step verification",
          "Private receipt images, CSV import/export, Groq finance assistant and voice transaction drafts requiring confirmation",
          "Profile photo or icon avatar; installable web app (PWA) and an Android package",
          "Separate Turkish/English landing routes, canonical/hreflang, sitemap and localized sharing metadata"
        ],
        "architecture": "Next.js 16 / React 19 / TypeScript → server routes with verified Supabase Auth sessions → Supabase PostgreSQL, private Storage and RLS. Recharts powers the finance charts, with Tailwind and shadcn/ui for the interface. The app runs as a Docker container on a VDS behind a Caddy reverse proxy. Notification emails are sent with Resend (SMTP); a scheduled job on the server calls a secret-protected endpoint for the daily notification run. Groq receives only authorized, sanitized financial summaries.",
        "decisions": [
          "Supabase Auth replaces Clerk; auth.getUser() verifies identity beside each protected resource and client headers are not trusted.",
          "Legacy financial records are preserved; email matching alone grants no ownership, requiring an explicitly verified identity link.",
          "The server enforces family membership, owner/member/viewer roles and surprise-gift visibility; sharing goals does not expose private transactions.",
          "Receipts use private storage and short-lived signed URLs; AI cannot create transactions without explicit confirmation.",
          "TR/EN landings have separate canonical URLs, making localized content independent of browser-only preferences.",
          "Database changes are forward-only, backward-compatible SQL migrations; the app still works before a new table exists, so code can ship ahead of its migration.",
          "A unique database index prevents a recurring transaction from being created twice for the same date; even concurrent requests cannot produce a duplicate.",
          "Category rules are unique per user, case-insensitively; deleting the linked category deletes its rules."
        ],
        "challenges": [
          "Authentication cutover outages: missing publishable configuration falls back safely to signed-out state instead of breaking every page with HTTP 500; migrations preserve existing data.",
          "Family privacy: outsiders, pending invitees and removed members cannot access data, while wishlist owners cannot see surprise reservations.",
          "Authorization tests cover transaction ownership, family roles and foreign account/category access using in-memory services; migrations are separately checked on PostgreSQL.",
          "No backups on the free plan: Supabase’s free plan takes no automatic backups. The server takes a daily database dump and mirrors the receipt files; they are encrypted before leaving the server, sent to Backblaze B2 and kept for 60 days. Restore was tested on a local copy."
        ],
        "limits": "Content is based on the README, architecture, Auth migration and VDS documents on GitHub main. Live payments, AI service acceptance and restoring from backup were not retested for this portfolio update.",
        "caption": "English landing page"
      },
      "de": {
        "tagline": "Persönliches Budget, wiederkehrende Zahlungen und Familienpläne an einem Ort verwalten – private Ausgaben bleiben privat.",
        "problem": "Private Ausgaben und Familienpläne gemeinsam zu verwalten darf keine unnötige Offenlegung persönlicher Transaktionen erfordern.",
        "goal": "Einnahmen und Ausgaben mit persönlichen Zielen, Taschengeldplanung, wiederkehrenden Zahlungen und gezieltem Familienteilen verbinden; private Transaktionen von gemeinsamen Plänen trennen und wiederkehrende Handarbeit automatisieren.",
        "role": "Full-Stack-Entwicklung und Betrieb der Produktivumgebung",
        "scope": "Persönliches Full-Stack-Projekt: Finanzoberflächen, Supabase-Auth-Umstellung, serverseitige Eigentums- und Rollenprüfung, Familienfunktionen, private Belegablage, bestätigte KI-Entwürfe und wiederkehrende Buchungen. Ich betreibe die Anwendung mit Docker auf meinem eigenen VDS und verantworte Datenbankmigrationen, E-Mail-Infrastruktur und tägliche Backups.",
        "features": [
          "Konten, Einnahmen/Ausgaben, Überweisungen, Budgets, Berichte und Sparziele; ein Bankkonto ist bei Buchungen optional",
          "Wiederkehrende Buchungen und Abos (Miete, Gehalt, Rechnungen, Netflix): Einträge entstehen automatisch zum Fälligkeitstermin und werden nie doppelt geschrieben",
          "Kategorieregeln: Regeln wie „Beschreibung enthält Migros → Lebensmittel“ kategorisieren neue und per CSV importierte Buchungen automatisch",
          "Benachrichtigungen: Budget- und Zielhinweise in der App, optional mit täglicher E-Mail-Zusammenfassung",
          "Ziele ohne Bankkonto oder alte Transaktionen starten; privater monatlicher Taschengeldplan und Sparanteil",
          "Familiengruppen, Einladungen und Rollen; ausgewählten Zielfortschritt ohne private Transaktionen teilen",
          "Gemeinsame Einkaufsliste und Notizen; Geschenkreservierungen und Überraschungsmodus auf persönlichen oder mit der Familie geteilten Wunschlisten",
          "Supabase Auth mit bestätigter Registrierung, Passwortwiederherstellung, Google-Anmeldung und Zwei-Faktor-Anmeldung",
          "Private Belegbilder, CSV-Import/-Export, Groq-Finanzassistent und bestätigungspflichtige Sprachentwürfe",
          "Profilfoto oder Symbol-Avatar; installierbare Web-App (PWA) und Android-Paket",
          "Separate türkische/englische Landingpages, Canonical/hreflang, Sitemap und lokalisierte Sharing-Metadaten"
        ],
        "architecture": "Next.js 16 / React 19 / TypeScript → Serverrouten mit geprüfter Supabase-Auth-Sitzung → Supabase PostgreSQL, privater Storage und RLS. Recharts liefert die Finanzdiagramme, Tailwind und shadcn/ui die Oberfläche. Die Anwendung läuft als Docker-Container auf einem VDS hinter einem Caddy-Reverse-Proxy. Benachrichtigungs-E-Mails werden über Resend (SMTP) versendet; ein geplanter Job auf dem Server ruft für den täglichen Benachrichtigungslauf einen per Geheimschlüssel geschützten Endpunkt auf. Groq erhält nur autorisierte, bereinigte Finanzübersichten.",
        "decisions": [
          "Supabase Auth ersetzt Clerk; auth.getUser() prüft die Identität direkt an geschützten Ressourcen statt Client-Headern zu vertrauen.",
          "Bestehende Finanzdaten bleiben erhalten; gleiche E-Mail-Adressen reichen nicht als Eigentumsnachweis, eine geprüfte Zuordnung ist erforderlich.",
          "Der Server prüft Mitgliedschaft, owner/member/viewer-Rollen und Überraschungsgeschenke; geteilte Ziele veröffentlichen keine privaten Transaktionen.",
          "Belege nutzen privaten Storage und kurzlebige signierte URLs; KI erstellt Transaktionen nur nach ausdrücklicher Bestätigung.",
          "TR/EN-Landingpages haben eigene kanonische Adressen und sind nicht allein von Browserpräferenzen abhängig.",
          "Datenbankänderungen sind ausschließlich vorwärtsgerichtete, abwärtskompatible SQL-Migrationen; die Anwendung läuft auch, bevor eine neue Tabelle existiert, sodass Code vor seiner Migration ausgeliefert werden kann.",
          "Ein eindeutiger Datenbankindex verhindert, dass eine wiederkehrende Buchung für dasselbe Datum doppelt entsteht; selbst gleichzeitige Anfragen erzeugen kein Duplikat.",
          "Kategorieregeln sind je Nutzer ohne Beachtung der Groß-/Kleinschreibung eindeutig; wird die verknüpfte Kategorie gelöscht, entfallen auch ihre Regeln."
        ],
        "challenges": [
          "Ausfälle bei der Auth-Umstellung: fehlende Konfiguration führt sicher zu abgemeldet statt überall zu HTTP 500; Migrationen erhalten vorhandene Daten.",
          "Familienprivatsphäre: Außenstehende, unbestätigte und entfernte Mitglieder erhalten keinen Zugriff; Wunschlisteneigentümer sehen keine Überraschungsreservierungen.",
          "Berechtigungstests prüfen Eigentum, Familienrollen und fremde Konten/Kategorien mit In-Memory-Diensten; Migrationen wurden separat mit PostgreSQL geprüft.",
          "Keine Backups im kostenlosen Tarif: Der kostenlose Supabase-Tarif erstellt keine automatischen Backups. Der Server erzeugt täglich einen Datenbank-Dump und spiegelt die Belegdateien; sie werden vor dem Verlassen des Servers verschlüsselt, an Backblaze B2 übertragen und 60 Tage aufbewahrt. Die Wiederherstellung wurde an einer lokalen Kopie getestet."
        ],
        "limits": "Der Inhalt stützt sich auf README, Architektur-, Auth-Umstellungs- und VDS-Dokumente im GitHub-main. Live-Zahlungen, KI-Abläufe und die Wiederherstellung aus dem Backup wurden für diese Portfolioaktualisierung nicht erneut geprüft.",
        "caption": "Englische Startseite"
      }
    },
    "sourceRevisions": {
      "budget-buddy": "992f4bf555bccca21c515530aa1061b4723084c1"
    }
  },
  {
    "slug": "ataturk-digital-archive",
    "title": "Atatürk Digital Archive",
    "image": "https://ataturkarsivi.com/cdn/shop/files/Ataturk.jpg?v=1747747216&width=1200",
    "stack": [
      "Shopify",
      "Liquid",
      "JavaScript",
      "Metafields"
    ],
    "liveUrl": "https://ataturkarsivi.com/",
    "sources": [],
    "links": [],
    "reviewedAt": "2026-10-08",
    "copy": {
      "tr": {
        "tagline": "Tarihî içerikleri keşfetmeyi kolaylaştıran dijital arşiv.",
        "problem": "Geniş bir tarihî içerik koleksiyonunda aranan görsele veya belgeye kolayca ulaşabilmek gerekiyor.",
        "goal": "Çoklu filtreli galeriler ve belge görüntüleme ile içerik keşfini kolaylaştırmak.",
        "role": "BusinessUp · ekip projesine geliştirme katkısı",
        "scope": "BusinessUp ekibinde geliştirmesine katkı verdiğim bölümler: filtreli galeriler, PDF görüntüleme, açık/koyu tema ve etkileşimli içerik bölümleri.",
        "features": [
          "Çoklu filtreli galeriler",
          "PDF belge görüntüleme",
          "Açık/koyu tema",
          "Etkileşimli içerik bölümleri"
        ],
        "architecture": "Shopify teması: arayüz Liquid şablonları ve JavaScript ile kurulur; galeriler ve filtreler Metafields verisiyle oluşturulur.",
        "decisions": [],
        "challenges": [],
        "limits": "İçerik mevcut portfolyo beyanıyla sınırlı. README ile doğrulanmayan mühendislik gerekçeleri, kişisel zorluk hikâyeleri veya başarı ölçümleri eklenmedi.",
        "caption": "Arşivde yer alan fotoğraf"
      },
      "en": {
        "tagline": "A digital archive that makes historical content easier to explore.",
        "problem": "A large historical collection needs clear ways to discover images and documents.",
        "goal": "Make content discovery easier through multi-filter galleries and document viewing.",
        "role": "BusinessUp · development contribution to a team project",
        "scope": "Parts I contributed to as part of the BusinessUp team: filtered galleries, PDF viewing, light/dark theme and interactive content sections.",
        "features": [
          "Multi-filter galleries",
          "PDF document viewing",
          "Light/dark theme",
          "Interactive content sections"
        ],
        "architecture": "Shopify theme: Liquid templates and JavaScript build the interface; galleries and filters are generated from Metafields data.",
        "decisions": [],
        "challenges": [],
        "limits": "Content is limited to the existing portfolio statement. No unverified engineering rationale, personal challenge stories or outcome metrics have been added.",
        "caption": "Photograph from the archive"
      },
      "de": {
        "tagline": "Ein digitales Archiv, das historische Inhalte leichter zugänglich macht.",
        "problem": "Eine große historische Sammlung benötigt übersichtliche Wege zu Bildern und Dokumenten.",
        "goal": "Inhalte durch mehrfach filterbare Galerien und Dokumentansicht leichter auffindbar machen.",
        "role": "BusinessUp · Entwicklungsbeitrag zu einem Teamprojekt",
        "scope": "Bereiche, an denen ich im BusinessUp-Team mitentwickelt habe: Filtergalerien, PDF-Ansicht, Hell-/Dunkelmodus und interaktive Inhaltsbereiche.",
        "features": [
          "Mehrfach filterbare Galerien",
          "PDF-Dokumentansicht",
          "Hell-/Dunkelmodus",
          "Interaktive Inhaltsbereiche"
        ],
        "architecture": "Shopify-Theme: Liquid-Vorlagen und JavaScript bilden die Oberfläche; Galerien und Filter entstehen aus Metafields-Daten.",
        "decisions": [],
        "challenges": [],
        "limits": "Inhalte beschränken sich auf bestehende Portfolioangaben. Ungeprüfte technische Begründungen, persönliche Problemlösungsgeschichten und Erfolgsmetriken wurden nicht ergänzt.",
        "caption": "Foto aus dem Archiv"
      }
    }
  },
  {
    "slug": "shopify-theme-development",
    "title": "Custom Shopify Theme Development",
    "image": null,
    "stack": [
      "Shopify",
      "Liquid",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "sources": [],
    "links": [],
    "reviewedAt": "2026-10-08",
    "copy": {
      "tr": {
        "tagline": "Müşteri ihtiyaçlarına uyarlanan responsive Shopify arayüzleri.",
        "problem": "Hazır mağaza temaları her markanın içerik, tasarım ve alışveriş akışını birebir karşılamıyor.",
        "goal": "Markaya uygun, yeniden kullanılabilir section’lar ve mobil uyumlu mağaza arayüzleri geliştirmek.",
        "role": "Shopify / frontend geliştirme",
        "scope": "Müşteri projelerinde özel Liquid tema ve section geliştirme, responsive uyarlama, performans ve kullanıcı deneyimi çalışmaları.",
        "features": [
          "Özel Liquid section’ları",
          "Responsive HTML/CSS düzenleri",
          "JavaScript ile mağaza etkileşimleri",
          "Markaya uygun tema özelleştirmeleri"
        ],
        "architecture": "Shopify tema katmanı: Liquid şablonları, HTML/CSS sunumu ve JavaScript etkileşimleri.",
        "decisions": [],
        "challenges": [],
        "limits": "Doğrulanmış müşteri demo adresleri, paylaşılabilir kaynak kod ve gerçek mağaza ekran görüntüleri henüz eklenmedi. Temsili stok görsel bu detay sayfasında kullanılmıyor.",
        "caption": ""
      },
      "en": {
        "tagline": "Responsive Shopify storefronts tailored to client needs.",
        "problem": "Off-the-shelf storefront themes do not fit every brand’s content, design and shopping flow.",
        "goal": "Build brand-aligned, reusable sections and mobile-friendly storefront interfaces.",
        "role": "Shopify / frontend development",
        "scope": "Custom Liquid themes and sections, responsive implementation, and performance and user-experience work across client projects.",
        "features": [
          "Custom Liquid sections",
          "Responsive HTML/CSS layouts",
          "JavaScript storefront interactions",
          "Brand-aligned theme customization"
        ],
        "architecture": "Shopify theme layer: Liquid templates, HTML/CSS presentation and JavaScript interactions.",
        "decisions": [],
        "challenges": [],
        "limits": "Verified client demo URLs, shareable source code and real storefront screenshots have not yet been supplied. The stock image is not used on this detail page.",
        "caption": ""
      },
      "de": {
        "tagline": "Responsive Shopify-Oberflächen für individuelle Kundenanforderungen.",
        "problem": "Standard-Shop-Themes passen nicht zu jeder Marke, ihren Inhalten und Einkaufsabläufen.",
        "goal": "Markengerechte, wiederverwendbare Sections und mobilfreundliche Shop-Oberflächen entwickeln.",
        "role": "Shopify-/Frontend-Entwicklung",
        "scope": "Eigene Liquid-Themes und -Sections, responsive Umsetzung sowie Performance- und UX-Arbeit in Kundenprojekten.",
        "features": [
          "Individuelle Liquid-Sections",
          "Responsive HTML-/CSS-Layouts",
          "JavaScript-Shop-Interaktionen",
          "Markengerechte Theme-Anpassung"
        ],
        "architecture": "Shopify-Theme-Ebene: Liquid-Vorlagen, HTML-/CSS-Darstellung und JavaScript-Interaktionen.",
        "decisions": [],
        "challenges": [],
        "limits": "Bestätigte Kunden-Demos, teilbarer Quellcode und echte Shop-Screenshots fehlen noch. Das Stockfoto wird auf dieser Detailseite nicht verwendet.",
        "caption": ""
      }
    }
  },
  {
    "slug": "rogi",
    "title": "Rogi",
    "image": "/projects/rogi.png",
    "stack": [
      "JavaScript",
      "Node.js 24",
      "Neon PostgreSQL",
      "Neon Auth",
      "Babel / parse5",
      "Playwright / Chromium",
      "Vercel"
    ],
    "sources": [
      {
        "label": "README",
        "url": "https://github.com/melisau/Rogi/blob/main/README.md"
      },
      {
        "label": "Verified backlog",
        "url": "https://github.com/melisau/Rogi/blob/6ba7f34d9ed6fdf8a64dc16d53fb7f46d54aa849/TASKS.md"
      },
      {
        "label": "Rendered-page scanner",
        "url": "https://github.com/melisau/Rogi/blob/6ba7f34d9ed6fdf8a64dc16d53fb7f46d54aa849/rogi-landing/server/render.js"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/Rogi"
      }
    ],
    "reviewedAt": "2026-10-21",
    "copy": {
      "tr": {
        "tagline": "Siteyi ve kaynak kodunu incele; bulguyu kanıtıyla takip et, raporları karşılaştır.",
        "problem": "SEO, kaynak kod, güvenlik ve mobil kullanılabilirlik kontrolleri farklı yerlerde kaldığında yayın öncesi eksikler gözden kaçabiliyor.",
        "goal": "Canlı tarama, yerel proje incelemesi ve manuel kontrolleri; önceliklendirilmiş bulgular, düzeltme önerileri ve izlenebilir raporlarla tek çalışma alanında toplamak.",
        "role": "Web uygulaması geliştirme",
        "scope": "Bireysel web uygulaması: iki dilli tanıtım ve denetim arayüzü, URL tarama motoru, yerel AST incelemesi, hesap/proje alanı, kalıcı raporlar ve güvenli ağ taşıması.",
        "features": [
          "TR/EN arayüz ve dil adresleri; canonical, hreflang, sitemap ve yapılandırılmış veri",
          "SEO, JSON-LD ve X-Robots-Tag kontrolleri; kanıt, öncelik, efor ve düzeltme önerileri",
          "İsteğe bağlı en fazla üç aynı-origin ek sayfa ve on iç bağlantı kontrolü; sayfa bazlı ayrı sonuçlar",
          "JavaScript ile oluşan sayfalar için sınırlandırılmış Chromium render desteği",
          "Next.js metadata, generateMetadata, rota ve JSX sinyallerinin kaynak çalıştırmadan Babel AST incelemesi",
          "Hesaplara ait projeler ve proje başına son 20 bulut raporu; açık kullanıcı eylemiyle kayıt",
          "Son 10 yerel rapor, bulgu karşılaştırması, site bazlı notlar ve JSON/CSV dışa aktarma"
        ],
        "architecture": "Node.js tarama taşıması → parse5 / Babel inceleme motoru → hesap ve raporlar için Neon PostgreSQL / yönetilen Neon Auth. Vercel Node taşıması hedef bağlantıda DNS/IP doğrulaması yapar. JavaScript render için Playwright/Chromium ağ istekleri aynı kontrollü taşıma üzerinden geçirilir; Worker yolu güvenli taşıma yoksa taramayı reddeder.",
        "decisions": [
          "Giriş sayfasının puanı ek sayfa puanlarıyla karıştırılmaz; geçti, hata, doğrulanamadı ve uygulanamaz durumları ayrılır.",
          "Yerel proje kodu çalıştırılmaz; AST bulguları dosya/satır kanıtı sunar ve çalışma zamanı doğrulaması gerektiğini belirtir.",
          "Kalıcı kota ham IP yerine HMAC anahtarıyla tutulur; kota servisi erişilemiyorsa tarama güvenli biçimde durur.",
          "Chromium yalnız aynı-origin GET kaynaklarını, istek ve boyut bütçeleri içinde alır; WebSocket ve service worker erişimi engellenir.",
          "Normal raporlar ve notlar tarayıcıda kalır; bulut kaydı yeni sunucu taraması ve hesap sahipliği kontrolü gerektirir."
        ],
        "challenges": [
          "SSRF ve DNS rebinding: Node soket çözümlemesinde public IP seçimi ve her yönlendirmede yeniden doğrulama uygulanır.",
          "SPA taramalarında belirsizlik: render edilmiş DOM ek sinyal sağlar; engellenen kaynaklar veya bütçe sınırı yüzünden doğrulanamayan sonuçlar kesin hata gibi sunulmaz.",
          "Yerel ve bulut raporlarını ayırmak: proje erişimi hesap bazında denetlenir; son 20 rapor sınırı transaction kilitleriyle korunur."
        ],
        "limits": "Kişisel demo Vercel Authentication korumalıdır; herkese açık demo bağlantısı olarak sunulmaz. Kontrol listeleri penetrasyon testi değildir; Core Web Vitals ölçümü ve tüm hesap akışının gerçek tarayıcı kabulü ayrı işlerdir.",
        "caption": "İngilizce giriş sayfası ve temsili rapor"
      },
      "en": {
        "tagline": "Review live sites and source code, follow evidence and compare audit reports.",
        "problem": "Pre-launch gaps can be missed when SEO, source review, security and mobile-usability checks are scattered across tools.",
        "goal": "Bring live scans, local project review and manual checklists into one workspace with prioritized findings, repair guidance and traceable reports.",
        "role": "Web application development",
        "scope": "Personal web application: bilingual landing and audit UI, URL scanning, local AST review, account/project workspace, persistent reports and guarded network transport.",
        "features": [
          "TR/EN UI and localized URLs, canonical links, hreflang, sitemap and structured data",
          "SEO, JSON-LD and X-Robots-Tag checks with evidence, priority, effort and repair guidance",
          "Optional checks of up to three additional same-origin pages and ten internal links, with separate page results",
          "Bounded Chromium rendering for JavaScript-generated pages",
          "Babel AST review of Next.js metadata, generateMetadata, routes and JSX signals without executing project code",
          "Account-owned projects and the latest 20 cloud reports per project, saved through an explicit action",
          "Latest 10 local reports, finding comparison, per-site notes and JSON/CSV export"
        ],
        "architecture": "Node.js scanning transport → parse5 / Babel review engine → Neon PostgreSQL and managed Neon Auth for accounts and reports. The Vercel Node transport validates DNS/IP at connection time. Playwright/Chromium render requests use the same guarded transport; Worker scanning refuses to run without secure transport.",
        "decisions": [
          "The entry score is separate from additional-page scores; pass, fail, unverified and not-applicable states remain distinct.",
          "Local project code is not executed; AST findings include file/line evidence and require runtime verification.",
          "Persistent quotas use HMAC keys rather than raw IPs; scans stop safely when the quota service is unavailable.",
          "Chromium fetches only same-origin GET resources within request/size budgets; WebSockets and service workers are blocked.",
          "Ordinary reports and notes remain in the browser; cloud saving reruns the server scan and verifies account ownership."
        ],
        "challenges": [
          "SSRF and DNS rebinding: Node socket resolution selects public IPs and redirects are revalidated.",
          "Uncertainty on SPA pages: rendered DOM adds evidence, but blocked resources and budget limits do not turn unverified findings into definite failures.",
          "Local versus cloud history: account checks protect projects and transaction locks enforce the latest-20-report limit."
        ],
        "limits": "The personal demo requires Vercel Authentication and is not listed as an open demo. Checklists are not penetration tests; Core Web Vitals and complete real-browser account acceptance are separate work.",
        "caption": "English landing page with illustrative report"
      },
      "de": {
        "tagline": "Websites und Quellcode prüfen, Belege nachvollziehen und Auditberichte vergleichen.",
        "problem": "Vor dem Start werden Lücken leicht übersehen, wenn SEO-, Quellcode-, Sicherheits- und Mobilprüfungen verteilt sind.",
        "goal": "Live-Scans, lokale Projektprüfung und manuelle Checklisten mit priorisierten Befunden, Korrekturhinweisen und nachvollziehbaren Berichten verbinden.",
        "role": "Webanwendungsentwicklung",
        "scope": "Persönliche Webanwendung: zweisprachige Landingpage und Auditoberfläche, URL-Scanner, lokale AST-Prüfung, Konten und Projekte, dauerhafte Berichte und kontrollierter Netzwerkzugriff.",
        "features": [
          "TR/EN-Oberfläche und Sprachadressen mit Canonical, hreflang, Sitemap und strukturierten Daten",
          "SEO-, JSON-LD- und X-Robots-Tag-Prüfung mit Beleg, Priorität, Aufwand und Korrekturhinweis",
          "Optional bis zu drei weitere Same-Origin-Seiten und zehn interne Links mit getrennten Ergebnissen",
          "Begrenztes Chromium-Rendering für durch JavaScript erzeugte Seiten",
          "Babel-AST-Prüfung von Next.js-Metadaten, generateMetadata, Routen und JSX ohne Codeausführung",
          "Kontoeigene Projekte und die letzten 20 Cloud-Berichte je Projekt, ausdrücklich gespeichert",
          "Letzte zehn lokale Berichte, Befundvergleich, Website-Notizen sowie JSON-/CSV-Export"
        ],
        "architecture": "Node.js-Scantransport → parse5-/Babel-Prüfengine → Neon PostgreSQL und verwaltetes Neon Auth für Konten und Berichte. Der Vercel-Node-Transport prüft DNS/IP beim Verbindungsaufbau. Playwright-/Chromium-Anfragen verwenden denselben kontrollierten Transport; der Worker verweigert Scans ohne sicheren Transport.",
        "decisions": [
          "Der Einstiegsscore bleibt von weiteren Seitenscores getrennt; bestanden, Fehler, ungeprüft und nicht anwendbar sind eigene Zustände.",
          "Lokaler Projektcode wird nicht ausgeführt; AST-Befunde liefern Datei-/Zeilenbelege und benötigen Laufzeitprüfung.",
          "Dauerhafte Quoten nutzen HMAC-Schlüssel statt roher IPs; bei Ausfall der Quotenprüfung wird der Scan beendet.",
          "Chromium lädt nur Same-Origin-GET-Ressourcen innerhalb fester Budgets; WebSockets und Service Worker sind gesperrt.",
          "Normale Berichte und Notizen bleiben im Browser; Cloud-Speicherung erfordert erneuten Serverscan und Kontoprüfung."
        ],
        "challenges": [
          "SSRF und DNS-Rebinding: öffentliche IP-Auswahl bei der Socket-Auflösung und erneute Prüfung jeder Weiterleitung.",
          "SPA-Unsicherheit: gerenderter DOM ergänzt Belege; blockierte Ressourcen und Budgetgrenzen erzeugen keine fälschlich sicheren Fehlerurteile.",
          "Lokale und Cloud-Verläufe: Kontoprüfungen schützen Projekte; Transaktionssperren sichern die Grenze von 20 Berichten."
        ],
        "limits": "Die persönliche Demo erfordert Vercel Authentication und wird nicht als offene Demo verlinkt. Checklisten sind keine Penetrationstests; Core Web Vitals und vollständige Browserabnahme sind separate Aufgaben.",
        "caption": "Englische Startseite mit illustrativem Bericht"
      }
    },
    "sourceRevisions": {
      "Rogi": "6ba7f34d9ed6fdf8a64dc16d53fb7f46d54aa849"
    }
  },
  {
    "slug": "navilo",
    "title": "Navilo",
    "image": "/projects/navilo.svg",
    "stack": [
      "Flutter",
      "Dart",
      "Google ML Kit OCR",
      "mobile_scanner",
      "Supabase / PostgreSQL",
      "Python",
      "GitHub Actions"
    ],
    "sources": [
      {
        "label": "README",
        "url": "https://github.com/melisau/Navilo/blob/main/README.md"
      },
      {
        "label": "Project status",
        "url": "https://github.com/melisau/Navilo/blob/300edcb5ab9c55bf6e2f633446802b545873dd1c/docs/NAVILO_PROJE_DURUMU_20261015.md"
      },
      {
        "label": "Mobile UX flow",
        "url": "https://github.com/melisau/Navilo/blob/300edcb5ab9c55bf6e2f633446802b545873dd1c/docs/MOBILE_UX_FLOW.md"
      }
    ],
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/melisau/Navilo"
      }
    ],
    "reviewedAt": "2026-11-14",
    "copy": {
      "tr": {
        "tagline": "Barkodu okut ya da etiketi fotoğrafla; içindekileri şeffaf kurallarla ve kendi tercihlerinle karşılaştır.",
        "problem": "Gıda ve kozmetik etiketleri uzun ve teknik. Aynı ürünü her seferinde yeniden okumak ve ürünleri kişisel ölçütlerle tutarlı biçimde karşılaştırmak zor.",
        "goal": "İçerik metnini barkod veya fotoğraftan bulup kullanıcıya onaylatmak, sürümlü kurallarla karşılaştırmak ve sonucu kaynağı ve sınırlarıyla birlikte göstermek; güvenlik veya tıbbi uygunluk iddiası üretmeden.",
        "role": "Flutter mobil geliştirme",
        "scope": "Bireysel mobil uygulama prototipi: yakalama, inceleme ve sonuç akışı, kural motoru, beslenme tercihleri ve cilt profili, cihazda ürün kütüphanesi, kaynaklı gömülü katalog, Supabase katkı kuyruğu ve veri doğrulama araçları.",
        "features": [
          "Barkod, kamera ve galeri ile ürün yakalama; kırpma/döndürme ve cihaz üzerinde Latin alfabesi OCR",
          "Kişisel kütüphane, onaylı ortak katalog, gömülü Türkiye kataloğu ve dört Open Facts servisinde sıralı barkod araması",
          "Okuma uyarıları, elle düzeltme ve tamamlık onayı içeren ayrı inceleme ekranı; onay verilmeden sonuç açılmaz",
          "Gluten, laktoz, şeker, vegan ve FODMAP tercihleri; 14 yasal alerjen için “içerir” ve “içerebilir” ayrımı",
          "Dokuz soruluk cilt anketi ve kozmetik içeriklerde “uygun görünüyor / dikkat / bilinmiyor” değerlendirmesi",
          "Gıda ve kozmetik bölümleri ayrı, ad/barkod aramalı, isteğe bağlı fotoğraflı cihaz içi ürün kütüphanesi",
          "Açık onayla yalnız metin gönderen topluluk katkısı; kayıtlar moderasyon onayından sonra başkalarına görünür",
          "Türkçe/İngilizce arayüz, büyük dokunma hedefleri ve renklerin yanında metin etiketleri"
        ],
        "architecture": "Flutter arayüz → ürün deposu: cihaz kaydı, gömülü katalog, Open Facts → Supabase / PostgreSQL ortak katalog. Kural eşleştirme ve tercih değerlendirmesi cihazda, sürümlü JSON sözlükleriyle deterministik çalışır. OCR için Google ML Kit, barkod için mobile_scanner kullanılır. Python araçları katalog kayıtlarını denetler.",
        "decisions": [
          "Eşleşme yoksa sonuç “Listemizdeki madde tespit edilmedi” olur; bu bir güvenlik garantisi olarak sunulmaz, eşleşme de tıbbi bulgu sayılmaz.",
          "İsimle bulunan aday ürün otomatik seçilmez; kullanıcı seçer, barkodu ve içeriği ambalajla karşılaştırır.",
          "Eşleştirmeden önce metin sadeleştirilir: OCR’ın düşürdüğü Türkçe harfler ve “E 120”, “E-120”, “E12O” gibi yazımlar tek biçime indirilir; diğer okuma hataları tahmin edilmez.",
          "“Az yağlı” ve “şekersiz” yalnız kullanıcının onayladığı besin değerleriyle ve 1924/2006 sayılı AB Tüzüğü sınırlarıyla değerlendirilir.",
          "Tercihler öneri üretmez; uygulama hiçbir ürün için “uygundur” demez ve eksik kanıt “bilinmiyor” olarak kalır.",
          "Fotoğraflar ve profil paylaşılmaz; katkı yalnız barkodu, ürün adını ve incelenmiş içerik metnini özel moderasyon kuyruğuna gönderir."
        ],
        "challenges": [
          "Barkod ve formül belirsizliği: kontrol basamağı geçmeyen, kanıtı bulunmayan veya çelişen kayıtlar kataloğa alınmaz; karantinada incelemeye ayrılır ve başka boyun formülü kopyalanmaz.",
          "OCR güvenilirliği: başlığın bulunması fotoğrafı tamamlanmış saymaz; metni düzenlemek onayı sıfırlar ve yapısal okuma uyarıları kaydetmeyi engeller.",
          "“İçermez” ifadeleri: olumsuzlama tüm etiketi değil yalnız adı geçen maddeyi etkiler; laktozsuz beyanı buğday eşleşmesini bastırmaz."
        ],
        "limits": "Geliştirme prototipi (0.1.0). Kamera, kırpma ve OCR fiziksel Android cihazda henüz doğrulanmadı; mağaza yayını yoktur. Kural sözlüğü taslaktır ve uzman incelemesi bekler; tıbbi tavsiye değildir.",
        "caption": "Navilo marka simgesi"
      },
      "en": {
        "tagline": "Scan a barcode or photograph a label, then compare the ingredients with transparent rules and your own preferences.",
        "problem": "Food and cosmetic labels are long and technical. Re-reading the same product each time and comparing products consistently against personal criteria is hard.",
        "goal": "Find the ingredient text from a barcode or photo, have the user confirm it, compare it with versioned rules and show the result with its source and limits, without making safety or medical suitability claims.",
        "role": "Flutter mobile development",
        "scope": "Personal mobile app prototype: capture, review and results flow, rule engine, dietary preferences and skin profile, on-device product library, sourced bundled catalogue, Supabase contribution queue and data-verification tooling.",
        "features": [
          "Product capture by barcode, camera or gallery, with crop/rotate and on-device Latin-script OCR",
          "Sequential barcode lookup across the personal library, approved shared catalogue, bundled Turkish catalogue and four Open Facts services",
          "A separate review screen with reading warnings, manual correction and completeness confirmation; results stay locked until confirmed",
          "Gluten, lactose, sugar, vegan and FODMAP preferences, plus “contains” and “may contain” for the 14 regulated allergens",
          "A nine-question skin self-assessment and a “looks suitable / take care / unknown” fit for cosmetic ingredients",
          "An on-device product library with separate food and cosmetics sections, name/barcode search and optional photos",
          "Opt-in, text-only community contributions that become visible to others only after moderation approval",
          "Turkish/English interface, larger touch targets and text labels alongside colours"
        ],
        "architecture": "Flutter UI → product repository: device records, bundled catalogue, Open Facts → Supabase / PostgreSQL shared catalogue. Rule matching and preference evaluation run deterministically on the device from versioned JSON dictionaries. Google ML Kit handles OCR and mobile_scanner handles barcodes. Python tools audit catalogue records.",
        "decisions": [
          "A no-match result reads “No ingredient from our list was detected”; it is not presented as a safety guarantee, and a match is not a medical finding.",
          "A product found by name is never selected automatically; the user chooses it and compares its barcode and ingredients with the package.",
          "Text is folded before matching: Turkish letters dropped by OCR and spellings such as “E 120”, “E-120” and “E12O” become one form; other misreads are not guessed.",
          "“Low fat” and “sugar-free” use only nutrition values the user confirmed, with the limits of Regulation (EC) No 1924/2006.",
          "Preferences do not generate recommendations; the app never states that a product is suitable and missing evidence stays unknown.",
          "Photos and profiles are not shared; a contribution sends only the barcode, product name and reviewed ingredient text to a private moderation queue."
        ],
        "challenges": [
          "Barcode and formula uncertainty: records with a failed check digit, missing evidence or conflicting lists stay out of the catalogue; they are quarantined for review and another size’s formula is never copied.",
          "OCR reliability: detecting a heading does not mark a photo complete; editing the text clears confirmation and structural reading warnings block saving.",
          "“Free-from” wording: negation applies to the named ingredient rather than the whole label; a lactose-free claim does not suppress a wheat match."
        ],
        "limits": "Development prototype (0.1.0). Camera, cropping and OCR have not yet been validated on a physical Android device and there is no store release. The rule dictionary is a draft pending expert review; it is not medical advice.",
        "caption": "Navilo brand mark"
      },
      "de": {
        "tagline": "Barcode scannen oder Etikett fotografieren und die Inhaltsstoffe mit transparenten Regeln und eigenen Präferenzen vergleichen.",
        "problem": "Etiketten von Lebensmitteln und Kosmetik sind lang und technisch. Dasselbe Produkt immer wieder zu lesen und Produkte einheitlich nach persönlichen Kriterien zu vergleichen, ist mühsam.",
        "goal": "Den Inhaltsstofftext per Barcode oder Foto finden, vom Nutzer bestätigen lassen, mit versionierten Regeln vergleichen und das Ergebnis mit Quelle und Grenzen zeigen, ohne Sicherheits- oder medizinische Eignungsaussagen.",
        "role": "Flutter-Mobile-Entwicklung",
        "scope": "Persönlicher Mobile-App-Prototyp: Ablauf aus Erfassung, Prüfung und Ergebnis, Regel-Engine, Ernährungspräferenzen und Hautprofil, Produktbibliothek auf dem Gerät, mitgelieferter Katalog mit Quellen, Supabase-Beitragswarteschlange und Werkzeuge zur Datenprüfung.",
        "features": [
          "Produkterfassung per Barcode, Kamera oder Galerie mit Zuschneiden/Drehen und OCR für lateinische Schrift auf dem Gerät",
          "Barcode-Suche nacheinander in persönlicher Bibliothek, freigegebenem gemeinsamen Katalog, mitgeliefertem Türkei-Katalog und vier Open-Facts-Diensten",
          "Eigene Prüfansicht mit Lesewarnungen, manueller Korrektur und Vollständigkeitsbestätigung; ohne Bestätigung bleibt das Ergebnis gesperrt",
          "Präferenzen für Gluten, Laktose, Zucker, vegan und FODMAP sowie „enthält“ und „kann enthalten“ für die 14 regulierten Allergene",
          "Hautselbsttest mit neun Fragen und Einschätzung „wirkt passend / Vorsicht / unbekannt“ für Kosmetik-Inhaltsstoffe",
          "Produktbibliothek auf dem Gerät mit getrennten Bereichen für Lebensmittel und Kosmetik, Namens-/Barcode-Suche und optionalen Fotos",
          "Freiwillige, rein textbasierte Community-Beiträge, die erst nach Moderationsfreigabe für andere sichtbar werden",
          "Türkische/englische Oberfläche, größere Touch-Ziele und Textlabels zusätzlich zu Farben"
        ],
        "architecture": "Flutter-Oberfläche → Produkt-Repository: Geräteeinträge, mitgelieferter Katalog, Open Facts → gemeinsamer Katalog in Supabase / PostgreSQL. Regelabgleich und Präferenzbewertung laufen deterministisch auf dem Gerät mit versionierten JSON-Wörterbüchern. Google ML Kit übernimmt OCR, mobile_scanner die Barcodes. Python-Werkzeuge prüfen Katalogeinträge.",
        "decisions": [
          "Ohne Treffer lautet das Ergebnis „Kein Inhaltsstoff unserer Liste erkannt“; das ist keine Sicherheitsgarantie, und ein Treffer ist kein medizinischer Befund.",
          "Ein per Namen gefundenes Produkt wird nie automatisch gewählt; der Nutzer wählt es aus und vergleicht Barcode und Inhaltsstoffe mit der Verpackung.",
          "Vor dem Abgleich wird der Text vereinheitlicht: von der OCR ausgelassene türkische Buchstaben und Schreibweisen wie „E 120“, „E-120“ und „E12O“ werden zusammengeführt; andere Lesefehler werden nicht geraten.",
          "„Fettarm“ und „zuckerfrei“ nutzen nur vom Nutzer bestätigte Nährwerte und die Grenzen der Verordnung (EG) Nr. 1924/2006.",
          "Präferenzen erzeugen keine Empfehlungen; die App bezeichnet kein Produkt als geeignet, fehlende Belege bleiben unbekannt.",
          "Fotos und Profile werden nicht geteilt; ein Beitrag sendet nur Barcode, Produktname und geprüften Inhaltsstofftext an eine private Moderationswarteschlange."
        ],
        "challenges": [
          "Unsichere Barcodes und Rezepturen: Einträge mit fehlerhafter Prüfziffer, fehlendem Beleg oder widersprüchlichen Listen kommen nicht in den Katalog; sie bleiben in Quarantäne, und die Rezeptur einer anderen Größe wird nicht kopiert.",
          "OCR-Zuverlässigkeit: Eine erkannte Überschrift gilt nicht als vollständiges Foto; Textänderungen setzen die Bestätigung zurück, strukturelle Lesewarnungen verhindern das Speichern.",
          "„Frei von“-Angaben: Die Verneinung betrifft nur den genannten Stoff, nicht das ganze Etikett; eine Laktosefrei-Angabe unterdrückt keinen Weizentreffer."
        ],
        "limits": "Entwicklungsprototyp (0.1.0). Kamera, Zuschnitt und OCR wurden noch nicht auf einem physischen Android-Gerät abgenommen; es gibt keine Store-Veröffentlichung. Das Regelwörterbuch ist ein Entwurf vor fachlicher Prüfung und keine medizinische Beratung.",
        "caption": "Navilo-Markenzeichen"
      }
    },
    "sourceRevisions": {
      "Navilo": "300edcb5ab9c55bf6e2f633446802b545873dd1c"
    }
  }
];
