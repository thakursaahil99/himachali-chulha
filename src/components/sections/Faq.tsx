import { faqs } from "@/data/faq";
import { waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { SplitText } from "@/components/SplitText";
import { Asterisk, WhatsApp } from "@/components/Icons";

export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="faq-aside">
        <p className="eyebrow">
          <Asterisk /> Good to know
        </p>
        <SplitText id="faq-title" className="section-title" lines={[{ text: "Questions," }, { text: "answered.", em: true }]} />
        <p data-reveal>Something else on your mind? Send us a message on WhatsApp and we'll get back to you.</p>
        <a
          className="button button-wa"
          href={waLink(waMessages.general)}
          target="_blank"
          rel="noopener"
          data-reveal
          {...trackAttrs("whatsapp_click", "faq_question", "faq")}
        >
          Ask on WhatsApp <WhatsApp />
        </a>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
            <summary>
              {f.q}
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
