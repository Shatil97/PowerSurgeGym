export default function Transformations() {
  const stories = [
    {
      name: "Alex Rivera",
      specialty: "Muscle Definition",
      result: "Lost 12kg and gained significant muscle definition in 4 months.",
      image:
        "https://lh3.googleusercontent.com/aida/AP1WRLthjAVbBWdMR_E-SNELIqX-S7HgAIKCgcHUwfISC_5mvB4ea2oq6xZeC2wrcqfEwrKPiYwMuSPA_drwa8mgRQtD5KLu-mdF9B2-XbgQYerIkgjsBKMJp7J91-joAgbWvmUt6pxGUhaMjxQndxGn4na3zqEvyGyt9JD7hhj8-AOdUxODFf8bolAxi3X8aj_KPDEsBZrgnWVZQexocRc8D0CXThJBO1Y7hc1qztV_35zxmtS3Ij9PR33EBNFT",
    },
    {
      name: "Sarah Jenkins",
      specialty: "Toned Physique",
      result: "Achieved a toned physique and increased core strength by 40%.",
      image:
        "https://lh3.googleusercontent.com/aida/AP1WRLt_qJLMG3Y7Ed13lnQCJsRsZaOgSj_IRuq2JV0vIvbkoQW1y5u5Y88JQOoAJlBMmjIg__u9343Q-OlPuT30sq-XNlDLfHfMzRJMRjqS6TDsgeeeP7kE_wzYxfMYCX0XeQ3d-5rorcbooUIzHRRAjm5rMeNFONeTURDtCExztTBi6bH5w2XAuUR9REsRhfLJqYz0AarUyeXsRp0tuSF2IVQzs1i324OOAcxbvM7iS8lHarCpMLoXou-hHBSn",
    },
    {
      name: "Michael Chen",
      specialty: "Weight Loss",
      result: "Dramatic weight loss of 25kg through consistent functional training.",
      image:
        "https://lh3.googleusercontent.com/aida/AP1WRLvG-GgFyw7V09lGDQ4ocY2njIjT7TEeIoMGtH7fzXfAwjHQnx5QIPj6MRKYpbR8CywUnkbVD-Sv3F7V1j7BceCEfB6HNZLNgZw1nEpiyFn8SY1bZ0ggwV1zd8lxahnqcmtBqnniyPVsUOj6Slke-72R8lhJxHq0GqF2UlVqmHSaRX7bEIqZnVsMr7kFF_LHLQ0QPYbT-h5Lu6LAd2Q9ISor8PGCNGqkRaca3gn_mjKpQcs9of5YhsJ037M",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-10 bg-background" id="testimonials">
      <div className="max-w-container-max mx-auto">
        <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary uppercase italic mb-12 text-center">
          Transformation Stories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="bg-surface-container border border-outline-variant rounded-xl overflow-hidden hover:border-primary transition-all group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  alt={`${story.name} Transformation`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  src={story.image}
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-headline text-2xl text-white uppercase italic font-bold">
                  {story.name}
                </h3>
                <p className="text-primary font-bold text-xs uppercase tracking-widest">
                  {story.specialty}
                </p>
                <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                  {story.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
