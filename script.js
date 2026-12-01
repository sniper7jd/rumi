(function () {
      'use strict';

      /**
       * Verified Margin Annotation Data for Poem I (Quatrain 395/1314) & Poem II (Quatrain 81)
       */
      const ANNOTATIONS = {
        poem1: [
          {
            redacted: 'wrongdoing and rightdoing',
            restored: 'Islam and unbelief (kufr-o islām)',
            persian: 'کفر و اسلام',
            category: 'Theological Erasure',
            explanation:
              'Barks replaces the strict Islamic theological categories of Iman/Islam (islām) and unbelief (kufr) with generic secular morality. Rumi is not offering a vague slogan against rules; he is speaking inside Islamic theology to point toward mystical union with God.',
            citation: 'Ali (2017); Gamard & Farhadi (2008); Safi (2018)',
          },
          {
            redacted: 'there is a field',
            restored: "a 'desert plain' (sahrā'īst)",
            persian: 'صحراییست',
            category: 'Spatial Metaphor Shift',
            explanation:
              'Barks softens the stark Persian sahrā (a vast, austere desert plain symbolizing non-being and spiritual annihilation, fanā’) into a comfortable pastoral meadow.',
            citation: 'Gamard & Farhadi (2008)',
          },
          {
            redacted: 'When the soul lies down in that grass',
            restored: "The knower (of God) ['āref] ... will prostrate (in prayer) [sar-rā be-neh-ad]",
            persian: 'عارف ... سر را بنهد',
            category: 'Prostration & Gnosis Erased',
            explanation:
              'Rumi names the ‘āref (gnostic/knower of God grounded in spiritual gnosis, ‘irfān) who lays down his head in humble prostration (sar-rā be-neh-ad). Barks replaces an explicit act of Muslim prostration with leisurely napping in grass.',
            citation: 'Gamard & Farhadi (2008)',
          },
          {
            redacted: 'Ideas, language, even the phrase each other...',
            restored: "neither Islam nor unbelief, nor any 'where' (lā-makān)",
            persian: 'نه کفر و نه اسلام و نه آنجا جاییست',
            category: 'Apophatic Transcendence',
            explanation:
              'Rumi’s transcendence into “no-where” (lā-makān) occurs strictly within Islamic mystical theology—pointing to ego-annihilation (fanā’) and divine oneness—not modern secular relativism.',
            citation: 'Ogunnaike (2016); Lewis (2000)',
          },
        ],
        poem2: [
          {
            redacted: 'empty and frightened',
            restored: "ruined, ruined (by 'wine') [kharāb]",
            persian: 'خرابیم خراب',
            category: 'Apophatic Metaphor Flattened',
            explanation:
              'Kharāb links to kharābāt (the Sufi wine-tavern or “ruins”), a classic apophatic metaphor for ecstatic annihilation of the ego in divine love. Barks converts this mystical state into modern existential anxiety.',
            citation: 'Ogunnaike (2016); Gamard & Farhadi (2008)',
          },
          {
            redacted: 'musical instrument',
            restored: 'the lute (rabāb)',
            persian: 'رباب',
            category: 'Liturgical Context Erased',
            explanation:
              'The rabāb was the signature stringed instrument played in Mevlevi samā‘ (sacred listening and whirling), anchored in communal Sufi spiritual discipline—not casual secular music-making.',
            citation: 'Lewis (2000); Gamard & Farhadi (2008)',
          },
          {
            redacted: 'kneel and kiss the ground',
            restored: 'prayer (namāz), bowing (rukū‘), and prostration (sujūd)',
            persian: 'نمازست و رکوعست و سجود',
            category: 'Daily Ritual Prayer Erased',
            explanation:
              'Rumi explicitly names the bodily postures of five-times-daily Islamic ritual prayer (ṣalāt / namāz): bowing (rukū‘) and prostration (sujūd). Rumi’s disciple Sepahsalar even recorded these lines in his historical account describing Rumi weeping during night-long ritual prostrations.',
            citation: 'Lewis (2000); Gamard & Farhadi (2008)',
          },
          {
            redacted: '[DELETED IN BARKS: MIḤRĀB]',
            restored: 'prayer-niche (miḥrāb) is the beauty of the Beloved',
            persian: 'جمال دوست باشد محراب',
            category: 'Sacred Space Deleted',
            explanation:
              'Barks completely deletes the miḥrāb—the mosque prayer-niche pointing toward Mecca (qibla)—severing Rumi’s devotion from Islamic spatial orientation and mosque worship.',
            citation: 'Gamard & Farhadi (2008); Lewis (2000)',
          },
        ],
      };

      const activeNoteState = {
        poem1: 0,
        poem2: 0,
      };

      let toastTimer = null;

      /**
       * Show subtle confirmation toast (replaces browser alert dialogs)
       */
      function showToast(message) {
        const toast = document.getElementById('status-toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          toast.classList.add('hidden');
        }, 2800);
      }

      /**
       * Render the Margin Annotation Dossier & sync active phrase highlights
       */
      function renderDossier(poemId, noteIndex) {
        try {
          const notes = ANNOTATIONS[poemId];
          if (!notes || !notes[noteIndex]) return;

          activeNoteState[poemId] = noteIndex;
          const note = notes[noteIndex];

          // Update note counter
          const counterEl = document.getElementById(poemId + '-dossier-counter');
          if (counterEl) {
            counterEl.textContent = 'NOTE 0' + (noteIndex + 1) + ' / 0' + notes.length;
          }

          // Update dossier body content
          const bodyEl = document.getElementById(poemId + '-dossier-body');
          if (bodyEl) {
            bodyEl.classList.remove('dossier-animate');
            void bodyEl.offsetWidth;
            bodyEl.innerHTML =
              '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<span class="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-crimsonSoft text-crimson font-semibold">' +
                  note.category +
                '</span>' +
                '<span dir="rtl" lang="fa" class="font-persian text-lg text-goldDark font-semibold">' +
                  note.persian +
                '</span>' +
              '</div>' +
              '<div class="grid grid-cols-1 gap-2.5 bg-cream/85 border border-ink/15 rounded p-3.5">' +
                '<div>' +
                  '<span class="block font-mono text-[10px] uppercase tracking-widest text-crimson">REDACTED IN BARKS</span>' +
                  '<p class="font-serif text-lg text-crimsonDark line-through decoration-crimson/70">' +
                    note.redacted +
                  '</p>' +
                '</div>' +
                '<div class="border-t border-dashed border-ink/15 pt-2">' +
                  '<span class="block font-mono text-[10px] uppercase tracking-widest text-goldDark">RESTORED ISLAMIC TERM</span>' +
                  '<p class="font-serif text-lg font-bold text-ink">' +
                    note.restored +
                  '</p>' +
                '</div>' +
              '</div>' +
              '<p class="font-serif text-lg text-ink/90 leading-relaxed">' +
                note.explanation +
              '</p>' +
              '<div class="font-mono text-xs text-inkMuted bg-goldSoft/80 border border-gold/35 rounded px-3 py-2">' +
                '<strong>Academic Backing:</strong> ' + note.citation +
              '</div>';
            bodyEl.classList.add('dossier-animate');
          }

          // Sync clickable phrases across both panes
          const phrases = document.querySelectorAll(
            '[data-poem="' + poemId + '"].phrase-redacted, [data-poem="' + poemId + '"].phrase-restored, [data-poem="' + poemId + '"].redaction-bar-btn'
          );
          phrases.forEach(function (el) {
            const idx = parseInt(el.getAttribute('data-note'), 10);
            el.classList.toggle('is-active', idx === noteIndex);
          });

          // Sync quick-select tabs
          const tabs = document.querySelectorAll('.dossier-tab[data-poem="' + poemId + '"]');
          tabs.forEach(function (tab) {
            const idx = parseInt(tab.getAttribute('data-note'), 10);
            const isSelected = idx === noteIndex;
            tab.setAttribute('aria-selected', String(isSelected));
            if (isSelected) {
              tab.classList.remove('bg-cream', 'text-inkMuted', 'border-ink/20');
              tab.classList.add('bg-crimson', 'text-paper', 'border-crimson');
            } else {
              tab.classList.remove('bg-crimson', 'text-paper', 'border-crimson');
              tab.classList.add('bg-cream', 'text-inkMuted', 'border-ink/20');
            }
          });
        } catch (err) {
          console.error('Failed to render dossier:', err);
        }
      }

      /**
       * Active Section Scroll-Spy for Both Desktop & Mobile Nav Links
       */
      function initScrollSpy() {
        const sectionIds = [
          'section-01',
          'section-02',
          'section-03',
          'section-04',
          'section-05',
          'section-06',
          'section-07',
        ];
        const sections = sectionIds
          .map(function (id) {
            return document.getElementById(id);
          })
          .filter(Boolean);

        const navLinks = document.querySelectorAll('.nav-link[data-section]');

        function setActiveLink(activeId) {
          navLinks.forEach(function (link) {
            const isMatch = link.getAttribute('data-section') === activeId;
            link.classList.toggle('is-active', isMatch);
            if (isMatch) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }

        let hoveredSectionId = null;

        function updateActiveFromScroll() {
          const scrollPosition = window.scrollY + 150;
          let currentId = sectionIds[0];

          for (let i = 0; i < sections.length; i++) {
            const sec = sections[i];
            if (sec.offsetTop <= scrollPosition) {
              currentId = sec.id;
            }
          }

          // If user scrolled to very bottom, highlight Section 07
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
            currentId = 'section-07';
          }

          setActiveLink(hoveredSectionId || currentId);
        }

        const writeUpLink = document.querySelector('#section-06 a');
        if (writeUpLink) {
          writeUpLink.addEventListener('pointerenter', function () {
            hoveredSectionId = 'section-06';
            setActiveLink('section-06');
          });
          writeUpLink.addEventListener('pointerleave', function () {
            hoveredSectionId = null;
            updateActiveFromScroll();
          });
        }

        let ticking = false;
        window.addEventListener(
          'scroll',
          function () {
            if (!ticking) {
              window.requestAnimationFrame(function () {
                updateActiveFromScroll();
                ticking = false;
              });
              ticking = true;
            }
          },
          { passive: true }
        );

        updateActiveFromScroll();
      }

      /**
       * Initialize Mobile Navigation Menu Toggle
       */
      function initMobileMenu() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const drawer = document.getElementById('mobile-nav-drawer');
        const label = document.getElementById('mobile-menu-label');
        if (!menuBtn || !drawer) return;

        function closeDrawer() {
          drawer.classList.add('hidden');
          menuBtn.setAttribute('aria-expanded', 'false');
          if (label) label.textContent = 'Sections';
        }

        menuBtn.addEventListener('click', function () {
          const isHidden = drawer.classList.toggle('hidden');
          menuBtn.setAttribute('aria-expanded', String(!isHidden));
          if (label) label.textContent = isHidden ? 'Sections' : 'Close';
        });

        drawer.querySelectorAll('.mobile-nav-link').forEach(function (link) {
          link.addEventListener('click', closeDrawer);
        });
      }

      /**
       * Copy Chicago 18th Bibliography using iframe-compatible execCommand('copy')
       */
      function copyBibliography() {
        try {
          const items = Array.from(document.querySelectorAll('#bibliography-list h3, #bibliography-list li'))
            .map(function (li) {
              return li.textContent.replace(/\s+/g, ' ').trim();
            })
            .join('\n\n');

          const tempArea = document.createElement('textarea');
          tempArea.value = items;
          tempArea.setAttribute('readonly', '');
          tempArea.style.position = 'fixed';
          tempArea.style.left = '-9999px';
          document.body.appendChild(tempArea);
          tempArea.select();
          const copied = document.execCommand('copy');
          document.body.removeChild(tempArea);

          if (copied) {
            showToast('Chicago 18th bibliography copied to clipboard.');
          } else {
            showToast('Select the bibliography entries to copy manually.');
          }
        } catch (err) {
          console.error('Clipboard copy failed:', err);
          showToast('Unable to access clipboard automatically.');
        }
      }

      /**
       * Boot All Interactive Modules on DOMContentLoaded
       */
      function initApp() {
        renderDossier('poem1', 0);
        renderDossier('poem2', 0);
        initScrollSpy();
        initMobileMenu();

        // Delegated click handlers for poem labs, dossiers & transliterations
        document.addEventListener('click', function (event) {
          const phraseOrTab = event.target.closest(
            '.phrase-redacted, .phrase-restored, .redaction-bar-btn, .dossier-tab'
          );
          if (phraseOrTab) {
            const poemId = phraseOrTab.getAttribute('data-poem');
            const noteIdx = parseInt(phraseOrTab.getAttribute('data-note'), 10);
            if (poemId && !Number.isNaN(noteIdx)) {
              renderDossier(poemId, noteIdx);
            }
            return;
          }

          const stepBtn = event.target.closest('.dossier-step');
          if (stepBtn) {
            const poemId = stepBtn.getAttribute('data-poem');
            const dir = parseInt(stepBtn.getAttribute('data-dir'), 10);
            const total = ANNOTATIONS[poemId].length;
            const nextIdx = (activeNoteState[poemId] + dir + total) % total;
            renderDossier(poemId, nextIdx);
            return;
          }

          const translitBtn = event.target.closest('.translit-toggle-btn');
          if (translitBtn) {
            const targetId = translitBtn.getAttribute('data-target');
            const panel = document.getElementById(targetId);
            if (panel) {
              const isHidden = panel.classList.toggle('hidden');
              translitBtn.setAttribute('aria-expanded', String(!isHidden));
              translitBtn.textContent = isHidden ? 'Show Transliteration' : 'Hide Transliteration';
            }
          }
        });

        const copyBibBtn = document.getElementById('copy-bib-btn');

        if (copyBibBtn) {
          copyBibBtn.addEventListener('click', copyBibliography);
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
      } else {
        initApp();
      }
    })();
