import { useEffect } from "react";

const services = [
  {
    title: "Manicure Hybrydowy",
    description:
      "Klasyka w najlepszym wydaniu. Trwały kolor i piękny połysk do 3 tygodni.",
    price: "od 120 zł",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAPo4rSBSR2MZJ3mvybm65rD6uqwVXer2BttBXhwYaJpC_Zit_p5sLoJFca_GAOxpKvzdsYokQj_cPC3xrd6_3PpJbWlDCvUw6aYORdVFR3YbgiolK13ZzfX2hdAbJGfrtFJSTPoS6HF2R-ddLGYwtgPVA1_cyQsrovy7NIJOhG4v3pJDlcbzwz5qDIQJ_WC9SioKjLbMWmYU4aVenH87Fzi65M3Ix0RQt5uptzUGQ84G9pFz3rWfezmWLl88EELZvfX5fz9Q9JMK-l",
    wide: true,
  },
  {
    title: "Manicure Żelowy",
    description:
      "Wzmocnienie naturalnej płytki dla maksymalnej trwałości.",
    price: "od 150 zł",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChWJc3g_i8bO0cgMF3TuzNyzLO8K72EuXsqeuAVHuKcDFWfFTQzxpeXWJnhXFmIQHwZvPbk9ZGqZ0AomIEzPGJv14zCa0GKGONqK4Q2foOClVSDcuoTbheNHTUls5NAkysjo9GqsO9s-t2u-kTjJ8rkvtNDCgxWcxQGo07CdIueBp1zFSkw6iUk2ROayGECF7Pqc3gWw0qW6i7HOkoP4h7hGJ40zjBt3ueES1UlSxCFVH58wEPmdAhYwGxsNMAmQ4MiF6oq_54uIyn",
  },
  {
    title: "Przedłużanie",
    description: "Wymarzona długość i idealny kształt na formie.",
    price: "od 180 zł",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApeIviGvfGf9dfJUH1wOH-B-s94GFJ6jJganFDwMv37ItvtvkFtuAKMNikl36IJNv5jrGin0X8LHFK1oI_5NSbKSZ_ZQ3UgsRXhG7xQAnGowelT-HNP2Q8HhKYP0xJcGRztKdq18b8731v55zQKXSw0oHO9R8zIh-MBkboUMw5TbnoJQGW6NCkfGW5Tc-XeGz_13TOTwUmS3f33hKnyjNF3Rf_HF1Oq7ZOFKiw9exbmuuv4Fby2o7WYjTkk12RxBR6tZ8z7T264ajJ",
  },
  {
    title: "SPA dla dłoni",
    description:
      "Odżywczy peeling, maska i relaksujący masaż dla Twojej skóry.",
    price: "od 80 zł",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMyJGulzvAhiO-9O6Hlyrckmqc_AbljWskyB2R4aJcQyNGyNKZW0X-UKQ97qpGhmtiFRFPr77EWcmvjQVhbPO7IvnFmgROMZtDd9tHfM_bbsnlnX6Vd4RE9liRgksPSM_ZfZzI_hvJZRfZJGnHjPcGjeGtdW70oBeNRgkj5gptMWQNz7Nt7s6AJ3UD-P91C7xaaVTLVaiaLbxSPdSEezCxn7M4hulxtr-yePHsa8Uvfu5IuornS7KvTcAOwm5ASC7bCst0TdadXOEl",
    wide: true,
  },
];

