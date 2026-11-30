tailwind.config = {
      theme: {
        extend: {
          colors: {
            paper: '#FAF6F0',
            cream: '#F3ECE0',
            creamDark: '#E8DEC9',
            ink: '#1A1A1A',
            inkMuted: '#4D4740',
            crimson: '#B91C1C',
            crimsonDark: '#8F1515',
            crimsonSoft: '#FDECEC',
            gold: '#9A7B3E',
            goldDark: '#6E5524',
            goldSoft: '#F6EFE0',
          },
          fontFamily: {
            serif: ['"EB Garamond"', 'Garamond', 'Georgia', 'Times New Roman', 'serif'],
            mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            persian: ['"Noto Naskh Arabic"', '"Amiri"', 'Tahoma', 'serif'],
          },
          boxShadow: {
            zine: '4px 4px 0px rgba(26, 26, 26, 0.12)',
            zineCrimson: '4px 4px 0px rgba(185, 28, 28, 0.18)',
            card: '0 2px 10px rgba(26, 26, 26, 0.06)',
          },
        },
      },
    };
