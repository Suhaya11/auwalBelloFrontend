import StoreLayout from "../components/StoreLayout.jsx";

function AboutDeveloperPage() {
  return (
    <StoreLayout>
      <article className="mx-auto max-w-3xl rounded-2xl border border-[#e8e7df] bg-white p-6 sm:p-10">
        <p className="text-xs font-bold tracking-[1.5px] text-[#9b755a]">
          THE PERSON BEHIND THE MONOGRAM
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium">
          About the developer
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#73766d]">
          Replace this sample profile with your own story, experience, and contact
          details whenever you are ready.
        </p>

        <dl className="mt-8 grid gap-5 border-t border-[#e8e7df] pt-6 text-sm">
          <div>
            <dt className="font-semibold text-ink">Name</dt>
            <dd className="mt-1 text-[#73766d]">Your name here</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">About</dt>
            <dd className="mt-1 leading-6 text-[#73766d]">
              Write a short introduction about yourself, what you build, and what
              inspired you to create Auwal Monogram.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Skills and interests</dt>
            <dd className="mt-1 text-[#73766d]">
              Add your skills, tools, favorite projects, or areas of interest.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink">Contact</dt>
            <dd className="mt-1 text-[#73766d]">
              Add your preferred email or professional profile link.
            </dd>
          </div>
        </dl>
      </article>
    </StoreLayout>
  );
}

export default AboutDeveloperPage;