const gallery = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC0_N0fH_lmpompgj6bpHgt9mIFhBSH0zbuXMA4po1JNXVhMqxNMuILsSxCerplFDJBlwgaXftHrmdpKcl1M3UF8Vvx86aqrjqZVWS1xdqw7lkgQWQ2TC1-s-JMzqy1S7cUFMPbuWEedRK07yvxImQZSAVezZKHLvpEVRmyZ2HCJ0XoA8gBI7QQH_7NT6MEvDvbofYKp_bnIFaXVlrK-sQ-jN4w8rjVRNc7P0x415cffSagqLM4sidbSFFHwpg6AbzrpkzECEVive5g",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAGG1Rnw7qllfDSqLOUfV3uoU5fjzbeA19D-cprlIml7aOGS0jbis3t9iCAka49L_L4jKlPuvFm6AV7RRCuMyAF4CHH9UpOPXU7ahXWuKwjJpFkq-UdAjTrLpyIaJDyjduxbDoCDD6oTupRc90-LRlQbcGe5ZHfjFgxUIXy4-yOb88X-xSf1Nc1KsfOYvFeimEqnkP3lSEYWetzCdDa56Lx3vJJo8HZmnAY-bHDe00bZdwG2oLG1MZB_cRAW4hMPQdjiKw68CTptuYD",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD7YJvjVEbIPrS68OAJ6lPpXNst-LyoopP54CVLYdzhPGJ0XlQSQhezb0zEh_fTNKX_eALXZ2UboDWIkO8j4UXXYYHFQAbKtl69Cyf8VpZGFPaGndq5TyQDTm3jAwbCcJUFXM61KLoQmdFmYxX1Xhc2E0ymroOt3iWkB_rPF442MPxepY9qkVkK7J_jPLLPtlrV4q7pe851FtpJIsjgTJ3CWnSK5mhDjBToBW1la2zpZ7nb4W-evB6tfOwT2RiO6pPCRqFul0yOYoUB",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBWgJI6PxhSZaOGZDtVoikT_oSdFeN3GbQVfmlrgKvjB4N65WSaYZdG2mB6t6fyoW2ElEMeH6JCMzuw9OiPhn8X2IFedP4-2gCljZqZu8MqRKAKxAo1DYUGThiYq8hSgkHH7Ove49Ppthly2YP9KbS-6Ci1RDvoZEtOwRg9w6QwW9RYKMjytmpVjnh_Rm4mYzCZnVy9jCA-Czj5v8FOE-XwkYqk5DIN5JtDroBkqbsl-fACNf1RcfVOM6mzn4hjee3VxOG-_P7De-BI",
];

const pricing = [
  ["Manicure Klasyczny", "Kształt, skórki, odżywka", "80 zł"],
  ["Manicure Hybrydowy", "Kolor pod skórki, wysoki połysk", "120 zł"],
  ["Uzupełnienie Żelowe", "Do 3 tygodni odrostu", "140 zł"],
  ["Przedłużenie Żelowe", "Długość do 3 na formie", "180 zł"],
  ["Zdobienia (1 paznokieć)", "French, ombre, ręczne malowanie", "od 5 zł"],
  [
    "Zdjęcie stylizacji z innego salonu",
    "Bezpieczne usunięcie frezarką",
    "30 zł",
  ],
];

const testimonials = [
  {
    text: "Najlepszy manicure hybrydowy jaki miałam. Paznokcie trzymają się idealnie ponad 3 tygodnie, a atmosfera w salonie jest po prostu cudowna.",
    name: "Katarzyna W.",
    tone: "bg-secondary-container",
  },
  {
    text: "Pani stylistka to prawdziwa artystka. Zdobienia ręczne są niesamowicie precyzyjne. Bardzo polecam za profesjonalizm i sterylność.",
    name: "Anna M.",
    tone: "bg-primary-container",
  },
  {
    text: "Miejsce, w którym można się zrelaksować. Piękny wystrój, pyszna kawa i idealnie wykonane przedłużanie żelowe.",
    name: "Magdalena K.",
    tone: "bg-tertiary-container",
  },
];

const navItems = [
  ["Services", "#services"],
  ["Gallery", "#gallery"],
  ["Pricing", "#pricing"],
  ["About", "#about-me"],
  ["Contact", "#contact"],
] as const;

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M12 21s-6.7-4.35-9.2-8.36C.61 9.12 2.14 5 6.15 5c2.28 0 3.72 1.22 4.54 2.55C11.5 6.22 12.95 5 15.22 5c4 0 5.54 4.12 3.35 7.64C16.08 16.65 12 21 12 21Z" />
    </svg>
  );
}

