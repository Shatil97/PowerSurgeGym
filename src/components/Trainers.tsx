import { QrCode, Camera } from "lucide-react";

export default function Trainers() {
  const trainers = [
    {
      name: "Rifat Ahmed",
      role: "Strength Coach",
      experience: "8+ Years Experience",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCkOWghDelTuAiRiEiDfcNnlALX9_V146_z-9KKk1nwT_0omYBmaGBuk3lv6WDJxE6KLTeSAxrmKWWdII7iZhx2toDxSyTqr6u_82mKKeZds45oKMRYLkXFGaorrXfj_Rf3LxGYYmzvfk_sPpl_hHVWGpKN2L2MGOY307mIJhmP3VgqvkIQ4drydN2DCJvWOd79LKXUZki8owHfpgkJ2pDxkwStwUFSYzU-PHJ18Fu3C6cCX7XtFqGabqTqJlnXAcVPXSbchJI3BkhF",
    },
    {
      name: "Sultana Kamal",
      role: "Fat Loss Expert",
      experience: "5+ Years Experience",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDqs6L_zEpOrXtWfMseR1wpO0wiWPvLdLTjY0eOcJixLO1HlKyxDUUqd7EyLkJ5wkjdKlXeWDG6q4pn0Sb7kqyNRZJB_KiByNex2u0LMzJIbXTXYZn2Wn17IifsS6JQJDuuNHObTZgCfMnElP4eDD9ttlgMzxDOqKDOPlnZxbFasj5KvZTMKNLfVTKXrnZJnjVQOljSqcENSif1lUsqRNpcowDJ352qlBuW_Dri5nG0ZNkCUlJ6W4GzXbOI9Cb55xdL7y7M5Dh2ur5P",
    },
    {
      name: "Asif Khan",
      role: "Hypertrophy Specialist",
      experience: "10+ Years Experience",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBVqbRyeRQfSHjhIFl0EwNNyl0T3a0ytZ0zMyB4DiNqq8kgkki06oil6nT8SXWBz26YRck0C5-CZgS8w68BOE7BToAvZ7K0PF9jfWBVn-Vs9P06w6DWJgagk2qNzXiMyAr_LcK82eJm2DjBAQWbys3Fxb5EsvdnIMo3snFYj7Y8mRaqFs_ubcW19wnNAr4LZWx615WQ1GPwel6ixPII-JqDAcmPfeUTDXrMKmbeJA5Wh9CXEsnpmlEaE3XPLeUU2x8G6iLkthrD3b3V",
    },
    {
      name: "Tanvir Hossain",
      role: "HIIT Coach",
      experience: "6+ Years Experience",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCm_ZE6SmZYkEbSfFZUFr6hmPNkm6FSbujlkYG8NhBlpVY5hnMDcB7R5V9hMo4Gu5OFsUzVawak0-U5dW2VW-DFiXRioipYeNSfwIMGqAj54oQM_0DnEw7hqnGU3wZVlstSg1HvoTfzpaD4BqG5N4XC3H2tWp5KuUDAbrEc8DUfAsT5cUozhwObgWufugXa0cUq3Q9KGI0OAl6t-81khpnYtrEPFA9l8zNHLMLp8kJwytgM0pjeHH1qhTNKTSi0BCbd-lRcHC-fDQnf",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-10" id="trainers">
      <div className="max-w-container-max mx-auto text-center">
        <h2 className="font-headline text-3xl sm:text-5xl font-bold uppercase italic text-white mb-16">
          Meet Our Trainers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trainers.map((trainer, idx) => (
            <div key={idx} className="space-y-4 group">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden border border-outline-variant rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  alt={trainer.name}
                  src={trainer.image}
                />
              </div>

              <div>
                <h3 className="font-headline text-xl font-bold uppercase italic text-white">
                  {trainer.name}
                </h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                  {trainer.role}
                </p>
                <p className="font-body text-on-surface-variant text-xs mt-1">
                  {trainer.experience}
                </p>
              </div>

              <div className="flex justify-center gap-4 text-on-surface-variant">
                <QrCode className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
                <Camera className="w-4 h-4 cursor-pointer hover:text-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
