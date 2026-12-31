import AuthForm from "./AuthForm.jsx";
import Brand from "./Brand.jsx";

function StoryPanel({ config, isAdmin }) {
  return (
    <section
      className={`relative flex min-h-[calc(100vh-36px)] flex-col justify-between overflow-hidden rounded-[10px] px-[42px] pt-[35px] pb-[30px] max-[900px]:min-h-[calc(100vh-24px)] max-[900px]:px-6 max-[900px]:pt-[27px] max-[900px]:pb-6 ${
        isAdmin ? "bg-[#e8e7e0]" : "bg-[#e8ebe1]"
      }`}
      aria-label="Auwal Monogram introduction"
    >
      <span
        className="pointer-events-none absolute right-[-180px] bottom-[90px] size-[380px] rounded-full border border-[#d6ddd2]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-[-125px] bottom-[35px] size-[380px] rounded-full border border-[#d6ddd2]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between">
        <Brand admin={isAdmin} />
        <span className="max-[900px]:max-w-[115px] max-[900px]:text-right max-[900px]:text-[7px] max-[900px]:leading-[1.7] text-[9px] font-bold tracking-[1.45px] text-[#70786b]">
          {isAdmin ? "AUWAL MONOGRAM · STORE DESK" : "AUWAL MONOGRAM · EVERYDAY STYLE"}
        </span>
      </div>

      <div className="relative z-10 my-[38px] mx-auto w-full max-w-[480px] self-center max-[900px]:my-[30px]">
        <span className="inline-flex items-center gap-[9px] text-[9px] font-bold tracking-[1.45px] text-green">
          <span className="text-[15px]" aria-hidden="true">✳</span>
          {isAdmin ? "A WELL-MANAGED STORE" : "A MARK THAT FEELS LIKE YOU"}
        </span>
        <h1 className="mt-[22px] mb-[14px] max-w-[450px] font-serif text-[clamp(42px,5.15vw,69px)] font-medium leading-[1.04] tracking-[-2.5px] max-[900px]:text-[clamp(42px,6vw,57px)]">
          {config.storyHeading}
        </h1>
        <p className="m-0 max-w-[350px] text-[13px] leading-[1.8] text-[#6b7065]">
          {config.storyDescription}
        </p>

        <div className="relative mt-[23px] grid h-[210px] place-items-center" aria-hidden="true">
          <div className="absolute top-[18px] size-[156px] rounded-full bg-[#d8ddcd]" />
          <div className="absolute top-4 h-[165px] w-[250px] rotate-[-24deg] rounded-[50%] border border-[#aebbaa]" />
          <div className="absolute top-4 h-[180px] w-[277px] rotate-[25deg] rounded-[50%] border border-[#aebbaa]" />
          <div className="relative flex min-h-[108px] w-[230px] rotate-[-4deg] items-center justify-center gap-[11px] rounded-[5px] border border-white/75 bg-paper p-5 text-center font-serif text-base text-[#3f493d] shadow-[0_20px_50px_rgb(38_52_37_/_12%)]">
            <span className="text-xl text-[#b9825f]">{isAdmin ? "✳" : "✦"}</span>
            <span>{isAdmin ? "Every detail, in good hands." : "Wear what feels like you."}</span>
          </div>
          <span className="absolute right-[5px] bottom-[6px] text-[8px] font-bold tracking-[1.45px] text-[#7a8073]">
            {isAdmin ? "AUWAL MONOGRAM · ADMIN" : "AUWAL MONOGRAM · EST. WITH CARE"}
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] text-[#697165]">
        <span>Auwal Monogram · Wear your mark.</span>
        <span className="text-[8px] font-bold tracking-[1.45px] text-[#6f756a]">
          DESIGNED WITH INTENTION
        </span>
      </div>
    </section>
  );
}

function AuthPageLayout({
  config,
  isAdmin = false,
  onSubmit,
  isSubmitting = false,
  status,
}) {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] gap-[18px] p-[18px] max-[900px]:grid-cols-[minmax(310px,0.85fr)_minmax(390px,1.15fr)] max-[900px]:gap-3 max-[900px]:p-3 max-[760px]:block max-[760px]:p-0">
      <StoryPanel config={config} isAdmin={isAdmin} />

      <section className="flex min-h-[calc(100vh-36px)] flex-col justify-between px-[clamp(30px,5vw,76px)] pt-6 pb-5 max-[900px]:min-h-[calc(100vh-24px)] max-[900px]:px-[30px] max-[900px]:pt-[19px] max-[900px]:pb-[18px] max-[760px]:min-h-screen max-[760px]:px-[25px] max-[760px]:pt-[22px] max-[760px]:pb-[17px] max-[380px]:px-[19px]">
        <div className="flex items-center justify-between text-[8px] font-bold tracking-[1.35px] text-[#8b8c83] max-[760px]:min-h-7 max-[380px]:text-[7px]">
          <span>{isAdmin ? "AUWAL MONOGRAM · ADMIN" : "AUWAL MONOGRAM · CUSTOMER ACCOUNT"}</span>
        </div>

        <div className="mx-auto my-[45px] w-full max-w-[390px] max-[760px]:my-8 max-[760px]:max-w-[420px]">
          <div className="mb-[35px] hidden max-[760px]:block">
            <Brand admin={isAdmin} />
          </div>

          <div className="mb-7">
            <span className="text-[8px] font-bold tracking-[1.7px] text-[#9b755a] uppercase">
              {config.eyebrow}
            </span>
            <h2 className="mt-[11px] mb-2 font-serif text-[37px] font-medium leading-[1.15] tracking-[-1px] max-[760px]:text-[34px]">
              {config.formHeading}
            </h2>
            <p className="m-0 text-xs leading-[1.6] text-[#85877d]">
              {config.formDescription}
            </p>
          </div>

          <AuthForm
            config={config}
            isAdmin={isAdmin}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
            status={status}
          />
        </div>

        <footer className="flex items-center justify-between text-[8px] font-bold tracking-[1px] text-[#a0a097]">
          <span>© 2026 Auwal Monogram</span>
          <span className="inline-flex items-center gap-[7px]">
            <i className="size-[5px] rounded-full bg-[#8b9a7d]" />
            {isAdmin ? "SECURE STORE ACCESS" : "MADE TO FEEL LIKE YOU"}
          </span>
        </footer>
      </section>
    </main>
  );
}

export default AuthPageLayout;
