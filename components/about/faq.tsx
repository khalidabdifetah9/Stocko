import { questions } from "@/lib/questions";

export default function OwnerQuestions() {
  return (
    <section className="lg:px-15">
      <div className="pointer-events-none absolute inset-y-0 left-[64%] hidden border-l border-line md:block" />

      <div className=" border-b border-line sm:px  lg:py-20">
        <h2 className="font-grotesk leading-[1.15] text-4xl md:text-5xl lg:text-4xl xl:text-5xl min-[1400px]:text-[64px] ">
          Questions Owners ask
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:px-10 px-4 py-8 md:grid-cols-3">
        {questions.map((item) => (
          <div
            key={item.question}
            className={`min-h-60 rounded-sm p-5 ${
              item.highlight ? "bg-[#FEF4EC]" : "bg-[#112911]"
            }`}
          >
            <h3
              className={`font-grotesk text-xl leading-snug ${
                item.highlight ? "text-black" : ""
              }`}
            >
              {item.question}
            </h3>
            <p
              className={`mt-3 font-dmsans text-lg leading-snug ${
                item.highlight ? "text-black/75" : "opacity-75"
              }`}
            >
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
