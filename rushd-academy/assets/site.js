
      /* Live classes gallery lightbox — classic script, no dependencies. */
      (function () {
        var items = Array.prototype.slice.call(document.querySelectorAll('#photo-gallery .g-item'));
        var box = document.getElementById('lightbox');
        if (!items.length || !box) return;
        var img = document.getElementById('lbImg');
        var cap = document.getElementById('lbCap');
        var count = document.getElementById('lbCount');
        var closeBtn = document.getElementById('lbClose');
        var prevBtn = document.getElementById('lbPrev');
        var nextBtn = document.getElementById('lbNext');
        var idx = 0, lastFocus = null, touchX = null;

        function render() {
          var item = items[idx];
          var pic = item.querySelector('img');
          img.src = pic.getAttribute('src');
          img.alt = pic.getAttribute('alt') || '';
          cap.textContent = item.getAttribute('data-caption') || '';
          count.textContent = (idx + 1) + ' / ' + items.length;
        }
        function open(i, trigger) {
          idx = i; lastFocus = trigger || null;
          render();
          box.hidden = false;
          box.classList.add('open');
          document.body.style.overflow = 'hidden';
          closeBtn.focus();
        }
        function close() {
          box.classList.remove('open');
          box.hidden = true;
          document.body.style.overflow = '';
          if (lastFocus) lastFocus.focus();
        }
        function step(d) { idx = (idx + d + items.length) % items.length; render(); }

        items.forEach(function (item, i) {
          item.addEventListener('click', function () { open(i, item); });
        });
        closeBtn.addEventListener('click', close);
        prevBtn.addEventListener('click', function () { step(-1); });
        nextBtn.addEventListener('click', function () { step(1); });
        box.addEventListener('click', function (e) { if (e.target === box) close(); });
        document.addEventListener('keydown', function (e) {
          if (!box.classList.contains('open')) return;
          if (e.key === 'Escape') close();
          else if (e.key === 'ArrowLeft') step(-1);
          else if (e.key === 'ArrowRight') step(1);
        });
        box.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
        box.addEventListener('touchend', function (e) {
          if (touchX === null) return;
          var dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
          touchX = null;
        }, { passive: true });
      })();
    

      (function () {
        var WA = '8801818787900';
        function waLink(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }

        /* ---------- Mobile menu ---------- */
        var btn = document.getElementById('menuBtn');
        var nav = document.getElementById('mobileNav');
        btn.addEventListener('click', function () {
          var open = nav.classList.toggle('open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
          btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });
        nav.addEventListener('click', function (e) {
          if (e.target.closest('a')) {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });

        /* ---------- Course data (launch catalog) ---------- */
        var CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="COLOR" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
        var COURSES = {
          'noorani-qaida': {
            cat: 'quran', color: '#d97706', bg: '#fdeeda', audEn: 'Kids & Adults', audBn: 'শিশু ও প্রাপ্তবয়স্ক',
            icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2V3ZM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7V3Z"/></svg>',
            en: { name: 'Noorani Qaida', tagline: 'The joyful first step — letters, sounds and first words of the Quran',
              who: "Who it's for: children from around age 5 — our main focus — and complete beginners of any age starting from zero.",
              covers: ['The Arabic alphabet — recognising, pronouncing and writing every letter', 'Joined letters, vowels (harakat) and the basic signs of reading', 'Correct pronunciation of each letter from its proper point (Makharij)', 'Tajweed taught throughout — correct pronunciation and the rules of recitation are part of this course from the very first lesson, as in every Quran course at Rushd Academy', 'Reading simple words and short lines from the Qaida book, step by step', 'Short surahs and daily duas with their meanings, introduced gently'],
              objectives: ['Recognise and pronounce all Arabic letters correctly', 'Read joined words from the Qaida with confidence', 'Move smoothly on to reading the Quran itself'] },
            bn: { name: 'নূরানী কায়দা', tagline: 'আনন্দময় প্রথম ধাপ — কুরআনের হরফ, ধ্বনি ও প্রথম শব্দ',
              who: 'কার জন্য: প্রায় ৫ বছর বয়স থেকে শিশুদের জন্য — আমাদের মূল লক্ষ্য — এবং একদম শুরু থেকে শিখতে চাওয়া যেকোনো বয়সী শিক্ষার্থীর জন্য।',
              covers: ['আরবি বর্ণমালা — প্রতিটি হরফ চেনা, উচ্চারণ ও লেখা', 'যুক্ত হরফ, হরকত এবং পড়ার মৌলিক চিহ্নসমূহ', 'প্রতিটি হরফের সঠিক উচ্চারণস্থল (মাখারিজ) থেকে উচ্চারণ', 'সর্বত্র তাজউইদ শেখানো হয় — সঠিক উচ্চারণ ও তিলাওয়াতের নিয়ম প্রথম পাঠ থেকেই এই কোর্সের অংশ, রুশদ একাডেমির প্রতিটি কুরআন কোর্সের মতোই', 'কায়দা বই থেকে সহজ শব্দ ও ছোট ছোট লাইন ধাপে ধাপে পড়া', 'ছোট সূরা ও দৈনন্দিন দোয়া অর্থসহ মমতায় শেখানো'],
              objectives: ['সব আরবি হরফ সঠিকভাবে চিনতে ও উচ্চারণ করতে পারা', 'আত্মবিশ্বাসের সাথে কায়দার যুক্ত শব্দ পড়তে পারা', 'স্বচ্ছন্দে কুরআন পড়ার দিকে এগিয়ে যাওয়া'] }
          },
          'quran-reading': {
            cat: 'quran', color: '#0e9594', bg: '#dff3f2', audEn: 'Children & Adults', audBn: 'শিশু ও প্রাপ্তবয়স্ক',
            icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0e9594" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6c-1.5-1.8-4-2.5-8-2.5v14c4 0 6.5.7 8 2.5 1.5-1.8 4-2.5 8-2.5v-14c-4 0-6.5.7-8 2.5ZM12 6v14"/></svg>',
            en: { name: 'Quran Reading', tagline: 'From Qaida to fluent reading of the Mushaf (Nazera)',
              who: "Who it's for: children and adults who know the letters and want to read the Quran itself — smoothly, accurately and independently.",
              covers: ['Reading directly from the Mushaf, page by page', 'Joining words fluently without spelling out every letter', 'Tajweed taught throughout — pronunciation and the rules of recitation are corrected in every lesson, from the very first one', 'The everyday signs of the Mushaf — stops, pauses and marks', 'Building reading speed while keeping accuracy', 'Regular revision so fluency keeps growing week by week'],
              objectives: ['Open any page of the Mushaf and read it independently', 'Read with natural flow and correct pronunciation', 'Build a lifelong habit of daily Quran reading'] },
            bn: { name: 'কুরআন রিডিং (নাজেরা)', tagline: 'কায়দা থেকে মুসহাফের সাবলীল পাঠ',
              who: 'কার জন্য: শিশু ও প্রাপ্তবয়স্ক — যারা হরফ চেনে এবং কুরআন নিজে নিজে, সাবলীল, শুদ্ধ ও স্বাধীনভাবে পড়তে চায়।',
              covers: ['মুসহাফ থেকে সরাসরি পৃষ্ঠা ধরে ধরে পড়া', 'প্রতিটি হরফ বানান না করে সাবলীলভাবে শব্দ জোড়া দিয়ে পড়া', 'সর্বত্র তাজউইদ শেখানো হয় — উচ্চারণ ও তিলাওয়াতের নিয়ম প্রতিটি পাঠে সংশোধন করা হয়, একদম প্রথম পাঠ থেকেই', 'মুসহাফের দৈনন্দিন চিহ্ন — ওয়াকফ, থামা ও অন্যান্য নিদর্শন', 'শুদ্ধতা বজায় রেখে পড়ার গতি বাড়ানো', 'নিয়মিত পুনরাবৃত্তি, যাতে সাবলীলতা প্রতি সপ্তাহে বাড়ে'],
              objectives: ['মুসহাফের যেকোনো পৃষ্ঠা খুলে নিজে নিজে পড়তে পারা', 'স্বাভাবিক ছন্দ ও শুদ্ধ উচ্চারণে পড়তে পারা', 'প্রতিদিন কুরআন পড়ার আজীবন অভ্যাস গড়া'] }
          },
          'quran-hifz': {
            cat: 'quran', color: '#0b5d3b', bg: '#dcefe0', audEn: 'Kids & Adults', audBn: 'শিশু ও প্রাপ্তবয়স্ক',
            icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0b5d3b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 13.8 5h-3.6L12 2.5ZM5.5 21.5v-8.2c0-3.6 2.9-6 6.5-6.8 3.6.8 6.5 3.2 6.5 6.8v8.2h-4.2v-5a2.3 2.3 0 0 0-4.6 0v5H5.5ZM3 21.5h18"/></svg>',
            en: { name: 'Quran Hifz', tagline: 'Memorise the Quran — steadily, correctly, and for life',
              who: "Who it's for: children — our main focus — and adults who want to memorise the Quran with a steady plan and revision that makes it stick.",
              covers: ['A personal memorisation plan: a new portion (sabaq), recent revision (sabqi) and older revision (manzil) in every cycle', 'Every verse is recited to the teacher and corrected before it is memorised — so tajweed is taught throughout this course, from the very first lesson', "Small daily portions matched to the student's age, level and pace", "Regular recitation back to the teacher (tasmi') and testing, so memorisation stays firm", 'Begin with Juz Amma and the short surahs, then grow portion by portion'],
              objectives: ['Memorise the set portions with correct pronunciation and tajweed', 'Keep everything memorised before firm through a steady revision routine', 'Build a lifelong love of carrying the Quran in the heart'] },
            bn: { name: 'কুরআন হিফজ', tagline: 'কুরআন মুখস্থ করুন — ধারাবাহিকভাবে, শুদ্ধভাবে, আজীবনের জন্য',
              who: 'কার জন্য: শিশু — আমাদের মূল লক্ষ্য — ও প্রাপ্তবয়স্ক, যারা নিয়মিত পরিকল্পনা ও মজবুত পুনরাবৃত্তির মাধ্যমে কুরআন মুখস্থ করতে চায়।',
              covers: ['ব্যক্তিগত হিফজ পরিকল্পনা: প্রতিটি চক্রে নতুন অংশ (সবক), সাম্প্রতিক পুনরাবৃত্তি (সবকি) ও পুরনো পুনরাবৃত্তি (মানজিল)', 'প্রতিটি আয়াত শিক্ষককে শুনিয়ে সংশোধন করে তবেই মুখস্থ করা হয় — তাই তাজউইদ শেখানো হয় সর্বত্র, একদম প্রথম পাঠ থেকেই', 'শিক্ষার্থীর বয়স, লেভেল ও গতির সাথে মেলানো ছোট দৈনন্দিন অংশ', 'নিয়মিত শিক্ষককে শুনিয়ে দেওয়া (তাসমি) ও পরীক্ষা, যাতে মুখস্থ মজবুত থাকে', 'জুয আম্মা ও ছোট সূরা দিয়ে শুরু, তারপর অংশ ধরে ধরে এগিয়ে যাওয়া'],
              objectives: ['সঠিক উচ্চারণ ও তাজউইদসহ নির্ধারিত অংশ মুখস্থ করা', 'নিয়মিত পুনরাবৃত্তির রুটিনে আগের সব মুখস্থ মজবুত রাখা', 'অন্তরে কুরআন ধারণের আজীবন ভালোবাসা গড়া'] }
          },
          'arabic-beginner': {
            cat: 'arabic', color: '#7c3aed', bg: '#ece4fb', audEn: 'Kids & Adults', audBn: 'শিশু ও প্রাপ্তবয়স্ক',
            icon: '<span class="ar" style="font-size:2.3rem;line-height:1;color:#7c3aed" aria-hidden="true">ع</span>',
            en: { name: 'Arabic Beginner', tagline: 'Start understanding the language of the Quran',
              who: "Who it's for: beginners of any age — children (our main focus) and adults — who want to go beyond reading and begin to understand Arabic itself.",
              covers: ['Reading and writing Arabic script with confidence', 'Core everyday vocabulary, built word by word', 'Simple sentences and polite everyday conversation', 'The most common words of the Quran, met in context', 'Reading short Arabic texts and understanding their meaning'],
              objectives: ['Read and write Arabic script comfortably', 'Hold simple everyday conversations in Arabic', 'Recognise common Quranic words when you recite'] },
            bn: { name: 'আরবি বিগিনার', tagline: 'কুরআনের ভাষা বুঝতে শুরু করুন',
              who: 'কার জন্য: যেকোনো বয়সের নতুন শিক্ষার্থী — শিশু (আমাদের মূল লক্ষ্য) ও প্রাপ্তবয়স্ক — যারা শুধু পড়ার বাইরে গিয়ে আরবি ভাষাটাই বুঝতে শুরু করতে চায়।',
              covers: ['আত্মবিশ্বাসের সাথে আরবি লিপি পড়া ও লেখা', 'দৈনন্দিন জীবনের মূল শব্দভাণ্ডার, শব্দ ধরে ধরে গড়া', 'সহজ বাক্য ও ভদ্র দৈনন্দিন কথোপকথন', 'কুরআনের সবচেয়ে প্রচলিত শব্দগুলো প্রসঙ্গসহ পরিচিতি', 'ছোট ছোট আরবি লেখা পড়ে অর্থ বোঝা'],
              objectives: ['স্বচ্ছন্দে আরবি লিপি পড়তে ও লিখতে পারা', 'আরবিতে সহজ দৈনন্দিন কথোপকথন চালাতে পারা', 'তিলাওয়াতের সময় প্রচলিত কুরআনি শব্দ চিনতে পারা'] }
          },
          'basic-islam': {
            cat: 'arabic', color: '#2563eb', bg: '#dbeafe', audEn: 'Kids & Adults', audBn: 'শিশু ও প্রাপ্তবয়স্ক',
            icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg>',
            en: { name: 'Basic Islam', tagline: 'The complete foundations of Islam, step by step',
              who: "Who it's for: children and adults who want to learn Islam properly from the very beginning — no prior knowledge needed.",
              covers: ['What Islam is — its meaning, its message, and what it means to live as a Muslim', 'Iman (faith) and its pillars — belief in Allah, His angels, His books, His messengers, the Last Day and divine decree', 'Amal (practice) — how faith is lived out in everyday actions', 'Salah (prayer) taught properly, step by step — wudu, the words and movements of the prayer, and praying with focus', 'The basics of fasting (sawm), zakat and hajj — what they are, why we do them and how they are done', 'Everyday duas — the supplications of daily life, learned with their meanings', 'Good character (akhlaq) — honesty, kindness, patience and respect, at home and outside', 'The same careful attention we give to tajweed in our Quran courses is given here to correct practice — every step checked and corrected gently until it is right'],
              objectives: ['Understand what Islam is and what a Muslim believes, with confidence', 'Pray Salah correctly and independently, step by step', 'Know the basics of fasting, zakat and hajj', 'Build everyday duas and good character into daily life'] },
            bn: { name: 'বেসিক ইসলাম', tagline: 'ইসলামের পূর্ণাঙ্গ ভিত্তি, ধাপে ধাপে',
              who: 'কার জন্য: শিশু ও প্রাপ্তবয়স্ক — যারা একদম শুরু থেকে সঠিকভাবে ইসলাম শিখতে চায় — কোনো পূর্বজ্ঞান লাগবে না।',
              covers: ['ইসলাম কী — এর অর্থ, এর বার্তা এবং মুসলিম হিসেবে জীবনযাপনের মানে', 'ঈমান ও এর স্তম্ভসমূহ — আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ, আখিরাত ও তাকদীরের প্রতি বিশ্বাস', 'আমল — দৈনন্দিন কাজকর্মে ঈমান কীভাবে প্রতিফলিত হয়', 'সালাত (নামাজ) ধাপে ধাপে সঠিকভাবে শেখা — অজু, নামাজের দোয়া ও নিয়মকানুন এবং মনোযোগসহ নামাজ', 'রোজা (সাওম), যাকাত ও হজের মৌলিক বিষয় — এগুলো কী, কেন আদায় করি এবং কীভাবে আদায় করা হয়', 'দৈনন্দিন দোয়া — প্রতিদিনের জীবনের দোয়াগুলো অর্থসহ শেখা', 'সুন্দর চরিত্র (আখলাক) — সততা, দয়া, ধৈর্য ও সম্মান, ঘরে ও বাইরে', 'কুরআন কোর্সে তাজউইদে আমরা যে যত্ন দিই, এখানে সঠিক আমলেও সেই একই যত্ন দেওয়া হয় — প্রতিটি ধাপ মমতায় যাচাই ও সংশোধন করা হয়, যতক্ষণ না তা ঠিক হয়'],
              objectives: ['ইসলাম কী এবং একজন মুসলিম কী বিশ্বাস করে — আত্মবিশ্বাসের সাথে বোঝা', 'ধাপে ধাপে সঠিকভাবে ও নিজে নিজে সালাত আদায় করতে পারা', 'রোজা, যাকাত ও হজের মৌলিক বিষয় জানা', 'দৈনন্দিন দোয়া ও সুন্দর চরিত্র জীবনে গড়ে তোলা'] }
          }
        };

        var lang = 'en'; try { var savedLang = localStorage.getItem('rushd-lang'); if (savedLang === 'bn' || savedLang === 'en') lang = savedLang; } catch (e) {}
        function courseText(c) { return COURSES[c][lang] || COURSES[c].en; }

        var historyCardEl = document.getElementById('historyCard');
        function renderCatalog() { if(!document.getElementById('catalogQuran')) return;
          ['quran', 'arabic'].forEach(function (cat) {
            var host = document.getElementById(cat === 'quran' ? 'catalogQuran' : 'catalogArabic');
            if (!host) return;
            host.innerHTML = '';
            var grid = document.createElement('div');
            grid.className = 'courses';
            grid.style.gridTemplateColumns = '';
            Object.keys(COURSES).forEach(function (id) {
              var c = COURSES[id];
              if (c.cat !== cat) return;
              var t = courseText(id);
              var card = document.createElement('article');
              card.className = 'course';
              card.innerHTML =
                '<div class="course-top"><span class="ic-circle" style="background:' + c.bg + '">' + c.icon + '</span>' +
                '<span class="tag audience-tag">' + (lang === 'bn' ? c.audBn : c.audEn) + '</span></div>' +
                '<h3>' + t.name + '</h3>' +
                '<p class="tagline">' + t.tagline + '</p>' +
                '<p class="who">' + t.who + '</p>' +
                '<div class="format"><span>' + (lang === 'bn' ? 'লাইভ ১-অন-১' : 'Live 1-on-1') + '</span><span>' + (lang === 'bn' ? 'গ্রুপ ব্যাচ' : 'Group Batch') + '</span><span>' + (lang === 'bn' ? 'বাংলা / ইংরেজি' : 'Bengali / English') + '</span></div>' +
                '<a class="btn btn-wa" href="'+(document.body.getAttribute('data-base')||'')+'admission/" data-adm data-course="' + COURSES[id].en.name + '">' + (lang === 'bn' ? 'ফ্রি ক্লাস শুরু করুন' : 'Start Free Classes') + '</a>' +
                '<a class="details-link" href="' + (document.body.getAttribute('data-base')||'') + 'course/' + id + '/">' + (lang === 'bn' ? 'কোর্সের বিস্তারিত দেখুন' : 'See course details') + ' <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
              grid.appendChild(card);
            });
            host.appendChild(grid);
            if (cat === 'arabic' && historyCardEl) grid.appendChild(historyCardEl);
          });
        }

        function renderCourseDetail(id) {
          var c = COURSES[id];
          if (!c) return false;
          var t = courseText(id);
          document.getElementById('cdCrumb').textContent = t.name;
          document.getElementById('cdTitle').textContent = t.name;
          document.getElementById('cdTagline').textContent = t.tagline;
          document.getElementById('cdFor').textContent = (lang === 'bn' ? c.audBn : c.audEn);
          function fillList(elId, items) {
            var ul = document.getElementById(elId);
            ul.innerHTML = '';
            items.forEach(function (item) {
              var li = document.createElement('li');
              li.innerHTML = CHECK.replace('COLOR', c.color) + '<span>' + item + '</span>';
              ul.appendChild(li);
            });
          }
          fillList('cdCovers', t.covers);
          fillList('cdObjectives', t.objectives);
          var en = COURSES[id].en.name;
          var cdB1 = document.getElementById('cdTrial1to1');
          cdB1.setAttribute('data-course', en); cdB1.setAttribute('data-mode', 'One-to-One');
          var cdB2 = document.getElementById('cdTrialGroup');
          cdB2.setAttribute('data-course', en); cdB2.setAttribute('data-mode', 'Group Batch');
          return true;
        }

        /* ---------- Static pages: legacy hash redirect + anchors ---------- */
        var PAGE = document.body.getAttribute('data-page') || 'home';
        var currentCourse = document.body.getAttribute('data-course') || null;
        (function legacyHash(){
          var h=location.hash||'';
          var m=h.match(/^#\/course\/([\w-]+)/);
          var base=document.body.getAttribute('data-base')||'';
          if(m){location.replace(base+'course/'+m[1]+'/');return;}
          var m2=h.match(/^#\/(courses|about|instructors|admission|contact|privacy|terms|refund|login)\/?$/);
          if(m2){location.replace(base+m2[1]+'/');return;}
          if(h==='#/home'){history.replaceState(null,'',location.pathname);}
        })();
        document.querySelectorAll('[data-nav]').forEach(function(a){
          a.classList.toggle('active',a.getAttribute('data-nav')===PAGE||(PAGE==='course'&&a.getAttribute('data-nav')==='courses'));
        });
        if(location.hash && location.hash.length>1 && location.hash.indexOf('#/')!==0){
          var t=document.querySelector(location.hash);
          if(t) setTimeout(function(){t.scrollIntoView();},60);
        }
        /* admission pre-selection from query */
        (function(){
          if(PAGE!=='admission')return;
          var q=new URLSearchParams(location.search);
          var course=q.get('course'),mode=q.get('mode');
          var afCourse=document.getElementById('afCourse');
          if(course&&afCourse){for(var i=0;i<afCourse.options.length;i++){if(afCourse.options[i].value===course){afCourse.value=course;break;}}}
          if(mode){var afModeEl=document.getElementById('afMode');if(afModeEl){afModeEl.value=mode;afModeEl.dispatchEvent(new Event('change'));}}
        })();

        /* ---------- Language toggle ---------- */
        var I18N = {
          'nav.home': 'হোম', 'nav.courses': 'কোর্সসমূহ', 'nav.about': 'আমাদের সম্পর্কে', 'nav.instructors': 'শিক্ষকবৃন্দ',
          'nav.admission': 'ভর্তি', 'nav.faq': 'জিজ্ঞাসা', 'nav.contact': 'যোগাযোগ', 'nav.gallery': '📸 ফটো গ্যালারি',
          'nav.studentLogin': 'শিক্ষার্থী লগইন', 'nav.teacherLogin': 'শিক্ষক লগইন',
          'jump.modes': 'শেখার দুটি উপায়', 'jump.trial': 'ফ্রি ট্রায়াল',
          'topbar': 'আপনার প্রথম ৩টি ক্লাস সম্পূর্ণ ফ্রি — কোনো কার্ড, পেমেন্ট বা বাধ্যবাধকতা নেই।', 'topbar.cta': 'বুক করুন →',
          'hero.pill': 'অনলাইন কুরআন ও আরবি শিক্ষা',
          'hero.h1': 'অনলাইনে কুরআন শিখুন, <span class="grn">আপনি <span class="swoosh">যেখানেই থাকুন<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9C60 3 140 3 197 8" fill="none" stroke="#e9a13b" stroke-width="5" stroke-linecap="round" opacity=".9"/></svg></span></span>',
          'hero.sub': 'আপনার সন্তানের জন্য একজন বিশ্বস্ত শিক্ষক — আল-আজহার বিশ্ববিদ্যালয়ের শিক্ষার্থীর কাছে তাজউইদসহ লাইভ এক-এক ক্লাস, বাংলা ও ইংরেজিতে, যুক্তরাজ্য, যুক্তরাষ্ট্র, কানাডা, ইতালি — আপনার পরিবারের সময় অনুযায়ী।',
          'hero.cta1': '৩টি ফ্রি ট্রায়াল ক্লাস শুরু করুন', 'hero.cta2': 'আরও জানুন',
          'hero.note': 'কোনো পেমেন্ট, কার্ড বা বাধ্যবাধকতা নেই — আগে তিনটি আসল ক্লাসে বসুন, তারপর সিদ্ধান্ত নিন।',
          'times.kicker': 'ক্লাসের সময়', 'times.h2': 'আপনার পরিবারের দিনের সাথে মিলিয়ে ক্লাস',
          'times.p': 'শহরজুড়ে মাদরাসায় ছুটতে হবে না। ক্লাস চলে <strong>আপনার</strong> টাইমজোনে — স্কুলের পরে, কাজের পরে, অথবা সাপ্তাহিক ছুটির দিনে:',
          'times.note': 'নমুনা সময় — আপনার সঠিক ক্লাসের সময় WhatsApp-এ একসাথে ঠিক করা হবে।',
          'courses.kicker': 'আমাদের কোর্স', 'courses.h2': 'আপনার পথ বেছে নিন',
          'courses.p': 'প্রতিটি কোর্স একইভাবে শুরু হয়: <strong>৩টি ফ্রি লাইভ ক্লাস</strong>। আগে পড়ানো দেখুন — তারপর সিদ্ধান্ত নিন, কোনো চাপ নেই।',
          'courses.viewAll': 'সব কোর্স দেখুন',
          'hc1.title': 'নূরানী কায়দা', 'hc1.tagline': 'একদম শুরু থেকে কুরআন পড়া শিখুন',
          'hc2.title': 'কুরআন রিডিং (নাজেরা)', 'hc2.tagline': 'কায়দা থেকে মুসহাফের সাবলীল পাঠ',
          'hc3.title': 'আরবি বিগিনার', 'hc3.tagline': 'আপনার আরবি ভাষার দক্ষতা গড়ুন',
          'hc4.title': 'কুরআন হিফজ', 'hc4.tagline': 'কুরআন মুখস্থ করুন — ধারাবাহিকভাবে, শুদ্ধভাবে, আজীবনের জন্য',
          'hc5.title': 'বেসিক ইসলাম', 'hc5.tagline': 'ইসলামের পূর্ণাঙ্গ ভিত্তি, ধাপে ধাপে',
          'soon.badge': 'শীঘ্রই আসছে', 'soon.title': 'ইসলামিক ইতিহাস',
          'soon.tagline': 'যে গল্পগুলো আমাদের উম্মাহকে গড়েছে',
          'soon.p': 'আসন্ন ইসলামিক স্টাডিজ কোর্সের অংশ — শিশু ও প্রাপ্তবয়স্কদের জন্য। ইন শা আল্লাহ, শীঘ্রই চালু হচ্ছে — চালু হলেই ভর্তি খুলবে।',
          'soon.ask': 'WhatsApp-এ জিজ্ঞেস করুন',
          'cta.startFree': 'ফ্রি ক্লাস শুরু করুন', 'cta.details': 'কোর্সের বিস্তারিত দেখুন', 'cta.bookFree': 'আপনার ৩টি ফ্রি ক্লাস বুক করুন',
          'fees.note': '<strong>সৎ ফি:</strong> আপনার ফ্রি ক্লাসের পরে WhatsApp-এ ফি-এর অপশনগুলো খোলামেলা জানানো হয় — <strong>শুরু করতে কোনো পেমেন্ট লাগে না, কখনোই না।</strong>',
          'book.kicker': 'যেভাবে কাজ করে', 'book.h2': 'আপনার ৩টি ফ্রি ট্রায়াল ক্লাস বুক করুন',
          'book.p': 'এগুলোকে উপহার হিসেবে ভাবুন, ডেমো নয়: একজন আসল শিক্ষকের সাথে তিনটি পূর্ণ, আসল ক্লাস — যাতে এক পয়সা খরচের আগেই নিজের চোখে পড়ানো যাচাই করতে পারেন।',
          'about.kicker': 'রুশদ একাডেমি সম্পর্কে', 'about.more': 'আমাদের সম্পর্কে আরও জানুন',
          'faq.kicker': 'জিজ্ঞাসা', 'faq.h2': 'অভিভাবকরা আমাদের যা জিজ্ঞেস করেন',
          'more.kicker': 'রুশদ থেকে আরও', 'more.h2': 'প্রতিদিন ফ্রি ইসলামিক রিসোর্স',
          'final.h2': 'এই সপ্তাহেই হতে পারে আপনার প্রথম ক্লাস',
          'final.p': 'শুধু একটি মেসেজই যথেষ্ট। আমরা আপনার টাইমজোনে সময় ঠিক করে লিংক পাঠিয়ে দেব, আর আপনার সন্তানের কুরআন যাত্রা শুরু হবে — প্রথম ৩টি ক্লাস আমাদের পক্ষ থেকে।',
          'footer.quick': 'কুইক লিংক', 'crumb.home': 'হোম',
          'aboutp.h1': 'রুশদ একাডেমি সম্পর্কে',
          'aboutp.lead': 'একটি অনলাইন ইসলামিক শিক্ষা প্ল্যাটফর্ম — বিশ্বের সর্বত্র পরিবারগুলোর কাছে যোগ্য ও ব্যক্তিগত কুরআন ও আরবি শিক্ষা পৌঁছে দিচ্ছে, বিশেষ করে দেশ থেকে দূরে জীবন গড়া বাংলাভাষী পরিবারগুলোর কাছে।',
          'aboutp.missionH': 'আমাদের লক্ষ্য',
          'aboutp.missionP': 'কুরআনের আলো ও খাঁটি ইসলামিক জ্ঞান সারা বিশ্বে ছড়িয়ে দেওয়া — একজন শিক্ষার্থী, একটি পরিবার করে — যোগ্য, ব্যক্তিগত ও সৎ শিক্ষার মাধ্যমে। আপনি যেখানেই থাকুন, আপনার সন্তানের জন্য একজন বিশ্বস্ত শিক্ষক কখনোই নাগালের বাইরে থাকা উচিত নয়।',
          'aboutp.storyH': 'আমাদের গল্প',
          'aboutp.storyP1': 'রুশদ একাডেমির শুরু একটি সহজ পর্যবেক্ষণ থেকে: যুক্তরাজ্য, যুক্তরাষ্ট্র, কানাডা, ইতালিসহ নানা দেশের অনেক বাংলা পরিবার চায় তাদের সন্তান সুন্দরভাবে কুরআন পড়ুক — কিন্তু ভালো স্থানীয় মাদরাসা সবসময় কাছে থাকে না, আর ভিড়ভরা সাপ্তাহিক ক্লাসে শিশু ব্যক্তিগত মনোযোগ পায় না।',
          'aboutp.storyP2': 'তাই আমরা সেই একাডেমিই বানালাম যেটা আমরা চেয়েছিলাম: লাইভ এক-এক ক্লাস (আর যারা অন্যদের সাথে শিখতে পছন্দ করে তাদের জন্য ছোট নির্দিষ্ট ব্যাচ), বাংলা ও ইংরেজিতে পড়ানো, আপনার পরিবারের দিনের সাথে মেলা সময়ে — আর শুরুতে সবসময় তিনটি ফ্রি ক্লাস, যাতে নিজের চোখেই পড়ানো যাচাই করতে পারেন।',
          'aboutp.founderH': 'আমাদের প্রতিষ্ঠাতা',
          'aboutp.founderP': 'রুশদ একাডেমির প্রতিষ্ঠাতা হাফিজুর রহমান, কায়রোর আল-আজহার বিশ্ববিদ্যালয়ের আরবি ও ইসলামিক স্টাডিজের ছাত্র — বিশ্বের প্রাচীনতম ও সবচেয়ে সম্মানিত ইসলামিক শিক্ষাপ্রতিষ্ঠানগুলোর একটি। তিনি নিজে প্রতিটি শিক্ষার্থীকে মমতা, কাঠামো ও যত্নে পড়ান, এবং ইসলামিক ইনফো টেলিগ্রাম লাইব্রেরিসহ রুশদ পরিবারের ফ্রি ইসলামিক রিসোর্সগুলোর নেতৃত্ব দেন।',
          'aboutp.promiseH': 'আমাদের প্রতিশ্রুতি',
          'aboutp.promise1': 'প্রতিটি ক্লাসে যোগ্য শিক্ষক ও সত্যিকারের ব্যক্তিগত মনোযোগ',
          'aboutp.promise2': 'সৎ আচরণ — ফি আপনার ফ্রি ক্লাসের পরে খোলামেলা জানানো হয়, আগে কখনোই নয়',
          'aboutp.promise3': 'অভিভাবকদের জন্য সংক্ষিপ্ত প্রগ্রেস নোট, যাতে সবসময় জানতে পারেন আপনার সন্তান কেমন করছে',
          'aboutp.promise4': 'টাইমজোন জুড়ে নমনীয় সময়সূচি, সহজে রিশিডিউল করার সুযোগসহ',
          'coursesp.h1': 'আমাদের কোর্সসমূহ',
          'coursesp.lead': 'এগুলোই এখন ভর্তি চলমান কোর্স। প্রতিটি শুরু হয় ৩টি ফ্রি লাইভ ক্লাস দিয়ে — এক-এক অথবা ছোট নির্দিষ্ট ব্যাচে — এবং ট্রায়ালের পরে ফি খোলামেলা জানানো হয়।',
          'cat.quran': 'কুরআন শিক্ষা', 'cat.arabic': 'আরবি ভাষা', 'cat.islamic': 'ইসলামিক স্টাডিজ',
          'cd.covers': 'যা যা পড়ানো হয়', 'cd.objectives': 'যা অর্জন করবেন', 'cd.facts': 'কোর্সের তথ্য',
          'cd.fFor': 'কার জন্য', 'cd.fFormat': 'ফরম্যাট', 'cd.fDuration': 'মেয়াদ', 'cd.fTeacher': 'শিক্ষক', 'cd.fLang': 'ভাষা',
          'cd.formatV': 'লাইভ — এক-এক, অথবা ছোট নির্দিষ্ট ব্যাচ গ্রুপ',
          'cd.durationV': 'নিজের গতিতে পাঠ ধরে ধরে এগোন; পাঠের দৈর্ঘ্য ও সাপ্তাহিক সূচি শুরুর আগে আপনার সাথে ঠিক করা হয়',
          'cd.langV': 'বাংলা / ইংরেজি',
          'cd.feeT': 'ফ্রি ট্রায়াল ক্লাসের পরে ফি জানানো হয়।',
          'cd.feeP': 'আগে ৩টি ফ্রি লাইভ ক্লাসে বসুন। তারপর WhatsApp-এ ফি-এর অপশনগুলো (USD / BDT) খোলামেলা জানানো হবে — শুরু করতে কোনো পেমেন্ট নেই, চালিয়ে যাওয়ার কোনো বাধ্যবাধকতাও নেই।',
          'cd.apply1': 'আবেদন করুন — এক-এক (One-to-One)', 'cd.applyG': 'আবেদন করুন — গ্রুপ ব্যাচ',
          'hero.note2': '৩টি ফ্রি ক্লাস <strong>দুই</strong> মোডেই প্রযোজ্য — One-to-One ও Group Batch। গ্রুপ শিক্ষার্থীরা ট্রায়ালে ব্যাচের আসল ক্লাসেই যোগ দেয়।',
          'modes.kicker': 'শেখার মোড', 'modes.h2': 'শেখার দুটি উপায় — আপনারটি বেছে নিন',
          'modes.p': 'রুশদ একাডেমির প্রতিটি কোর্স দুইভাবে চলে। দুটোই শুরু হয় একই ৩টি ফ্রি ট্রায়াল ক্লাস দিয়ে — আপনার পরিবারের জন্য যেটি মানানসই, সেটি বেছে নিন।',
          'modes.m1h': 'One-to-One (এক-এক)', 'modes.m1p': 'একজন শিক্ষার্থী সরাসরি শিক্ষকের সাথে — শেখার সবচেয়ে ব্যক্তিগত উপায়।',
          'modes.m1a': 'সম্পূর্ণ নমনীয় সময়, আপনার পরিবারের সুবিধা অনুযায়ী', 'modes.m1b': 'ব্যক্তিগত গতি — পাঠ চলে শিক্ষার্থীর নিজের গতিতে', 'modes.m1c': 'ব্যক্তিগত অগ্রগতি পরিকল্পনা, পাঠ ধরে ধরে ট্র্যাক করা',
          'modes.m1cta': 'One-to-One ট্রায়াল বুক করুন',
          'modes.m2h': 'Group Batch (গ্রুপ ব্যাচ)', 'modes.m2p': 'একটি ছোট, নির্দিষ্ট ব্যাচ একসাথে শেখে — একই শিক্ষক, একই সূচি, প্রতি সপ্তাহে।',
          'modes.m2a': 'নির্দিষ্ট শিক্ষক ও নির্দিষ্ট সূচি', 'modes.m2b': 'আসন সীমিত — পূর্ণ হলেই ব্যাচ বন্ধ',
          'modes.m2c': 'একই লেভেলের সহপাঠীদের সাথে শিখুন',
          'modes.m2cta': 'গ্রুপ ট্রায়াল বুক করুন',
          'modes.trial': '<strong>দুই মোডেই ৩টি ফ্রি ট্রায়াল ক্লাস:</strong> গ্রুপ শিক্ষার্থীদের জন্য ট্রায়াল মানে ব্যাচের আসল ক্লাসেই যোগ দেওয়া — যাতে সিদ্ধান্তের আগেই আসল অভিজ্ঞতা পান।',
          'cd.m1h': 'One-to-One (এক-এক)', 'cd.m1p': 'একজন শিক্ষার্থী শিক্ষকের সাথে — সম্পূর্ণ নমনীয় সময়, ব্যক্তিগত গতি ও পাঠ ধরে ধরে ব্যক্তিগত অগ্রগতি ট্র্যাকিং।', 'cd.m1cta': 'One-to-One ট্রায়াল বুক করুন',
          'cd.m2h': 'Group Batch (গ্রুপ ব্যাচ)', 'cd.m2p': 'নির্দিষ্ট শিক্ষক ও নির্দিষ্ট সূচিসহ ছোট নির্দিষ্ট ব্যাচ · আসন সীমিত। আপনার ফ্রি ট্রায়াল মানে ব্যাচের আসল ক্লাসে যোগ দেওয়া।', 'cd.m2cta': 'গ্রুপ ট্রায়াল বুক করুন',
          'adm.selected': 'নির্বাচিত', 'adm.m2e': 'ফ্রি ট্রায়াল = ব্যাচের আসল ক্লাসে যোগ দেওয়া',
          'instp.h1': 'আমাদের শিক্ষকবৃন্দ',
          'instp.lead': 'রুশদ একাডেমিতে পড়ান এর প্রতিষ্ঠাতা নিজে। আমাদের শিক্ষার্থী পরিবার বাড়লে এই পেজে আরও যোগ্য শিক্ষক যোগ হবেন — প্রত্যেকে নিজে বেছে নেওয়া।',
          'instp.role': 'প্রতিষ্ঠাতা ও শিক্ষক',
          'instp.bio': 'আল-আজহার বিশ্ববিদ্যালয়ের আরবি ও ইসলামিক স্টাডিজের ছাত্র হাফিজুর রহমান রুশদ একাডেমি প্রতিষ্ঠা করেছেন, যাতে সর্বত্র বাংলাভাষী পরিবারগুলো একজন বিশ্বস্ত শিক্ষক পায়। বর্তমানে তিনি নিজেই প্রতিটি শিক্ষার্থীকে পড়ান — কুরআন রিডিং, হিফজ ও আরবি — বাংলা ও ইংরেজিতে।',
          'instp.c1': 'চারটি লঞ্চ কোর্সই পড়ান', 'instp.c2': 'এক-এক ও ছোট ব্যাচ ক্লাস', 'instp.c3': 'ধৈর্যশীল, কাঠামোবদ্ধ ও উৎসাহমূলক পড়ানো',
          'instp.cta': 'ওস্তাদ হাফিজুরের কাছে ফ্রি ক্লাস বুক করুন',
          'teacher.site': 'হাফিজুরের ব্যক্তিগত ওয়েবসাইট দেখুন',
          'instp.videoH': 'তাঁর তিলাওয়াত শুনুন',
          'instp.videoP': 'ওস্তাদ হাফিজুরের তিলাওয়াত ও ডেমো ক্লাসের ভিডিও শীঘ্রই এখানে আসবে। ততদিন তাঁর পড়ানো শোনার সেরা উপায় সহজ — একটি ফ্রি ক্লাসে বসুন।',
          'contactp.h1': 'যোগাযোগ করুন',
          'contactp.lead': 'কোনো কোর্স, ক্লাসের সময় বা আপনার সন্তানের লেভেল নিয়ে প্রশ্ন? আমাদের মেসেজ করুন — আমরা নিজে উত্তর দিই, সাধারণত একই দিনে।',
          'contactp.waP': 'আমাদের কাছে পৌঁছানোর দ্রুততম উপায় — আর সব ট্রায়াল ক্লাস এভাবেই বুক হয়।',
          'contactp.emailH': 'ইমেইল', 'contactp.emailP': 'যা বিস্তারিত লিখে জানাতে চান, তার জন্য।',
          'contactp.fbH': 'ফেসবুক', 'contactp.fbP': 'কোর্সের খবর, ইসলামিক রিমাইন্ডার ও একাডেমির আপডেটের জন্য ফেসবুকে আমাদের ফলো করুন।',
          'form.name': 'আপনার নাম', 'form.topic': 'কী বিষয়ে?', 'form.message': 'আপনার মেসেজ',
          'form.sendWa': 'WhatsApp-এ পাঠান',
          'form.waNote': 'এটি আপনার মেসেজ তৈরি অবস্থায় WhatsApp খুলে দেবে — সেখানে send চাপ না দিলে কিছুই পাঠানো হবে না।',
          'admp.h1': 'ভর্তি — সহজ ও শুরুতে ফ্রি',
          'admp.lead': 'ভয়ের কোনো ফর্ম নেই, আগাম কোনো পেমেন্ট নেই। ভর্তি শুরু হয় ৩টি ফ্রি ট্রায়াল ক্লাস দিয়ে — ঠিক কীভাবে হয়, দেখুন।',
          'adm.s1h': 'কোর্স বেছে নিন', 'adm.s1p': 'নূরানী কায়দা, কুরআন রিডিং, কুরআন হিফজ, আরবি বিগিনার, অথবা বেসিক ইসলাম।',
          'adm.s2h': 'মোড বেছে নিন', 'adm.s2p': 'এক-এক (One-to-One) পাঠ, অথবা নির্দিষ্ট শিক্ষক ও সূচিসহ Fixed Batch গ্রুপ।',
          'adm.s3h': 'ব্যাচ বেছে নিন (শুধু গ্রুপে)', 'adm.s3p': 'গ্রুপ ক্লাসের জন্য আপনার সুবিধামতো ব্যাচের দিন ও সময় নিশ্চিত করা হয়।',
          'adm.s4h': 'শিক্ষার্থী ও অভিভাবকের তথ্য', 'adm.s4p': 'শিক্ষার্থীর নাম ও বয়স — আর শিশুদের ক্ষেত্রে অভিভাবকের নাম ও ফোন।',
          'adm.s5h': 'ফ্রি ট্রায়াল ক্লাস', 'adm.s5p': '৩টি ফ্রি লাইভ ক্লাসে অংশ নিন, প্রথমটিতেই লেভেল যাচাইসহ। তারপর সিদ্ধান্ত নিন।',
          'adm.m1h': 'One-to-One ক্লাস', 'adm.m1p': 'একজন শিক্ষার্থী, একজন শিক্ষক — শেখার সবচেয়ে দ্রুত ও ব্যক্তিগত উপায়।',
          'adm.m1a': 'আপনার টাইমজোনে সম্পূর্ণ নমনীয় সময়সূচি', 'adm.m1b': 'শিক্ষার্থীর গতির সাথে ঠিক মিলিয়ে পাঠ', 'adm.m1c': 'পারিবারিক ব্যস্ততায় সহজে রিশিডিউল',
          'adm.m1cta': 'One-to-One ভর্তি শুরু করুন',
          'adm.m2h': 'Fixed Batch গ্রুপ ক্লাস', 'adm.m2p': 'একটি ছোট দল একসাথে শেখে — একই শিক্ষক, একই সূচি, প্রতি সপ্তাহে।',
          'adm.m2a': 'নির্দিষ্ট শিক্ষক, নির্দিষ্ট দিন ও সময়', 'adm.m2b': 'ছোট ব্যাচ — আসন সীমিত, তাই পূর্ণ হলেই ব্যাচ বন্ধ', 'adm.m2c': 'একই লেভেলের সহপাঠীদের সাথে শিখুন',
          'adm.m2cta': 'গ্রুপ ভর্তি শুরু করুন',
          'adm.formH': 'WhatsApp-এ আপনার ভর্তি শুরু করুন',
          'adm.fCourse': 'কোর্স', 'adm.fMode': 'শেখার মোড', 'adm.fBatch': 'পছন্দের ব্যাচের সময়',
          'adm.fStudent': 'শিক্ষার্থীর নাম', 'adm.fAge': 'শিক্ষার্থীর বয়স',
          'adm.fParent': 'অভিভাবকের নাম (শিশু শিক্ষার্থীর ক্ষেত্রে)', 'adm.fPhone': 'অভিভাবক / যোগাযোগের WhatsApp নম্বর',
          'adm.fTz': 'দেশ ও টাইমজোন', 'adm.fTime': 'পছন্দের ক্লাসের সময়',
          'adm.fMsg': 'আর কিছু জানাতে চান? (ঐচ্ছিক)', 'adm.submit': 'WhatsApp-এ ভর্তির অনুরোধ পাঠান',
          'login.h1': 'লগইন',
          'login.lead': 'ভর্তির পরে একাডেমি থেকে শিক্ষার্থী ও শিক্ষকের অ্যাকাউন্ট তৈরি করা হয়। আপনার অ্যাকাউন্ট থাকলে আপনাকে পাঠানো পোর্টাল লিংকটি ব্যবহার করুন — অথবা আমাদের মেসেজ করুন, আবার পাঠিয়ে দেব।',
          'login.studentP': 'ভর্তিকৃত শিক্ষার্থীদের জন্য: আপনার ক্লাস, সূচি ও অগ্রগতি শিক্ষার্থী পোর্টালে থাকে।',
          'login.teacherP': 'রুশদ একাডেমির শিক্ষকদের জন্য: আপনার ব্যাচ, শিক্ষার্থী ও ক্লাসের সূচি।',
          'login.getLink': 'আমার লগইন লিংক নিন',
          'login.notYet': 'এখনো শিক্ষার্থী নন? <a href="../admission/" style="color:var(--green);font-weight:700">৩টি ফ্রি ট্রায়াল ক্লাস</a> দিয়ে শুরু করুন — ভর্তি হলেই আপনার অ্যাকাউন্ট তৈরি হবে।',
          'policy.privacy': 'গোপনীয়তা নীতি', 'policy.terms': 'সেবার শর্তাবলি', 'policy.refund': 'রিফান্ড নীতি',
          'priv.p1': 'রুশদ একাডেমি আপনার পরিবারের গোপনীয়তাকে সম্মান করে। এই পেজে সহজ ভাষায় বলা হয়েছে, আমরা কী তথ্য সংগ্রহ করি এবং কীভাবে তা ব্যবহার করি।',
          'priv.h1': 'আমরা যা সংগ্রহ করি',
          'priv.p2': 'আপনি যোগাযোগ বা ভর্তির সময় যে বিবরণ আমাদের দেন: শিক্ষার্থী ও অভিভাবকের নাম, বয়স, যোগাযোগের নম্বর বা ইমেইল, দেশ ও টাইমজোন, এবং শিক্ষার্থীর শেখার লেভেল ও অগ্রগতি সম্পর্কিত নোট।',
          'priv.h2': 'শিশুদের তথ্য',
          'priv.p3': 'শিশু শিক্ষার্থীদের তথ্য তাদের অভিভাবক দেন এবং তা শুধুমাত্র তাদের ক্লাসের আয়োজন ও পড়ানোর কাজে ব্যবহৃত হয়। আমরা শিশুদের তথ্য অতিরিক্ত যত্নে রাখি, কখনো বিক্রি করি না, বিজ্ঞাপনেও ব্যবহার করি না। অভিভাবক যেকোনো সময় তাদের সন্তানের তথ্য দেখতে, ঠিক করতে বা মুছে দিতে বলতে পারেন।',
          'priv.h3': 'কীভাবে ব্যবহার করি',
          'priv.p4': 'শুধুমাত্র আপনার ক্লাস চালানোর জন্য: সময়সূচি, ক্লাসের লিংক ও রিমাইন্ডার পাঠানো, প্রগ্রেস নোট জানানো এবং ফি পরিচালনা। ক্লাস Zoom বা Google Meet-এ হয়, তাই মিটিংটি সেই সেবাগুলো তাদের নিজস্ব গোপনীয়তা নীতি অনুযায়ী পরিচালনা করে।',
          'priv.h4': 'শেয়ার করা',
          'priv.p5': 'আমরা আপনার তথ্য কারো কাছে বিক্রি বা ভাড়া দিই না। শুধুমাত্র ক্লাস দেওয়ার জন্য যেখানে প্রয়োজন (যেমন মিটিং প্ল্যাটফর্ম) অথবা আইনে বাধ্য হলে শেয়ার করি।',
          'priv.h5': 'যোগাযোগ',
          'priv.p6': 'গোপনীয়তা সংক্রান্ত যেকোনো প্রশ্ন বা অনুরোধের জন্য WhatsApp-এ +880 1818-787900 নম্বরে মেসেজ করুন অথবা <a href="mailto:rushdnetwork@gmail.com">rushdnetwork@gmail.com</a>-এ ইমেইল করুন।',
          'term.p1': 'এই শর্তাবলিতে রুশদ একাডেমির ক্লাস কীভাবে চলে তা বলা হয়েছে। ফ্রি ট্রায়াল ক্লাসের পরে ভর্তি হলে আপনি এতে সম্মত হন।',
          'term.h1': 'ক্লাস',
          'term.p2': 'ক্লাস Zoom বা Google Meet-এ লাইভ অনলাইনে হয়, এক-এক অথবা ছোট নির্দিষ্ট ব্যাচ গ্রুপে। ক্লাসের সময় শিক্ষার্থীর টাইমজোন অনুযায়ী ঠিক করা হয়। কোনো ক্লাস মিস করতে হলে যত আগে সম্ভব WhatsApp-এ জানান, পারস্পরিক সম্মতিতে রিশিডিউল করা হবে।',
          'term.h2': 'ফ্রি ট্রায়াল ক্লাস',
          'term.p3': 'প্রতিটি নতুন শিক্ষার্থী ৩টি ফ্রি ট্রায়াল ক্লাস পায়। এগুলোর জন্য কোনো পেমেন্ট বা কার্ড লাগে না, এবং এগুলো নিলে ভর্তি হতেই হবে এমন বাধ্যবাধকতা নেই।',
          'term.h3': 'ফি ও পেমেন্ট',
          'term.p4': 'ফ্রি ট্রায়াল ক্লাসের পরে ফি খোলামেলা জানানো হয় এবং কোনো পেইড ক্লাস শুরুর আগে আপনার সাথে ঠিক করা হয়। ভর্তির সময়ের চুক্তি অনুযায়ী পেইড ক্লাসের বিল মাসিক হয়। আপনার ক্লাসের সূচি ধরে রাখতে অনুগ্রহ করে সময়মতো পেমেন্ট করুন।',
          'term.h4': 'আচরণ',
          'term.p5': 'আমরা শিক্ষার্থী ও অভিভাবকদের শিক্ষকদের প্রতি শ্রদ্ধাশীল হতে, সময়মতো ক্লাসে যোগ দিতে এবং ক্লাসের লিংক গোপন রাখতে অনুরোধ করি। গ্রুপ ব্যাচে শিক্ষার্থীরা একসাথে শেখে — সহপাঠীদের ব্যক্তিগত তথ্য ক্লাসের বাইরে শেয়ার করা যাবে না।',
          'term.h5': 'পরিবর্তন',
          'term.p6': 'শিক্ষক, সময় বা এই শর্তাবলিতে কখনো পরিবর্তন প্রয়োজন হলে ভর্তিকৃত পরিবারগুলোকে আগেই WhatsApp বা ইমেইলে জানানো হবে।',
          'ref.p1': 'আমরা চাই প্রতিটি পরিবার নিশ্চিন্তে ভর্তি হোক। সেজন্যই ভর্তি সবসময় ৩টি সম্পূর্ণ ফ্রি ক্লাস দিয়ে শুরু হয় — পড়ানো দেখে, চালিয়ে যাওয়ার সিদ্ধান্ত নিয়েই আপনি পেমেন্ট করেন।',
          'ref.h1': 'আমাদের পক্ষ থেকে ক্লাস না হলে',
          'ref.p2': 'আমাদের কারণে কোনো ক্লাস না হলে — যেমন শিক্ষকের জরুরি অবস্থা বা আমাদের পক্ষের কারিগরি ত্রুটি — ক্লাসটি বিনা খরচে রিশিডিউল করা হয়, অথবা রিশিডিউল সম্ভব না হলে ক্রেডিট/রিফান্ড দেওয়া হয়।',
          'ref.h2': 'আপনি থামতে চাইলে',
          'ref.p3': 'কোনো পেইড মাসের মাঝে থামতে চাইলে WhatsApp-এ জানান। ইতিমধ্যে নেওয়া ক্লাস রিফান্ডযোগ্য নয়, তবে অব্যবহৃত প্রিপেইড ক্লাস আপনার ভর্তির সময় সম্মত একাডেমি নীতি অনুযায়ী ন্যায্যভাবে নিষ্পত্তি করা হয় — হিসাবটি আমরা সবসময় খোলামেলা বুঝিয়ে দেব।',
          'ref.h3': 'রিফান্ড যেভাবে দেওয়া হয়',
          'ref.p4': 'অনুমোদিত রিফান্ড সম্ভব হলে আপনি যে মাধ্যমে পেমেন্ট করেছেন সেই মাধ্যমেই ফেরত দেওয়া হয়। অনুরোধ করতে WhatsApp-এ +880 1818-787900 নম্বরে মেসেজ করুন অথবা শিক্ষার্থীর নামসহ rushdnetwork@gmail.com-এ ইমেইল করুন।'
        };

        function applyLang(next) {
          lang = next;
          try { localStorage.setItem('rushd-lang', next); } catch (e) {}
          document.documentElement.lang = next === 'bn' ? 'bn' : 'en';
          var TITLES_BN={"home": "রুশদ একাডেমি — অনলাইন কুরআন ও আরবি ক্লাস | প্রথম ৩টি ক্লাস ফ্রি", "courses": "আমাদের কোর্স | রুশদ একাডেমি", "about": "আমাদের সম্পর্কে | রুশদ একাডেমি", "instructors": "শিক্ষকবৃন্দ | রুশদ একাডেমি", "admission": "ভর্তি — ৩টি ফ্রি ক্লাস দিয়ে শুরু | রুশদ একাডেমি", "contact": "যোগাযোগ | রুশদ একাডেমি", "privacy": "গোপনীয়তা নীতি | রুশদ একাডেমি", "terms": "সেবার শর্তাবলি | রুশদ একাডেমি", "refund": "রিফান্ড নীতি | রুশদ একাডেমি", "login": "লগইন | রুশদ একাডেমি"};
          if(!window.__titleEn) window.__titleEn=document.title;
          document.title = next==='bn' ? (TITLES_BN[PAGE]||window.__titleEn) : window.__titleEn;
          document.body.classList.toggle('lang-bn', next === 'bn');
          document.querySelectorAll('.lang-btn').forEach(function (b) {
            b.classList.toggle('on', b.getAttribute('data-lang') === next);
          });
          document.querySelectorAll('[data-i18n], [data-i18n-html]').forEach(function (el) {
            if (el.getAttribute('data-en') === null) {
              el.setAttribute('data-en', el.innerHTML);
            }
            var key = el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html');
            if (next === 'bn' && I18N[key]) el.innerHTML = I18N[key];
            else el.innerHTML = el.getAttribute('data-en');
          });
          renderCatalog();
          if (currentCourse) renderCourseDetail(currentCourse);
        }
        document.querySelectorAll('.lang-btn').forEach(function (b) {
          b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
        });


        /* ---------- Turnstile verification ---------- */
        function verifyTurnstile(form){
          var err=form.querySelector('.ts-error');
          function fail(m){ if(err){err.textContent=m;err.hidden=false;} if(window.turnstile)try{turnstile.reset(form.querySelector('.cf-turnstile'));}catch(e){} return false; }
          if(err)err.hidden=true;
          var token=(form.querySelector('[name="cf-turnstile-response"]')||{}).value;
          if(!token) return Promise.resolve(fail('Please complete the security check above, then try again. / অনুগ্রহ করে উপরের নিরাপত্তা যাচাইটি সম্পন্ন করে আবার চেষ্টা করুন।'));
          return fetch('/api/turnstile-verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:token})})
            .then(function(r){return r.json().catch(function(){return{};}).then(function(d){return r.ok&&d.success===true?true:fail('Security check failed. Please try again, or message us directly on WhatsApp. / নিরাপত্তা যাচাই ব্যর্থ হয়েছে। আবার চেষ্টা করুন, অথবা সরাসরি WhatsApp-এ মেসেজ করুন।');});})
            .catch(function(){return fail('Could not verify right now. Please check your connection and try again. / এখন যাচাই করা যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।');});
        }

        /* ---------- Contact form → WhatsApp ---------- */
        var cf = document.getElementById('contactForm');
        if(cf) cf.addEventListener('submit', function (e) {
          e.preventDefault();
          var msg = 'Assalamu alaikum! I am ' + document.getElementById('cfName').value.trim() + '.\nTopic: ' + document.getElementById('cfTopic').value + '\n\n' + document.getElementById('cfMsg').value.trim();
          var win = window.open('', '_blank');
          verifyTurnstile(cf).then(function(ok){
            if(!ok){ if(win)win.close(); return; }
            if(win){ win.opener=null; win.location.href=waLink(msg); } else window.open(waLink(msg), '_blank', 'noopener');
          });
        });

        /* ---------- Admission form → WhatsApp ---------- */
        var af = document.getElementById('admissionForm');
        var afMode = document.getElementById('afMode') || {value:'One-to-One',addEventListener:function(){},dispatchEvent:function(){}};
        var afBatchField = document.getElementById('afBatchField');
        afMode.addEventListener('change', function () {
          if(afBatchField) afBatchField.hidden = afMode.value !== 'Group Batch';
        });
        var modeCards = document.querySelectorAll('.mode-card.selectable');
        function syncModeCards() {
          modeCards.forEach(function (card) {
            card.classList.toggle('selected', card.getAttribute('data-mode') === afMode.value);
          });
        }
        modeCards.forEach(function (card) {
          card.addEventListener('click', function (e) {
            if (e.target.closest('a')) return;
            afMode.value = card.getAttribute('data-mode');
            afMode.dispatchEvent(new Event('change'));
            syncModeCards();
          });
        });
        afMode.addEventListener('change', syncModeCards);
        syncModeCards();
        if(af) af.addEventListener('submit', function (e) {
          e.preventDefault();
          var win = window.open('', '_blank');
          var lines = [
            'Assalamu alaikum! I want admission at Rushd Academy.',
            'Course: ' + document.getElementById('afCourse').value,
            'Mode: ' + afMode.value
          ];
          if (afMode.value === 'Group Batch') lines.push('Preferred batch: ' + document.getElementById('afBatch').value);
          lines.push('Student: ' + document.getElementById('afStudent').value.trim() + ' (age ' + document.getElementById('afAge').value + ')');
          var parent = document.getElementById('afParent').value.trim();
          if (parent) lines.push('Parent: ' + parent);
          var phone = document.getElementById('afPhone').value.trim();
          if (phone) lines.push('Contact number: ' + phone);
          var tz = document.getElementById('afTz').value.trim();
          if (tz) lines.push('Country / time zone: ' + tz);
          var time = document.getElementById('afTime').value.trim();
          if (time) lines.push('Preferred time: ' + time);
          var extra = document.getElementById('afMsg').value.trim();
          if (extra) lines.push('Note: ' + extra);
          lines.push('Please book my 3 free trial classes.');
          var url = waLink(lines.join('\n'));
          verifyTurnstile(af).then(function(ok){
            if(!ok){ if(win)win.close(); return; }
            if(win){ win.opener=null; win.location.href=url; } else window.open(url, '_blank', 'noopener');
          });
        });

        /* ---------- Trial / admission CTAs ---------- */
        document.addEventListener('click', function (e) {
          var a = e.target && e.target.closest ? e.target.closest('[data-adm]') : null;
          if (!a) return;
          var course=a.getAttribute('data-course'),mode=a.getAttribute('data-mode');
          if(PAGE==='admission'){
            e.preventDefault();
            var afCourse=document.getElementById('afCourse');
            if(course&&afCourse){for(var i=0;i<afCourse.options.length;i++){if(afCourse.options[i].value===course){afCourse.value=course;break;}}}
            if(mode){afMode.value=mode;afMode.dispatchEvent(new Event('change'));}
            var f=document.getElementById('admissionForm');if(f)f.scrollIntoView({behavior:'smooth',block:'start'});
          } else if(course||mode){
            e.preventDefault();
            var base=document.body.getAttribute('data-base')||'';
            var q=[];if(course)q.push('course='+encodeURIComponent(course));if(mode)q.push('mode='+encodeURIComponent(mode));
            location.href=base+'admission/?'+q.join('&');
          }
        });

        applyLang(lang);
      })();
    

/* ===== Rushd hanging-lantern navigation (2026-12-23) ===== */
(function(){
  "use strict";
  var SVG='<span class="rl-glow"></span><span class="rl-swing"><svg viewBox="0 0 26 40" aria-hidden="true" focusable="false">'
    +'<line x1="13" y1="0" x2="13" y2="7" stroke="#b8860b" stroke-width="1.6"/>'
    +'<circle cx="13" cy="8.6" r="2.1" fill="none" stroke="#b8860b" stroke-width="1.5"/>'
    +'<path d="M6 15 L13 10.6 L20 15 Z" fill="#c9971c"/>'
    +'<path d="M7.2 15 h11.6 l1.7 12.4 a2 2 0 0 1 -2 2.3 H7.5 a2 2 0 0 1 -2 -2.3 Z" fill="#8a5a10"/>'
    +'<path d="M9 16.4 h8 l1.1 10.6 H7.9 Z" fill="#ffd97a"/>'
    +'<ellipse cx="13" cy="21.8" rx="2.5" ry="3.6" fill="#fff3c4"/>'
    +'<ellipse cx="13" cy="22.6" rx="1.2" ry="2" fill="#ffb340"/>'
    +'<path d="M13 16.4 v10.6 M9.6 16.4 l-.8 10.6 M16.4 16.4 l.8 10.6" stroke="#8a5a10" stroke-width="1" fill="none"/>'
    +'<rect x="8" y="29.7" width="10" height="2.2" rx="1" fill="#c9971c"/>'
    +'<circle cx="13" cy="34.6" r="1.7" fill="#c9971c"/>'
    +'<path d="M13 36.3 v3" stroke="#b8860b" stroke-width="1.4"/></svg></span>';

  function initLantern(nav, itemSel, activeSel, mode){
    if(!nav || nav.dataset.rushdLantern) return;
    nav.dataset.rushdLantern="1";
    if(getComputedStyle(nav).position==="static") nav.style.position="relative";
    var lantern=document.createElement("span");
    lantern.className="rushd-lantern";
    lantern.setAttribute("aria-hidden","true");
    lantern.innerHTML=SVG;
    nav.appendChild(lantern);
    var current=null, raf=0;

    function items(){ return Array.prototype.slice.call(nav.querySelectorAll(itemSel)); }
    function activeItem(){ return nav.querySelector(activeSel) || items()[0] || null; }
    function place(item, animate){
      if(!item || !item.offsetParent && item.offsetWidth===0){ lantern.classList.remove("show"); return; }
      if(lantern.parentNode!==nav) nav.appendChild(lantern);
      var x,y;
      if(mode==="side"){ /* vertical list: hang at the right end of the row */
        x=item.offsetLeft+item.offsetWidth-26;
        y=item.offsetTop+item.offsetHeight/2-20;
      }else{ /* horizontal bar: hang above the item, tip just over its top edge */
        x=item.offsetLeft+item.offsetWidth/2;
        y=item.offsetTop-30;
      }
      if(current && current!==item) current.classList.remove("lantern-lit");
      current=item;
      item.classList.add("lantern-lit");
      lantern.style.transform="translate("+x+"px,"+y+"px)";
      lantern.classList.add("show");
      if(animate){
        lantern.classList.remove("swing");
        void lantern.offsetWidth;
        lantern.classList.add("swing");
      }
    }
    function toActive(animate){ place(activeItem(), animate); }
    function schedule(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(function(){ toActive(false); }); }

    nav.addEventListener("pointerover",function(e){
      var it=e.target.closest?e.target.closest(itemSel):null;
      if(it && nav.contains(it)) place(it,true);
    });
    nav.addEventListener("pointerleave",function(){ toActive(true); });
    nav.addEventListener("focusin",function(e){
      var it=e.target.closest?e.target.closest(itemSel):null;
      if(it && nav.contains(it)) place(it,true);
    });
    nav.addEventListener("focusout",function(){ setTimeout(function(){ if(!nav.contains(document.activeElement)) toActive(true); },0); });
    nav.addEventListener("click",function(e){
      var it=e.target.closest?e.target.closest(itemSel):null;
      if(it && nav.contains(it)) place(it,true);
      setTimeout(schedule,60); setTimeout(schedule,350);
    });
    window.addEventListener("resize",schedule);
    if(window.MutationObserver){
      new MutationObserver(function(muts){
        for(var i=0;i<muts.length;i++){
          if(muts[i].type==="childList" || muts[i].attributeName==="class"){ schedule(); return; }
        }
      }).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
    }
    schedule(); setTimeout(schedule,300); setTimeout(schedule,1200);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  }

  function boot(){
    initLantern(document.querySelector("nav.main"), "a", "a.active", "top");
    initLantern(document.querySelector(".mobile-nav"), "a:not(.btn)", "a.active", "side");
    initLantern(document.querySelector("nav.tabsbar"), "button[data-tab]", "button.on", "top");
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot);
  else boot();
  /* Panel shell renders after login; keep watching until tabsbar exists. */
  var tries=0, iv=setInterval(function(){
    boot();
    if(document.querySelector("nav.tabsbar") || ++tries>40) clearInterval(iv);
  },500);
})();
