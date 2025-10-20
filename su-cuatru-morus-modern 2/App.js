import React from "react";

export default function App() {
  return (
    <main className="bg-black text-white min-h-screen px-6 py-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-16">
        <header className="text-center">
          <img src="/logo.png" alt="Logo Su Cuatru Morus" className="w-24 mx-auto mb-4"/>
          <h1 className="text-4xl font-bold">Su Cuatru Morus</h1>
          <p className="text-lg text-gray-400">Sardinian Financial Vision</p>
        </header>

        <section className="bg-gray-900 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4">La Nostra Missione</h2>
          <p>Il nostro obiettivo è quello di risvegliare la consapevolezza finanziaria tra le persone, aiutandole a comprendere il potere degli investimenti e il funzionamento del mondo macroeconomico...</p>
          <p className="mt-4 text-right font-semibold">— Claudio Chris Peddis</p>
        </section>

        <section className="flex flex-col md:flex-row gap-6 items-center">
          <img src="/foto-claudio.jpg" alt="Claudio Chris Peddis" className="w-40 rounded-full shadow-md"/>
          <div>
            <h2 className="text-2xl font-semibold mb-2">Chi Sono</h2>
            <p>Sono di origine sarda e mauriziana, nato a Stoccarda... Ho lavorato per miliardari nella ristorazione occupandomi del lato finanziario...</p>
          </div>
        </section>

        <section className="bg-gray-900 p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Previsioni e Approfondimenti</h2>
          <p>Nel 2019 avevo previsto che le banche avrebbero stampato moneta durante il Covid...</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Canale YouTube</h2>
          <iframe width="100%" height="400" src="https://www.youtube.com/embed?listType=user_uploads&list=SuCuatruMorus" frameBorder="0" allowFullScreen></iframe>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Performance MyFXBook</h2>
          <iframe width="100%" height="400" src="https://www.myfxbook.com/portfolio/claudmafx/11750041" frameBorder="0"></iframe>
        </section>

        <footer className="text-center mt-10 text-gray-500 text-sm">
          &copy; 2025 Claudio Chris Peddis — Su Cuatru Morus
        </footer>
      </div>
    </main>
  );
}