function IconSparkle() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m18 3 .6 1.8L20.5 5l-1.9.2L18 7l-.6-1.8L15.5 5l1.9-.2L18 3Z" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 21s6-5.69 6-11a6 6 0 1 0-12 0c0 5.31 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 11.2 18.8 19.5 19.5 0 0 1 5.2 12.8 19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72l.35 2.81a2 2 0 0 1-.57 1.73l-1.2 1.2a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 1.73-.57l2.81.35A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.88.25-1.48 1.52-1.48H16.5V5.06c-.26-.03-1.15-.11-2.19-.11-2.16 0-3.64 1.32-3.64 3.74V11H8.25v3h2.42v7h2.83Z" />
    </svg>
  );
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-background">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/88 backdrop-blur-md">
        <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
          <a href="#" className="font-display text-[20px] italic tracking-[0.18em] text-primary sm:text-2xl">
            LUMIÈRE NAILS
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-[13px] text-on-surface-variant transition-colors hover:text-primary"
              >
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_8px_22px_-10px_rgba(125,86,45,0.65)] transition hover:bg-[#6f4b27] sm:px-6 sm:py-2.5"
          >
            Book Appointment
          </a>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="absolute right-0 top-8 h-72 w-72 rounded-full bg-secondary-container/35 blur-3xl" />
          <div className="absolute bottom-0 left-8 h-64 w-64 rounded-full bg-primary-fixed/45 blur-3xl" />

          <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div className="relative z-10 max-w-[580px]">
              <span data-reveal="up" className="reveal mb-5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Elegancja w każdym detalu
              </span>
              <h1
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "90ms" }}
                className="reveal max-w-[12ch] font-display text-[2.55rem] leading-[1.08] tracking-[-0.03em] text-on-background sm:text-[3.15rem] lg:text-[3.7rem]"
              >
                Piękne paznokcie, które podkreślają Twój styl
              </h1>
              <p
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "180ms" }}
                className="reveal mt-5 max-w-[520px] text-[15px] leading-7 text-on-surface-variant sm:text-lg"
              >
                Odkryj rytuał pielęgnacji w sercu naszego atelier. Tworzymy małe
                dzieła sztuki, dbając o zdrowie i naturalne piękno Twoich dłoni.
              </p>

              <div
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "260ms" }}
                className="reveal mt-9 flex flex-wrap gap-4"
              >
                <a
                  href="#contact"
                  className="rounded-xl bg-primary px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_36px_-18px_rgba(125,86,45,0.75)] transition hover:bg-[#6f4b27] sm:px-8"
                >
                  Umów wizytę
                </a>
                <a
                  href="#gallery"
                  className="rounded-xl border border-primary-container bg-white/70 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary transition hover:bg-primary-container/10 sm:px-8"
                >
                  Zobacz realizacje
                </a>
              </div>

              <div className="mt-10 grid gap-4 border-t border-outline-variant pt-7 text-sm text-on-surface-variant sm:grid-cols-3 sm:gap-5">
                {[
                  ["Sterylne narzędzia", <IconCheck key="check" />],
                  ["Indywidualne podejście", <IconHeart key="heart" />],
                  ["Trwały efekt", <IconSparkle key="sparkle" />],
                ].map(([label, icon], index) => (
                  <div
                    key={label as string}
                    data-reveal="up"
                    style={{ ["--reveal-delay" as string]: `${320 + index * 60}ms` }}
                    className="reveal flex items-center gap-3"
                  >
                    <span className="flex size-7 items-center justify-center rounded-full bg-white text-primary shadow-[0_8px_24px_-18px_rgba(125,86,45,0.5)]">
                      {icon}
                    </span>
                    <span className="font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-reveal="left"
              style={{ ["--reveal-delay" as string]: "140ms" }}
              className="reveal relative mx-auto w-full max-w-[540px]"
            >
              <div className="absolute -right-4 -top-4 h-full w-full rounded-[1.9rem] border border-white/70 bg-white/35" />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjMXHB8qlFsHOz_CS1eMyqlVuRSWGdMQpVSxrdqk_cW-3JsgEi7CQ2UmvWQOH5_gHEx_uASwhmPMZZvchCJ9N-xc-AvBVq7y6uLz_Ddoii4aD_W4J1caLYB_wMTJLGcsmQ24bNxAaAP5znb1pniYzFG-QlCwgTVwHTekKagVzjFpQYIRVc8N8aWzcJfx5SXcWhGFtyDPP7ALLvPeFFDpuHli9ghbPJ83Ujhy_2BpwPohfkFKats1N3Ib0c1RhrAC6zloCm83s0ouMW"
                alt="Minimalistyczna stylizacja paznokci w odcieniach nude."
                className="relative aspect-[0.84] w-full rounded-[1.9rem] border-[8px] border-white/70 object-cover shadow-[0_35px_80px_-42px_rgba(125,86,45,0.55)]"
              />
            </div>
          </div>
        </section>

        <section id="about-me" className="bg-surface-container-low px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 lg:flex-row lg:gap-20">
            <div data-reveal="right" className="reveal relative w-full max-w-[540px]">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.6rem] border-2 border-primary-container" />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP-45NTl8D3aeAhxYvuMir6L14QIRhfjRz3e1HwuPVYUkKlMJyQIImHz0VyMBEpTzt0GMwX35uUwYMv67ZQayD-NrjKuKP93ZTLgYpsmjaglNgEYi2cP8_Epd8nuN8rYKeBlle8oZRdZqbogcN6aRMlv-5fRi9FTZoO7HI_QqtawiZxU4QIU-wxly1FTiJDSi5LcJTQp_zgYUDFhHKka8Jzc-DOtIj3-NkG7TAq3xrptSKgAI1STgnaBMBlPM7XGyiRW0i41X5fv9n"
                alt="Eleganckie wnętrze salonu stylizacji paznokci."
                className="relative aspect-square w-full rounded-[1.6rem] object-cover shadow-[0_30px_70px_-44px_rgba(125,86,45,0.55)]"
              />
            </div>

            <div className="w-full max-w-[560px]">
              <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary sm:text-xs">
                O salonie
              </span>
              <h2
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="reveal font-display text-[2.1rem] leading-[1.18] tracking-[-0.02em] sm:text-[2.65rem]"
              >
                Miejsce stworzone z pasji do perfekcji
              </h2>
              <p
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "140ms" }}
                className="reveal mt-6 text-[15px] leading-7 text-on-surface-variant"
              >
                Lumière Nails to nie tylko studio stylizacji, to przestrzeń, w
                której czas zwalnia, a Ty możesz oddać się chwili relaksu. Moja
                przygoda ze stylizacją paznokci zaczęła się 10 lat temu z chęci
                tworzenia czegoś pięknego i trwałego.
              </p>
              <p
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "200ms" }}
                className="reveal mt-5 text-[15px] leading-7 text-on-surface-variant"
              >
                Wierzę, że zadbane dłonie są wizytówką każdej kobiety. Dlatego w
                moim atelier korzystam wyłącznie z najwyższej jakości produktów
                oraz certyfikowanych metod sterylizacji medycznej.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  [
                    "Doświadczenie",
                    "Setki zadowolonych klientek i tysiące wykonanych stylizacji.",
                    "D",
                  ],
                  [
                    "Bezpieczeństwo",
                    "Autoklaw klasy medycznej i jednorazowe pakiety narzędzi.",
                    "B",
                  ],
                  [
                    "Precyzja",
                    "Dbałość o każdy milimetr skórki i idealną linię światła.",
                    "P",
                  ],
                ].map(([title, text, letter], index) => (
                  <div
                    key={title}
                    data-reveal="up"
                    style={{ ["--reveal-delay" as string]: `${260 + index * 70}ms` }}
                    className="reveal flex gap-4"
                  >
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-primary shadow-[0_12px_32px_-20px_rgba(125,86,45,0.45)]">
                      {letter}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-on-background">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-on-surface-variant">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-14 text-center">
              <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Nasze usługi
              </span>
              <h2
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="reveal font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.65rem]"
              >
                Menu pielęgnacyjne
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  data-reveal="up"
                  style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                  className={[
                    "reveal group relative overflow-hidden rounded-[1.75rem]",
                    service.wide ? "md:col-span-2 min-h-[260px] lg:min-h-[400px]" : "min-h-[260px] lg:min-h-[400px]",
                  ].join(" ")}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/28 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-8">
                    <h3 className="font-display text-[1.4rem]">{service.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-6 text-white/88">
                      {service.description}
                    </p>
                    <span className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      {service.price}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="overflow-hidden bg-surface-container-low px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary sm:text-xs">
                  Inspiracje
                </span>
                <h2
                  data-reveal="up"
                  style={{ ["--reveal-delay" as string]: "80ms" }}
                  className="reveal font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.65rem]"
                >
                  Nasze realizacje
                </h2>
              </div>
              <div data-reveal="left" className="reveal hidden gap-2 md:flex">
                <button className="flex size-11 items-center justify-center rounded-full border border-primary-container text-primary transition hover:bg-primary hover:text-white">
                  ‹
                </button>
                <button className="flex size-11 items-center justify-center rounded-full border border-primary-container text-primary transition hover:bg-primary hover:text-white">
                  ›
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {gallery.map((image, index) => (
                <img
                  key={image}
                  data-reveal="up"
                  style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                  src={image}
                  alt={`Stylizacja paznokci ${index + 1}`}
                  className={[
                    "reveal h-64 w-full rounded-[1.35rem] object-cover shadow-[0_14px_40px_-28px_rgba(125,86,45,0.35)] transition duration-300 hover:scale-[1.02] sm:h-80",
                    index % 2 === 1 ? "translate-y-4 sm:translate-y-8" : "",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[760px]">
            <div className="mb-14 text-center">
              <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Transparentność
              </span>
              <h2
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="reveal font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.65rem]"
              >
                Cennik usług
              </h2>
            </div>

            <div className="space-y-6">
              {pricing.map(([name, details, value], index) => (
                <div
                  key={name}
                  data-reveal="up"
                  style={{ ["--reveal-delay" as string]: `${index * 55}ms` }}
                  className="reveal flex items-start justify-between gap-6 border-b border-stone-100 pb-4"
                >
                  <div>
                    <h3 className="text-[15px] font-semibold text-on-background">{name}</h3>
                    <p className="mt-1 text-xs italic text-on-surface-variant">{details}</p>
                  </div>
                  <span className="pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div
              data-reveal="up"
              style={{ ["--reveal-delay" as string]: "180ms" }}
              className="reveal mt-10 rounded-[1.2rem] border border-outline-variant bg-surface-container-low px-6 py-7 text-center sm:px-8"
            >
              <p className="text-sm italic text-on-surface-variant">
                Wszystkie usługi wykonywane są przy użyciu sterylnych narzędzi z autoklawu.
              </p>
              <a href="#contact" className="mt-3 inline-block text-sm font-semibold text-primary transition hover:underline">
                Zarezerwuj termin teraz
              </a>
            </div>
          </div>
        </section>

        <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-14 text-center">
              <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary sm:text-xs">
                Wasze głosy
              </span>
              <h2
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="reveal font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.65rem]"
              >
                Opinie klientek
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
              {testimonials.map((item, index) => (
                <article
                  key={item.name}
                  data-reveal="up"
                  style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                  className="reveal rounded-[1.5rem] border border-stone-100 bg-white p-7 shadow-[0_18px_55px_-34px_rgba(125,86,45,0.35)]"
                >
                  <div className="mb-4 flex gap-0.5 text-[15px] text-[#d28d2b]">
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <span key={starIndex}>★</span>
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-on-surface-variant">"{item.text}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className={`size-10 rounded-full ${item.tone}`} />
                    <span className="text-sm font-semibold text-on-background">{item.name}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-surface-container-high px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
            <div className="max-w-[470px]">
              <span data-reveal="up" className="reveal mb-4 block text-[10px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs">
                Kontakt
              </span>
              <h2
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "80ms" }}
                className="reveal font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.65rem]"
              >
                Umów się na wizytę
              </h2>
              <p
                data-reveal="up"
                style={{ ["--reveal-delay" as string]: "140ms" }}
                className="reveal mt-6 text-[15px] leading-7 text-on-surface-variant"
              >
                Masz pytania lub chcesz zarezerwować termin? Napisz do mnie lub
                zadzwoń. Czekam na Ciebie w moim atelier.
              </p>

              <div className="mt-10 space-y-7 text-sm">
                {[
                  ["Adres", "ul. Piękna 12/4, 00-001 Warszawa", <IconPin key="pin" />],
                  ["Telefon", "+48 500 600 700", <IconPhone key="phone" />],
                  [
                    "Godziny otwarcia",
                    <>
                      Pn - Pt: 09:00 - 20:00
                      <br />
                      Sobota: 10:00 - 15:00
                    </>,
                    <IconClock key="clock" />,
                  ],
                ].map(([label, value, icon], index) => (
                  <div
                    key={label as string}
                    data-reveal="up"
                    style={{ ["--reveal-delay" as string]: `${220 + index * 70}ms` }}
                    className="reveal flex gap-4"
                  >
                    <span className="text-primary">{icon}</span>
                    <div>
                      <p className="font-semibold text-on-background">{label}</p>
                      <p className="mt-1 leading-6 text-on-surface-variant">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-reveal="left"
              style={{ ["--reveal-delay" as string]: "120ms" }}
              className="reveal rounded-[1.6rem] bg-white p-6 shadow-[0_22px_70px_-40px_rgba(125,86,45,0.38)] sm:p-8 lg:p-10"
            >
              <form className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
                      Imię
                    </span>
                    <input
                      type="text"
                      placeholder="Twoje imię"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-background outline-none transition placeholder:text-[#ae9f94] focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
                      Telefon
                    </span>
                    <input
                      type="tel"
                      placeholder="+48 000 000 000"
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-background outline-none transition placeholder:text-[#ae9f94] focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-on-surface-variant">
                    Wiadomość
                  </span>
                  <textarea
                    rows={5}
                    placeholder="W czym mogę Ci pomóc?"
                    className="w-full resize-none rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-background outline-none transition placeholder:text-[#ae9f94] focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-primary px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_36px_-18px_rgba(125,86,45,0.65)] transition hover:bg-[#6f4b27]"
                >
                  Wyślij wiadomość
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-[350px] text-center md:text-left">
            <span className="block font-display text-xl italic text-stone-800">
              LUMIÈRE NAILS
            </span>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              Twoje atelier piękna. Profesjonalna stylizacja paznokci i chwila
              relaksu, na którą zasługujesz każdego dnia.
            </p>
          </div>

          <div className="flex gap-3 text-stone-600">
            <a
              href="#"
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-full border border-stone-200 transition hover:text-primary"
            >
              <IconInstagram />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex size-10 items-center justify-center rounded-full border border-stone-200 transition hover:text-primary"
            >
              <IconFacebook />
            </a>
          </div>

          <div className="text-center md:text-right">
            <div className="flex justify-center gap-5 text-xs text-stone-500 md:justify-end">
              <a href="#" className="transition hover:text-primary">
                Privacy Policy
              </a>
              <a href="#" className="transition hover:text-primary">
                Terms of Service
              </a>
            </div>
            <p className="mt-3 text-xs text-stone-500">
              © 2024 Lumière Nail Atelier. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
