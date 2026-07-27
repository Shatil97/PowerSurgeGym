interface GalleryProps {
  onOpenModal: (planName?: string) => void;
}

export default function Gallery({ onOpenModal }: GalleryProps) {
  return (
    <section className="py-20 bg-surface-container-lowest px-4 sm:px-10" id="gallery">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic text-white">
            Inside PowerSurge
          </h2>
          <button
            onClick={() => onOpenModal("Full Gallery View")}
            className="px-8 py-3 border border-outline-variant text-on-surface uppercase font-body text-xs font-bold tracking-wider rounded-xl hover:border-primary transition-all"
          >
            View Full Gallery
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-8 h-80 overflow-hidden border border-outline-variant rounded-xl">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              alt="Weightlifting Arena"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPmx48U-9tem7bAsnkcliiRdKazKiXecih3dem_9XMKxOlY2W-NJBPt2HsqB7kThH855vzTdUH1br-xqS1wqkXZXzZ3qWHLHZbY9c-WxuJhHm4kItbA0wtVPD6fchInk0xB140r7eY2t-tYZtii7tHif55_URAOSjcXSOvbiD2iAiZ0QgN1gmEaRdljE7bpgr9URtDkVgz_A7OuF6zwB_nU71K1gtn_BwPZrYGxVAjmBpS8hDTuEy0GUuOcExnaRaKlsRJaMgo-79b"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-80 overflow-hidden border border-outline-variant rounded-xl">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              alt="Cardio Zone"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6t84MH1MUWnyDOUVUfwfDZDjacX9rp6GIAayF8KswA6TdO8FOLpvXZ2G83PlpiE9s8g6XCpXTpOlhk8uQbrjGm7v2aZ40r8GbIkZgQsluF49FAX2Ho7dxPBFJDVuuQDa6MqGW6XkAY-p0fJdRSmQXooJL5HQL_v3me0mcckSbduJYR0Q0dkjVcHFyioOotlpqvOttM1rN_CcSc2DEAFWrhD4kgC5ztBfz2ezAl5-BxfRCAqXuAJwghvVpRG7DO6-V3RNVPt1qEt48"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              alt="Dumbbell Training"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTBDKvbj3IeT-W4Wd11laEtlBkN9SQqNNPmgjIFWRsq0ORf8Nle6tGri5_xqDc1iwpGX4A_Q75-DIgQwAjlJc7W3XaxnEQV7Bq5NsYx3_XFl9No2gddnduQFd3U34fyJijHTmJHdHMBX-ZK-CjUQFDW_0u1FwYytaCajEWr67ZLbANglGX9RX7dUAnoK7fKXb8zurfKQlFhteBP6VAoM4YLYBtUOy5yEziuIyN6UToI7U1kNopolAEmgIXznyJGnSmDt4VspTeDKRh"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              alt="Gym Reception"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMz2L8kklwjMHrKM4nfo3nTO8jiPxWlj-vncfMtrntaRzr3thwD_A6wCDJdirBvC0NW4XhwyaNYn6x259foJjZBYYtp8_ha4zvtMu5Q8bLKjfN1UnpzTxOu-gwOU5Esc20NiCg2hTkic97DGvBEivviV1FycBXRHp5kvCScyntL5LXQmrBPuDbBrPNYUN5D4r0k1WyQqC6qFiu-ltSWK0aEdAlFQPJBuEEnELQK31ggXcFn1Vm7ZVqBPaZT6XMMaOfadfkJ5r9mdOl"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-64 overflow-hidden border border-outline-variant rounded-xl">
            <img
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              alt="Squat Racks & Barbell Zone"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGfbtt8TiTuAQilhGGa7MWYYpMo6zL9FlibIlUzYPLvwgVvRfev4Jy9PQWw-IwI-uq2Zm1SWtylVHYTI0EROcEKaBVp4RV3lKjvy5ycCMF1efEgazahYUvvgJ8XX0DCrvkOeO-I0Vm9imQsx9qywqWlQfEXmqs7q0vwtPCm5Bh6oZZmMXRPHl0Tkg4Lef1cUNhkhIgM8TUt9xJj6vPyH9kr26LC15UjPC1otFOgATAZFtfuYw01AtU50z7eBZ_fE0N_Xn5we2GW0Kv"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
